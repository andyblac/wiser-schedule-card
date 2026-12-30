import type { TariffInterval } from '../types';

export interface TariffDay {
  date: string;
  start: number;
  end: number;
  intervals: Array<TariffInterval & { start: number; end: number }>;
}

/** Reuse one timezone formatter when processing a collection of timestamps. */
function calendarDateFormatter(timeZone: string): (time: number) => string {
  const formatter = new Intl.DateTimeFormat('en-CA', { timeZone, year: 'numeric', month: '2-digit', day: '2-digit' });
  return (time: number) => {
    const parts = formatter.formatToParts(time);
    return ['year', 'month', 'day'].map((key) => parts.find((part) => part.type === key)!.value).join('-');
  };
}

/** Split absolute intervals at HA's local midnight; DST days may have 23 or 25 hours. */
export function tariffDays(intervals: TariffInterval[], timeZone: string): TariffDay[] {
  if (!intervals.length) return [];
  const dateKey = calendarDateFormatter(timeZone);
  const days = new Map<string, TariffDay>();
  for (const interval of intervals) {
    let start = Date.parse(interval.from);
    const end = Date.parse(interval.to);
    if (!Number.isFinite(interval.price) || !Number.isFinite(start) || !Number.isFinite(end) || end <= start) continue;
    // Reject corrupt multi-year intervals rather than blocking the UI.
    if (end - start > 366 * 86400000) continue;
    while (start < end) {
      const date = dateKey(start);
      const bounds = days.get(date) || tariffDayBounds(date, timeZone);
      const boundary = bounds.end;
      if (boundary <= start) break;
      let day = days.get(date);
      if (!day) {
        day = { date, start: bounds.start, end: boundary, intervals: [] };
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

/** A continuous selected range, without splitting or inventing changes at midnight. */
export function tariffRange(intervals: TariffInterval[], start: number, end: number): TariffDay[] {
  if (!Number.isFinite(start) || !Number.isFinite(end) || end <= start) return [];
  const rows = intervals
    .map((interval) => ({
      ...interval,
      start: Math.max(start, Date.parse(interval.from)),
      end: Math.min(end, Date.parse(interval.to)),
    }))
    .filter(
      (interval) =>
        Number.isFinite(interval.price) &&
        Number.isFinite(interval.start) &&
        Number.isFinite(interval.end) &&
        interval.end > interval.start,
    )
    .sort((a, b) => a.start - b.start);
  return rows.length
    ? [{ date: `${new Date(start).toISOString()} – ${new Date(end).toISOString()}`, start, end, intervals: rows }]
    : [];
}

export interface TariffDailyAverage {
  date: string;
  start: number;
  average: number | null;
  coverage: number;
  partial: boolean;
  statistics: boolean;
}

/** Weight each available price by its actual duration in an HA-local calendar day.
 * Missing hours are never treated as zero; partial selections and today remain partial.
 */
export function tariffDailyAverages(
  intervals: TariffInterval[],
  timeZone: string,
  start: number,
  end: number,
  now = Date.now(),
): TariffDailyAverage[] {
  end = Math.min(end, now);
  if (!Number.isFinite(start) || !Number.isFinite(end) || end <= start) return [];
  // Parse once and walk sorted intervals directly; do not split/copy long
  // carried states into daily intervals or convert timestamps back to strings.
  const intervalsByTime = intervals
    .map((interval) => ({
      start: Date.parse(interval.from),
      end: Date.parse(interval.to),
      price: interval.price,
      source: interval.source,
    }))
    .filter(
      (interval) =>
        Number.isFinite(interval.start) &&
        Number.isFinite(interval.end) &&
        Number.isFinite(interval.price) &&
        interval.end > interval.start &&
        interval.end > start &&
        interval.start < end,
    )
    .sort((a, b) => a.start - b.start);
  const rows: TariffDailyAverage[] = [];
  let date = tariffDateKey(start, timeZone);
  let first = 0;
  while (true) {
    const bounds = tariffDayBounds(date, timeZone);
    if (bounds.start >= end) break;
    const duration = bounds.end - bounds.start;
    // Some timezone changes skip an entire calendar date.
    if (duration > 0) {
      while (first < intervalsByTime.length && intervalsByTime[first].end <= bounds.start) first++;
      let covered = 0,
        weighted = 0,
        cursor = Math.max(start, bounds.start);
      let statistics = false;
      for (let index = first; index < intervalsByTime.length; index++) {
        const interval = intervalsByTime[index];
        if (interval.start >= Math.min(bounds.end, end)) break;
        const from = Math.max(interval.start, cursor),
          to = Math.min(interval.end, bounds.end, end);
        if (to <= from) continue;
        weighted += interval.price * (to - from);
        covered += to - from;
        cursor = to;
        statistics ||= interval.source === 'statistics';
      }
      rows.push({
        date,
        start: bounds.start,
        average: covered ? weighted / covered : null,
        coverage: covered / duration,
        partial: covered < duration - 1,
        statistics,
      });
    }
    date = shiftTariffDate(date, 1);
  }
  return rows;
}

/** Show local clock time; label the offset only when the local time occurs twice. */
export function tariffTimeFormatter(
  locale: string,
  timeZone: string,
  hour12?: boolean,
  showSeconds = false,
): (value: number) => string {
  // Match HA's h12/h23 clock conventions, including midnight in 24-hour mode.
  const options: Intl.DateTimeFormatOptions = {
    timeZone,
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: hour12 === undefined ? undefined : hour12 ? 'h12' : 'h23',
  };
  const clock = new Intl.DateTimeFormat(locale, options);
  const seconds = new Intl.DateTimeFormat(locale, { ...options, second: '2-digit' });
  const secondsWithOffset = new Intl.DateTimeFormat(locale, { ...options, second: '2-digit', timeZoneName: 'short' });
  const withOffset = new Intl.DateTimeFormat(locale, { ...options, timeZoneName: 'short' });
  const wallClock = new Intl.DateTimeFormat('en-GB', {
    ...options,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour12: false,
  });
  const formatted = new Map<number, string>();
  return (value: number) => {
    const cached = formatted.get(value);
    if (cached !== undefined) return cached;
    const local = wallClock.format(value);
    const repeated = [-120, -90, -60, -30, 30, 60, 90, 120].some(
      (minutes) => wallClock.format(value + minutes * 60000) === local,
    );
    const result =
      showSeconds && value % 60000 !== 0
        ? (repeated ? secondsWithOffset : seconds).format(value)
        : (repeated ? withOffset : clock).format(value);
    formatted.set(value, result);
    return result;
  };
}

/** Calendar dates are always interpreted in HA's timezone, never the browser's. */
export function tariffDateKey(time: number, timeZone: string): string {
  return calendarDateFormatter(timeZone)(time);
}

export function shiftTariffDate(date: string, days: number): string {
  return new Date(Date.parse(date + 'T00:00:00Z') + days * 86400000).toISOString().slice(0, 10);
}

export function tariffDayBounds(date: string, timeZone: string): { start: number; end: number } {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || new Date(date + 'T00:00:00Z').toISOString().slice(0, 10) !== date)
    throw new Error('Invalid date');
  const key = calendarDateFormatter(timeZone);
  const midnight = (value: string) => {
    const utc = Date.parse(value + 'T00:00:00Z');
    let low = utc - 36 * 3600000,
      high = utc + 36 * 3600000;
    while (high - low > 1) {
      const middle = Math.floor((low + high) / 2);
      if (key(middle) < value) low = middle;
      else high = middle;
    }
    return high;
  };
  return { start: midnight(date), end: midnight(shiftTariffDate(date, 1)) };
}

/** Keep gaps and source boundaries, with vertical steps only at contiguous intervals. */
export function tariffChart(day: TariffDay) {
  let min = Infinity,
    max = -Infinity;
  for (const interval of day.intervals) {
    min = Math.min(min, interval.price);
    max = Math.max(max, interval.price);
  }
  const span = Math.max(max - min, Math.abs(min) * 0.1, 0.01);
  const power = 10 ** Math.floor(Math.log10(span / 4));
  const fraction = span / 4 / power;
  const step = (fraction <= 1 ? 1 : fraction <= 2 ? 2 : fraction <= 5 ? 5 : 10) * power;
  const low = Math.floor((min - span * 0.1) / step) * step;
  const high = Math.ceil((max + span * 0.1) / step) * step;
  const x = (value: number) => (1000 * (value - day.start)) / (day.end - day.start);
  const y = (value: number) => (220 * (high - value)) / (high - low);
  const paths: Array<{ d: string; source: TariffInterval['source'] }> = [];
  let previous: (typeof day.intervals)[number] | undefined;
  for (const interval of day.intervals) {
    const start = x(interval.start),
      end = x(interval.end),
      price = y(interval.price);
    if (previous?.end === interval.start && previous.source === interval.source) {
      paths[paths.length - 1].d += ` V ${price} H ${end}`;
    } else {
      paths.push({ d: `M ${start} ${price} H ${end}`, source: interval.source });
    }
    previous = interval;
  }
  return {
    x,
    y,
    paths,
    ticks: Array.from({ length: Math.round((high - low) / step) + 1 }, (_, index) => low + index * step),
  };
}
