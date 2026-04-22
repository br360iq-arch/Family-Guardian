import { Alert, AlertType, AlertSeverity } from '../types/alert';
import { logger } from '../utils/logger';

let alertIdCounter = 1;

const generateId = () => `alert_${alertIdCounter++}_${Date.now()}`;

const INITIAL_ALERTS: Alert[] = [
  {
    id: 'alert_init_1',
    type: 'SCREEN_TIME_EXCEEDED',
    severity: 'warning',
    title: 'Screen Time Exceeded',
    message: "Emma's device has exceeded the 3-hour daily limit by 12 minutes.",
    timestamp: new Date(Date.now() - 1000 * 60 * 15),
    isRead: false,
    childName: 'Emma',
  },
  {
    id: 'alert_init_2',
    type: 'LOW_BATTERY',
    severity: 'warning',
    title: 'Low Battery Warning',
    message: "Emma's phone battery is at 18%. Please remind her to charge.",
    timestamp: new Date(Date.now() - 1000 * 60 * 45),
    isRead: false,
    childName: 'Emma',
  },
  {
    id: 'alert_init_3',
    type: 'LOCATION_UPDATED',
    severity: 'info',
    title: 'Location Updated',
    message: "Emma arrived at Lincoln Middle School at 8:03 AM.",
    timestamp: new Date(Date.now() - 1000 * 60 * 120),
    isRead: true,
    childName: 'Emma',
  },
  {
    id: 'alert_init_4',
    type: 'DEVICE_OFFLINE',
    severity: 'critical',
    title: 'Device Went Offline',
    message: "Emma's device lost connection for 8 minutes yesterday at 3:22 PM.",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 18),
    isRead: true,
    childName: 'Emma',
  },
];

let alerts: Alert[] = [...INITIAL_ALERTS];
let listeners: ((alerts: Alert[]) => void)[] = [];

export const alertService = {
  getAlerts(): Alert[] {
    return [...alerts];
  },

  getUnreadCount(): number {
    return alerts.filter((a) => !a.isRead).length;
  },

  createAlert(
    type: AlertType,
    severity: AlertSeverity,
    title: string,
    message: string,
    childName?: string
  ): Alert {
    const alert: Alert = {
      id: generateId(),
      type,
      severity,
      title,
      message,
      timestamp: new Date(),
      isRead: false,
      childName,
    };

    alerts = [alert, ...alerts];
    logger.log('ALERT_TRIGGERED', { type, severity, title });
    listeners.forEach((cb) => cb([...alerts]));
    return alert;
  },

  triggerSOS(childName = 'Child'): Alert {
    return alertService.createAlert(
      'SOS_TRIGGERED',
      'critical',
      '🚨 SOS Alert Triggered',
      `${childName} has triggered an emergency SOS alert. Please check on them immediately.`,
      childName
    );
  },

  markAsRead(alertId: string): void {
    alerts = alerts.map((a) => (a.id === alertId ? { ...a, isRead: true } : a));
    listeners.forEach((cb) => cb([...alerts]));
  },

  markAllAsRead(): void {
    alerts = alerts.map((a) => ({ ...a, isRead: true }));
    listeners.forEach((cb) => cb([...alerts]));
  },

  subscribe(callback: (alerts: Alert[]) => void): () => void {
    listeners.push(callback);
    return () => {
      listeners = listeners.filter((l) => l !== callback);
    };
  },
};
