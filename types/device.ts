export interface DeviceInfo {
  id: string;
  name: string;
  platform: 'ios' | 'android';
  batteryLevel: number;
  batteryCharging: boolean;
  isOnline: boolean;
  lastSeen: Date;
  location: LocationData | null;
  screenTimeToday: number; // minutes
  installedAppsCount: number;
  pairingCode?: string;
  isPaired: boolean;
  childName?: string;
}

export interface LocationData {
  latitude: number;
  longitude: number;
  accuracy: number;
  timestamp: Date;
  address?: string;
}

export interface AppUsage {
  appName: string;
  packageName: string;
  minutesUsed: number;
  category: string;
  iconColor: string;
}

export interface ScreenTimeStats {
  today: number;
  thisWeek: number[];
  dailyLimit: number;
  topApps: AppUsage[];
}
