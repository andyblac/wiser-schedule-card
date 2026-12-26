import { version } from '../package.json';

export const CARD_VERSION = version;
export const DOMAIN = 'wiser';
export const DefaultTimeStep = 10;
export const DefaultActionIcon = 'flash';
export const SEC_PER_DAY = 86400;
export const SEC_PER_HOUR = 3600;
export const MAX_SCHEDULE_SLOTS_PER_DAY = 8;
export const DEFAULT_SCHEDULE_COLORS = {
  frost_protection: '#557388',
  low: '#ebb900',
  high: '#eb4500',
  on: '#43a047',
  off: '#db4437',
  hot_water_on: '#ff0000',
  hot_water_off: '#8a8a8a',
  lighting_off: '#8a8a8a',
  lighting_on: '#ffcc00',
  shutter_closed: '#8a8a8a',
  shutter_open: '#ffcc00',
} as const;

export enum EViews {
  Overview = 'OVERVIEW',
  Tariffs = 'TARIFFS',
  SmartSchedules = 'SMART_SCHEDULES',
  RoomSchedule = 'ROOM_SCHEDULE',
  ScheduleEdit = 'SCHEDULE_EDIT',
  ScheduleCopy = 'SCHEDULE_COPY',
  ScheduleAdd = 'SCHEDULE_ADD',
}

export enum DefaultSetpoint {
  Heating = '19',
  HotWater = '45',
  OnOff = 'Off',
  Lighting = '0',
  Shutters = '100',
}

export enum SetpointUnits {
  Heating = '°C',
  HotWater = '°C',
  OnOff = '',
  Lighting = '%',
  Shutters = '%',
}

export const WebsocketEvent = 'scheduler_updated';
export const HEATING_TYPES = ['Heating', 'HotWater', 'OnOff', 'Lighting', 'Shutters'];
export const SUPPORT_SPECIAL_TIMES = ['Lighting', 'Shutters'];
export const SPECIAL_DAYS: string[] = ['Weekdays', 'Weekend'];
export const weekdays: string[] = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
export const weekends: string[] = ['Saturday', 'Sunday'];
export const days: string[] = weekdays.concat(weekends);
export const SPECIAL_TIMES = ['Sunrise', 'Sunset'];
export enum SPECIAL_TIMES_MAPPING {
  Sunrise = '3000',
  Sunset = '4000',
}
export const day_short_width = 500;
