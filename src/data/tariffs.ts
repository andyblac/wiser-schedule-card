import type { TariffInterval } from '../types';

export interface TariffDay {
  date: string;
  start: number;
  end: number;
  intervals: Array<TariffInterval & { start: number; end: number }>;
}

/** Split absolute intervals at HA's local midnight; DST days may have 23 or 25 hours. */
export function tariffDays(intervals: TariffInterval[], timeZone: string): TariffDay[] {
  const formatter = new Intl.DateTimeFormat('en-CA', { timeZone, year: 'numeric', month: '2-digit', day: '2-digit' });
  const dateKey = (time: number) => {
    const parts = formatter.formatToParts(time);
    return ['year', 'month', 'day'].map((key) => parts.find((part) => part.type === key)!.value).join('-');
  };
  const midnight = (date: string) => {
    const utc = Date.parse(date + 'T00:00:00Z');
    let low = utc - 36 * 3600000;
    let high = utc + 36 * 3600000;
    while (high - low > 1) {
      const middle = Math.floor((low + high) / 2);
      if (dateKey(middle) < date) low = middle;
      else high = middle;
    }
    return high;
  };
  const days = new Map<string, TariffDay>();
  for (const interval of intervals) {
    let start = Date.parse(interval.from);
    const end = Date.parse(interval.to);
    if (!Number.isFinite(interval.price) || !Number.isFinite(start) || !Number.isFinite(end) || end <= start) continue;
    // Reject corrupt multi-year intervals rather than blocking the UI.
    if (end - start > 366 * 86400000) continue;
    while (start < end) {
      const date = dateKey(start);
      const next = new Date(Date.parse(date + 'T00:00:00Z') + 86400000).toISOString().slice(0, 10);
      const boundary = midnight(next);
      if (boundary <= start) break;
      let day = days.get(date);
      if (!day) {
        day = { date, start: midnight(date), end: boundary, intervals: [] };
        days.set(date, day);
      }
      day.intervals.push({ ...interval, start, end: Math.min(end, boundary) });
      start = Math.min(end, boundary);
    }
  }
  return [...days.values()]
    .sort((a, b) => a.start - b.start)
    .map((day) => ({
      ...day,
      intervals: day.intervals.sort((a, b) => a.start - b.start),
    }));
}
