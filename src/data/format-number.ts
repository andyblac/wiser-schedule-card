/// <reference lib="es2020.intl" />
import { formatNumber, HomeAssistant, NumberFormat, TimeFormat } from 'custom-card-helpers';

export function formatScheduleValue(hass: HomeAssistant | undefined, value: string | number, unit = ''): string {
  const number = Number(value);
  if (!Number.isFinite(number) || value === '') return String(value);
  const locale = {
    language: hass?.locale?.language || hass?.language || hass?.selectedLanguage || 'en',
    number_format: hass?.locale?.number_format || NumberFormat.language,
    time_format: hass?.locale?.time_format || TimeFormat.system,
  };
  // Reuse HA-compatible formatting, including explicit decimal/grouping preferences.
  // Only display text is localized; slider values and schedule data stay numeric.
  const nativeUnit = {'°C': 'celsius', '%': 'percent'}[unit];
  if (nativeUnit && locale.number_format !== NumberFormat.none) {
    return formatNumber(number, locale, {
      style: 'unit', unit: nativeUnit, unitDisplay: 'short', maximumFractionDigits: 2,
    });
  }
  // The no-format preference must retain the unit even though Intl is bypassed.
  return formatNumber(number, locale, {maximumFractionDigits: 2}) + unit;
}
