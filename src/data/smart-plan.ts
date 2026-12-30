import type { SmartPlan } from '../types';
import { tariffDayBounds } from './tariffs';

export interface SmartPlanDay {
  date: string;
  start: number;
  end: number;
  intervals: { start: number; end: number; state: string }[];
}

/** Parse offset-free hub wall times without using the browser's timezone. */
export function smartTimestamp(value: string | null | undefined, zone: string): number {
  if (typeof value !== 'string') return NaN;
  if (/(?:Z|[+-]\d{2}:?\d{2})$/i.test(value)) return Date.parse(value);
  const match = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})(?::(\d{2})(?:\.(\d+))?)?$/.exec(value);
  if (!match) return NaN;
  const parts = match.slice(1, 7).map((part) => Number(part || 0));
  const wall = Date.UTC(parts[0], parts[1] - 1, parts[2], parts[3], parts[4], parts[5]);
  const format = new Intl.DateTimeFormat('en-GB', {
    timeZone: zone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hourCycle: 'h23',
  });
  const local = (time: number) => {
    const fields = format.formatToParts(time);
    const get = (key: string) => Number(fields.find((part) => part.type === key)!.value);
    return [get('year'), get('month'), get('day'), get('hour'), get('minute'), get('second')];
  };
  const same = (time: number) => local(time).every((part, index) => part === parts[index]);
  let time = wall;
  for (let index = 0; index < 4; index++) {
    const seen = local(time);
    const difference = wall - Date.UTC(seen[0], seen[1] - 1, seen[2], seen[3], seen[4], seen[5]);
    time += difference;
    if (!difference) break;
  }
  if (!same(time)) return NaN; // Do not invent a time in the spring DST gap.
  // Match the API's default first occurrence of an ambiguous autumn wall time.
  for (const offset of [7200000, 3600000]) if (same(time - offset)) time -= offset;
  return time + Number('0.' + (match[7] || '0')) * 1000;
}

/** Draw only reported coverage, through the plan's expiration, on actual dates. */
export function smartPlanDays(plan: SmartPlan, zone: string, observedAt: number): SmartPlanDay[] {
  const expiration = smartTimestamp(plan.expires_at || plan.expiration_date, zone);
  if (!Number.isFinite(expiration)) return [];
  const events = new Map<number, string>();
  for (const command of plan.commands) {
    const time = smartTimestamp(command.timestamp, zone);
    if (Number.isFinite(time) && time < expiration && typeof command.state === 'string')
      events.set(time, command.state);
  }
  if (Number.isFinite(observedAt) && observedAt < expiration && typeof plan.current_state === 'string') {
    events.set(observedAt, plan.current_state);
  }
  const changes = [...events].sort(([a], [b]) => a - b);
  if (!changes.length || expiration - changes[0][0] > 8 * 86400000) return [];
  const date = new Intl.DateTimeFormat('en-CA', { timeZone: zone, year: 'numeric', month: '2-digit', day: '2-digit' });
  const days = new Map<string, SmartPlanDay>();
  for (let index = 0; index < changes.length; index++) {
    let start = changes[index][0];
    const end = changes[index + 1]?.[0] ?? expiration;
    while (start < end) {
      const fields = date.formatToParts(start);
      const key = ['year', 'month', 'day'].map((type) => fields.find((part) => part.type === type)!.value).join('-');
      const bounds = days.get(key) || tariffDayBounds(key, zone);
      const day = days.get(key) || { date: key, ...bounds, intervals: [] };
      const to = Math.min(end, bounds.end);
      if (to <= start) break;
      const previous = day.intervals[day.intervals.length - 1];
      if (previous?.end === start && previous.state === changes[index][1]) previous.end = to;
      else day.intervals.push({ start, end: to, state: changes[index][1] });
      days.set(key, day);
      start = to;
    }
  }
  return [...days.values()];
}
