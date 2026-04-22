import { logger } from '../utils/logger';

// Placeholder for expo-notifications integration
export const notificationService = {
  async requestPermissions(): Promise<boolean> {
    try {
      // In production:
      // const { status } = await Notifications.requestPermissionsAsync();
      // return status === 'granted';
      return true;
    } catch (error) {
      logger.error('SERVICE_ERROR', error);
      return false;
    }
  },

  async scheduleLocalNotification(title: string, body: string): Promise<void> {
    try {
      // In production:
      // await Notifications.scheduleNotificationAsync({
      //   content: { title, body, sound: true },
      //   trigger: null,
      // });
      console.log(`[GuardianAI] Notification: ${title} - ${body}`);
    } catch (error) {
      logger.error('SERVICE_ERROR', error);
    }
  },

  async sendSOSNotification(childName: string): Promise<void> {
    await notificationService.scheduleLocalNotification(
      '🚨 SOS Alert!',
      `${childName} has triggered an emergency SOS. Check on them immediately!`
    );
  },

  async sendBatteryNotification(childName: string, level: number): Promise<void> {
    await notificationService.scheduleLocalNotification(
      '🔋 Low Battery Warning',
      `${childName}'s device is at ${level}% battery.`
    );
  },
};
