export type ReadingLevel =
  | 'toddler'
  | 'pre-k'
  | 'kindergarten'
  | '1st'
  | '2nd'
  | '3rd-plus';

export type Interest =
  | 'animals'
  | 'space'
  | 'dinosaurs'
  | 'sports'
  | 'ocean'
  | 'bugs'
  | 'music'
  | 'art'
  | 'vehicles'
  | 'nature'
  | 'food'
  | 'science';

export type WidgetType =
  | 'weather'
  | 'calendar'
  | 'moonPhase'
  | 'planets'
  | 'weatherAlert';

export type ActivityType =
  | 'maze'
  | 'wordSearch'
  | 'coloring'
  | 'math'
  | 'fillInBlank'
  | 'factOfDay';

export interface WidgetConfig {
  enabled: WidgetType[];
  order: WidgetType[];
}

export interface ActivityPreferences {
  enabled: ActivityType[];
  count: number;
}

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  photoURL: string | null;
  location: {
    lat: number;
    lon: number;
    city: string;
    state: string;
  } | null;
  googleCalendarConnected: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface ChildProfile {
  id: string;
  name: string;
  dateOfBirth: Date;
  readingLevel: ReadingLevel;
  interests: Interest[];
  widgetConfig: WidgetConfig;
  activityPreferences: ActivityPreferences;
  avatarEmoji: string;
  createdAt: Date;
  updatedAt: Date;
}
