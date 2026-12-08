import type { HomeAssistant } from 'custom-card-helpers';
import type { TariffInterval } from '../types';

export interface TariffHistoryState {
  s?: string;
  lu?: number;
  a?: Record<string, unknown>;
  state?: string;
  last_updated?: string;
  last_changed?: string;
  attributes?: Record<string, unknown>;
}
export interface TariffStatistic {
  start: number;
  end: number;
  mean?: number | null;
}
export interface TariffHistory {
  entity: string;
  intervals: TariffInterval[];
  statisticsFailed: boolean;
}
interface RegistryEntity {
  entity_id: string;
  platform: string;
  device_id?: string;
  translation_key?: string;
}
interface RegistryDevice {
  id: string;
  identifiers: Array<[string, string]>;
}

export async function findTariffEntity(hass: HomeAssistant, hub: string): Promise<string | undefined> {
  const [entities, devices, hubs] = await Promise.all([
    hass.callWS<RegistryEntity[]>({ type: 'config/entity_registry/list' }),
    hass.callWS<RegistryDevice[]>({ type: 'config/device_registry/list' }),
    hub ? Promise.resolve([hub]) : hass.callWS<string[]>({ type: 'wiser/hubs' }),
  ]);
  const selected = hub || hubs[0];
  const ids = new Set(
    devices
      .filter((device) => device.identifiers.some(([domain, id]) => domain === 'wiser' && id === selected))
      .map((device) => device.id),
  );
  const matches = entities.filter(
    (entity) =>
      entity.platform === 'wiser' &&
      entity.entity_id.startsWith('sensor.') &&
      entity.translation_key === 'energy_tariff_current_price' &&
      entity.device_id &&
      ids.has(entity.device_id),
  );
  // Renamed entities work; ambiguous or cross-hub matches are never guessed.
  return matches.length === 1 ? matches[0].entity_id : undefined;
}

const stateTime = (state: TariffHistoryState): number =>
  state.lu !== undefined ? state.lu * 1000 : Date.parse(state.last_updated || state.last_changed || '');
const number = (value: unknown): number | undefined => {
  if ((typeof value !== 'string' && typeof value !== 'number') || String(value).trim() === '') return undefined;
  const result = Number(value);
  return Number.isFinite(result) ? result : undefined;
};
const stateUnit = (state: TariffHistoryState): string | null => {
  const attributes = state.a || state.attributes || {};
  if (typeof attributes.unit_of_measurement === 'string' && attributes.unit_of_measurement)
    return attributes.unit_of_measurement;
  return typeof attributes.currency === 'string' && /^[A-Z]{3}$/.test(attributes.currency)
    ? `${attributes.currency}/kWh`
    : null;
};

/** Preserve every recorded change, including unknown/unavailable gaps and currency changes. */
export function recorderTariffs(states: TariffHistoryState[], start: number, end: number) {
  const rows = states
    .map((state) => ({ state, time: stateTime(state) }))
    .filter((row) => Number.isFinite(row.time) && row.time < end)
    .sort((a, b) => a.time - b.time);
  const boundary = rows.length ? Math.max(start, rows[0].time) : end;
  const intervals: TariffInterval[] = [];
  for (let index = 0; index < rows.length; index++) {
    const row = rows[index];
    const from = Math.max(start, row.time),
      to = Math.min(end, rows[index + 1]?.time ?? end);
    const price = number(row.state.s ?? row.state.state);
    if (to <= from || price === undefined) continue;
    intervals.push({
      from: new Date(from).toISOString(),
      to: new Date(to).toISOString(),
      price,
      unit: stateUnit(row.state),
      source: 'recorder',
    });
  }
  return { boundary, intervals };
}

/** Statistics are allowed only before the earliest Recorder row, never in later gaps. */
export function olderTariffStatistics(
  rows: TariffStatistic[],
  start: number,
  boundary: number,
  unit: string | null,
): TariffInterval[] {
  return rows
    .filter(
      (row) =>
        typeof row.mean === 'number' &&
        Number.isFinite(row.mean) &&
        Number.isFinite(row.start) &&
        Number.isFinite(row.end),
    )
    .map((row) => ({ from: Math.max(start, row.start), to: Math.min(boundary, row.end), price: row.mean! }))
    .filter((row) => row.to > row.from)
    .map((row) => ({
      from: new Date(row.from).toISOString(),
      to: new Date(row.to).toISOString(),
      price: row.price,
      unit,
      source: 'statistics',
    }));
}

/** Exact selected instants; never downsample Recorder states or assume a retention cutoff. */
export async function fetchTariffHistoryRange(
  hass: HomeAssistant,
  entity: string,
  start: number,
  requestedEnd: number,
  now = Date.now(),
): Promise<TariffHistory> {
  if (!Number.isFinite(start) || !Number.isFinite(requestedEnd) || requestedEnd <= start)
    throw new Error('Invalid tariff history range');
  const end = Math.min(requestedEnd, now);
  if (end <= start) return { entity, intervals: [], statisticsFailed: false };
  const history = await hass.callWS<Record<string, TariffHistoryState[]>>({
    type: 'history/history_during_period',
    entity_ids: [entity],
    start_time: new Date(start).toISOString(),
    end_time: new Date(end).toISOString(),
    include_start_time_state: true,
    significant_changes_only: false,
    minimal_response: false,
    no_attributes: false,
  });
  // A failed Recorder query is an error, not evidence that history was purged.
  const raw = recorderTariffs(history[entity] || [], start, end);
  if (raw.boundary <= start) return { entity, intervals: raw.intervals, statisticsFailed: false };
  try {
    const [statistics, metadata] = await Promise.all([
      hass.callWS<Record<string, TariffStatistic[]>>({
        type: 'recorder/statistics_during_period',
        statistic_ids: [entity],
        start_time: new Date(start).toISOString(),
        end_time: new Date(raw.boundary).toISOString(),
        period: 'hour',
        types: ['mean'],
      }),
      hass.callWS<
        Array<{
          statistic_id: string;
          statistics_unit_of_measurement?: string | null;
          unit_of_measurement?: string | null;
        }>
      >({
        type: 'recorder/get_statistics_metadata',
        statistic_ids: [entity],
      }),
    ]);
    const meta = metadata.find((item) => item.statistic_id === entity);
    const unit = meta?.statistics_unit_of_measurement ?? meta?.unit_of_measurement ?? null;
    const older = olderTariffStatistics(statistics[entity] || [], start, raw.boundary, unit);
    return { entity, intervals: [...older, ...raw.intervals], statisticsFailed: false };
  } catch (error) {
    if (!raw.intervals.length) throw error;
    return { entity, intervals: raw.intervals, statisticsFailed: true };
  }
}
