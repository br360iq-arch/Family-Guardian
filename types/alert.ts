export type AlertType =
  | 'LOW_BATTERY'
  | 'SCREEN_TIME_EXCEEDED'
  | 'DEVICE_OFFLINE'
  | 'SOS_TRIGGERED'
  | 'LOCATION_UPDATED'
  | 'APP_BLOCKED'
  | 'UNKNOWN_APP_INSTALLED';

export type AlertSeverity = 'info' | 'warning' | 'critical';

export interface Alert {
  id: string;
  type: AlertType;
  severity: AlertSeverity;
  title: string;
  message: string;
  timestamp: Date;
  isRead: boolean;
  deviceId?: string;
  childName?: string;
}
