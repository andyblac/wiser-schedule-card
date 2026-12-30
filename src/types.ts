import { LovelaceCard, LovelaceCardConfig, LovelaceCardEditor } from 'custom-card-helpers';

declare global {
  interface HTMLElementTagNameMap {
    'wiser-schedule-card-editor': LovelaceCardEditor;
    'hui-error-card': LovelaceCard;
  }
}

export type ScheduleColorKey =
  | 'low_color'
  | 'high_color'
  | 'frost_protection_color'
  | 'on_color'
  | 'off_color'
  | 'hot_water_on_color'
  | 'hot_water_off_color'
  | 'lighting_off_color'
  | 'lighting_on_color'
  | 'shutter_closed_color'
  | 'shutter_open_color';

export type ScheduleColorConfig = Partial<Record<ScheduleColorKey, string>>;

// TODO Add your configuration elements here for type-checking
export interface WiserScheduleCardConfig extends LovelaceCardConfig, ScheduleColorConfig {
  name?: string;
  panel_mode?: boolean;
  home_screen?: 'schedules' | 'overview';
  overview_details?: boolean;
  theme_colors: boolean;
  display_only: boolean;
  admin_only: boolean;
  view_type: string;
  hub: string;
  selected_schedule?: string;
  hide_card_borders: boolean;
  hide_card_background?: boolean;
}

interface SunTime {
  day: string;
  time: string;
}

export interface SunTimes {
  Sunrises: SunTime[];
  Sunsets: SunTime[];
}

export interface ScheduleSlot {
  Time: string;
  Setpoint: string;
  UpperSetpoint?: string | number;
  PassiveScheduled?: boolean;
  PassiveMode?: boolean;
  PassiveStrategy?: 'modulating' | 'temperature_limiter';
  SpecialTime: string;
}

export interface ScheduleDay {
  day: string;
  slots: ScheduleSlot[];
}

export interface Schedule {
  Id: number;
  Name: string;
  Type: string;
  SubType: string;
  Assignments: ScheduleAssignments[];
  ScheduleData: ScheduleDay[];
  MinSetpoint?: number;
  MaxSetpoint?: number;
  PassiveRange?: boolean;
  PassiveRangeType?: 'native' | 'external' | 'scheduled';
  PassiveControl?: boolean;
  Capabilities?: {
    PassiveControl?: boolean;
  };
  PassiveControlDefaults?: {
    Enabled: boolean;
    Strategy: 'modulating' | 'temperature_limiter';
  };
  MinUpperSetpoint?: number;
  MaxUpperSetpoint?: number;
  PresetOptions?: SchedulePresetOption[];
}

export interface SchedulePresetOption {
  name: string;
  icon: string;
  temperature: number;
}

export interface ScheduleAssignments {
  Id: number;
  Name: string;
}

export interface ScheduleListItem {
  SubType?: string;
  Id: number;
  Type: string;
  Name: string;
  Assignments: number;
}

export interface Room {
  Id: number;
  Name: string;
}

export interface Entities {
  Id: number;
  Name: string;
}

export interface NewSchedule {
  Name: string;
  Type: string;
}

enum WiserEvent {
  WiserUpdated = 'wiser_updated',
}

export interface WiserEventData {
  hub: string;
  event: WiserEvent;
}

export interface WiserError {
  code: string;
  message: string;
}

export interface TariffInterval {
  from: string;
  to: string;
  price: number;
  id?: number;
  unit?: string | null;
  source?: 'recorder' | 'statistics';
}
export interface TariffData {
  available: boolean;
  currency: string | null;
  unit: string | null;
  time_zone: string;
  current_price: number | null;
  daily_average: number | null;
  current_day: TariffInterval[];
  forecast: TariffInterval[];
}

/** Generated hub plans are separate from editable weekly Schedule objects. */
export interface SmartPlan {
  id: number;
  read_only: true;
  current_state: string | null;
  expiration_date: string | null;
  expires_at: string | null;
  expired: boolean | null;
  commands: { timestamp?: string; state?: string }[];
  devices: {
    equipment_id: number;
    name: string;
    type: string;
    control_mode: string | null;
    entity_id: string | null;
  }[];
}
export interface SmartScheduleData {
  available: boolean;
  time_zone: string;
  schedules: SmartPlan[];
}

/** Read-only dated coverage rendered by the shared schedule slot editor. */
export interface ScheduleTimelinePeriod {
  start: number;
  end: number;
  setpoint: 'On' | 'Off' | 'Unknown';
  label: string;
  title: string;
  reported: boolean;
}
export interface ScheduleTimelineRow {
  id: string;
  label: string;
  start: number;
  end: number;
  periods: ScheduleTimelinePeriod[];
}
