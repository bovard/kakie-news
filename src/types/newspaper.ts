import type { WidgetType, ActivityType } from './user';

export interface NewspaperRecord {
  id: string;
  childId: string;
  childName: string;
  date: string;
  pdfUrl: string | null;
  pdfStoragePath: string | null;
  widgetData: Record<WidgetType, unknown>;
  activityData: ActivitySnapshot[];
  generatedAt: Date;
}

export interface ActivitySnapshot {
  type: ActivityType;
  data: unknown;
}
