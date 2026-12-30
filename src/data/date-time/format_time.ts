import { FrontendLocaleData, TimeFormat } from 'custom-card-helpers';

export const formatAmPm = (locale: FrontendLocaleData): boolean => {
  if (locale.time_format === TimeFormat.am_pm) return true;
  if (locale.time_format === TimeFormat.twenty_four) return false;
  // Resolve the browser/language convention without inspecting English AM/PM text.
  const language = locale.time_format === TimeFormat.system ? undefined : locale.language;
  return new Intl.DateTimeFormat(language, { hour: 'numeric' }).resolvedOptions().hour12 === true;
};

export function formatTime(
  dateObj: Date,
  locale: FrontendLocaleData,
  formatOption?: TimeFormat.am_pm | TimeFormat.twenty_four,
): string {
  // Schedule slots are wall-clock times, not instants to shift into the server timezone.
  // Match HA's h12/h23 conventions while letting Intl supply localized day periods.
  const amPm = formatOption ? formatOption === TimeFormat.am_pm : formatAmPm(locale);
  return new Intl.DateTimeFormat(locale.language, {
    hour: 'numeric',
    minute: '2-digit',
    hourCycle: amPm ? 'h12' : 'h23',
  }).format(dateObj);
}
