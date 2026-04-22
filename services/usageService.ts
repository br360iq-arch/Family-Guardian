import { AppUsage, ScreenTimeStats } from '../types/device';
import { logger } from '../utils/logger';

const MOCK_APPS: AppUsage[] = [
  { appName: 'YouTube', packageName: 'com.google.youtube', minutesUsed: 45, category: 'Entertainment', iconColor: '#ef4444' },
  { appName: 'TikTok', packageName: 'com.tiktok', minutesUsed: 32, category: 'Social', iconColor: '#000000' },
  { appName: 'Roblox', packageName: 'com.roblox.client', minutesUsed: 28, category: 'Gaming', iconColor: '#22c55e' },
  { appName: 'Minecraft', packageName: 'com.mojang.minecraft', minutesUsed: 22, category: 'Gaming', iconColor: '#8b5cf6' },
  { appName: 'Google Chrome', packageName: 'com.android.chrome', minutesUsed: 18, category: 'Browser', iconColor: '#3b82f6' },
  { appName: 'Spotify', packageName: 'com.spotify.music', minutesUsed: 15, category: 'Music', iconColor: '#22c55e' },
  { appName: 'Instagram', packageName: 'com.instagram', minutesUsed: 12, category: 'Social', iconColor: '#f59e0b' },
  { appName: 'Khan Academy', packageName: 'org.khanacademy', minutesUsed: 20, category: 'Education', iconColor: '#06b6d4' },
];

const WEEKLY_DATA = [85, 120, 95, 175, 142, 220, 163]; // Mon-Sun in minutes

export const usageService = {
  async getScreenTimeStats(): Promise<ScreenTimeStats> {
    try {
      const today = MOCK_APPS.reduce((sum, app) => sum + app.minutesUsed, 0);

      logger.log('SCREEN_TIME_UPDATED', { todayMinutes: today });

      return {
        today,
        thisWeek: WEEKLY_DATA,
        dailyLimit: 180,
        topApps: MOCK_APPS.slice(0, 5),
      };
    } catch (error) {
      logger.error('SERVICE_ERROR', error);
      return {
        today: 0,
        thisWeek: [0, 0, 0, 0, 0, 0, 0],
        dailyLimit: 180,
        topApps: [],
      };
    }
  },

  async getInstalledAppsCount(): Promise<number> {
    try {
      // In production: use device management API
      return 47;
    } catch (error) {
      logger.error('SERVICE_ERROR', error);
      return 0;
    }
  },

  formatMinutes(minutes: number): string {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    if (hours === 0) return `${mins}m`;
    if (mins === 0) return `${hours}h`;
    return `${hours}h ${mins}m`;
  },
};
