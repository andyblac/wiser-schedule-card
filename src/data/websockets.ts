import { fireEvent, HomeAssistant } from 'custom-card-helpers';
import { TemplateResult } from 'lit';
import { Schedule, Entities, ScheduleListItem, SunTimes, SmartScheduleData } from '../types';

/** Translate HA exception metadata for display while keeping original diagnostics English. */
export async function formatWiserError(
  hass: HomeAssistant,
  error: any,
  service: string,
  fallback = '',
): Promise<string> {
  console.error('Wiser request failed', service, error?.cause || error);
  if (error?.translation_domain && error?.translation_key) {
    try {
      const loaded = await (hass as any).loadBackendTranslation?.('exceptions', [error.translation_domain]);
      const key = `component.${error.translation_domain}.exceptions.${error.translation_key}.message`;
      const value = (typeof loaded === 'function' ? loaded : hass.localize)?.(
        key,
        error.translation_placeholders || {},
      );
      if (value && value !== key) return value;
    } catch (_error) {
      /* Retain raw API details if their translation cannot load. */
    }
  }
  const key = 'ui.notification_toast.action_failed';
  const native = hass.localize(key, { service });
  return error?.message || (native && native !== key ? native : '') || fallback || String(error);
}

export async function callWiserWS<T>(
  hass: HomeAssistant,
  message: { type: string; [key: string]: unknown },
): Promise<T> {
  try {
    return await hass.callWS<T>(message);
  } catch (error: any) {
    // Keep the original English diagnostic separate from the user-facing message.
    const localized = new Error(await formatWiserError(hass, error, String(message.type)));
    Object.assign(localized, error, { message: localized.message, cause: error });
    throw localized;
  }
}

export const fetchTariffs = (hass: HomeAssistant, hub: string): Promise<import('../types').TariffData> =>
  callWiserWS(hass, { type: 'wiser/tariffs', hub });

export const fetchHubs = (hass: HomeAssistant): Promise<string[]> =>
  callWiserWS(hass, {
    type: 'wiser/hubs',
  });

export const fetchSunTimes = (hass: HomeAssistant, hub: string): Promise<SunTimes> =>
  callWiserWS(hass, {
    type: 'wiser/suntimes',
    hub: hub,
  });

export const fetchScheduleTypes = (hass: HomeAssistant, hub: string): Promise<string[]> =>
  callWiserWS(hass, {
    type: 'wiser/schedules/types',
    hub: hub,
  });

export const fetchSchedules = (hass: HomeAssistant, hub: string, schedule_type = ''): Promise<ScheduleListItem[]> =>
  callWiserWS(hass, {
    type: 'wiser/schedules',
    hub: hub,
    schedule_type: schedule_type,
  });

export const fetchScheduleById = (
  hass: HomeAssistant,
  hub: string,
  schedule_type: string,
  id: number,
): Promise<Schedule> =>
  callWiserWS(hass, {
    type: 'wiser/schedule/id',
    hub: hub,
    schedule_type: schedule_type,
    schedule_id: id,
  });

export const fetchRoomsList = (hass: HomeAssistant, hub: string): Promise<Entities[]> =>
  callWiserWS(hass, {
    type: 'wiser/rooms',
    hub: hub,
  });

export const fetchDeviceList = (hass: HomeAssistant, hub: string, device_type: string): Promise<Entities[]> =>
  callWiserWS(hass, {
    type: 'wiser/devices',
    device_type: device_type,
    hub: hub,
  });

export const assignSchedule = (
  hass: HomeAssistant,
  hub: string,
  schedule_type: string,
  schedule_id: number,
  id: string,
  remove = false,
): Promise<boolean> =>
  callWiserWS(hass, {
    type: 'wiser/schedule/assign',
    hub: hub,
    schedule_type: schedule_type,
    schedule_id: schedule_id,
    entity_id: id,
    remove: remove,
  });

export const createSchedule = (
  hass: HomeAssistant,
  hub: string,
  schedule_type: string,
  name: string,
): Promise<boolean> =>
  callWiserWS(hass, {
    type: 'wiser/schedule/create',
    hub: hub,
    schedule_type: schedule_type,
    name: name,
  });

export const deleteSchedule = (
  hass: HomeAssistant,
  hub: string,
  schedule_type: string,
  schedule_id: number,
): Promise<boolean> =>
  callWiserWS(hass, {
    type: 'wiser/schedule/delete',
    hub: hub,
    schedule_type: schedule_type,
    schedule_id: schedule_id,
  });

export const saveSchedule = (
  hass: HomeAssistant,
  hub: string,
  schedule_type: string,
  schedule_id: number,
  schedule: Schedule,
): Promise<boolean> =>
  callWiserWS(hass, {
    type: 'wiser/schedule/save',
    hub: hub,
    schedule_type: schedule_type,
    schedule_id: schedule_id,
    schedule: schedule,
  });

export const copySchedule = (
  hass: HomeAssistant,
  hub: string,
  schedule_type: string,
  from_schedule_id: number,
  to_schedule_id: number,
): Promise<boolean> =>
  callWiserWS(hass, {
    type: 'wiser/schedule/copy',
    hub: hub,
    schedule_type: schedule_type,
    schedule_id: from_schedule_id,
    to_schedule_id: to_schedule_id,
  });

export const renameSchedule = (
  hass: HomeAssistant,
  hub: string,
  schedule_type: string,
  schedule_id: number,
  schedule_name: string,
): Promise<boolean> =>
  callWiserWS(hass, {
    type: 'wiser/schedule/rename',
    hub: hub,
    schedule_type: schedule_type,
    schedule_id: schedule_id,
    schedule_name: schedule_name,
  });

export function showErrorDialog(target: HTMLElement, title: string, error: string | TemplateResult): void {
  fireEvent(target, 'show-dialog', {
    dialogTag: 'wiser-dialog-error',
    dialogImport: () => import('../components/dialog-error'),
    dialogParams: { title: title, error: error },
  });
}

export const fetchSmartSchedules = (hass: HomeAssistant, hub: string): Promise<SmartScheduleData> =>
  callWiserWS<SmartScheduleData>(hass, { type: 'wiser/schedules/smart', hub });
