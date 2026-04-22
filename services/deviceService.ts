import { DeviceInfo } from '../types/device';
import { logger } from '../utils/logger';
import { batteryService } from './batteryService';
import { locationService } from './locationService';
import { usageService } from './usageService';

const MOCK_PAIRING_CODE = '847291';

let pairedDevice: DeviceInfo | null = null;
let pairingListeners: ((device: DeviceInfo | null) => void)[] = [];

export const deviceService = {
  generatePairingCode(): string {
    // In production: generate cryptographically secure random code
    return MOCK_PAIRING_CODE;
  },

  async connectWithPairingCode(code: string, childName: string): Promise<boolean> {
    try {
      logger.log('PAIRING_INITIATED', { code, childName });

      if (code !== MOCK_PAIRING_CODE) {
        logger.log('PAIRING_FAILED', { reason: 'Invalid code' });
        return false;
      }

      // Simulate connection delay
      await new Promise((resolve) => setTimeout(resolve, 1500));

      const battery = await batteryService.getBatteryStatus();
      const location = await locationService.getCurrentLocation();
      const apps = await usageService.getInstalledAppsCount();
      const screenTime = await usageService.getScreenTimeStats();

      pairedDevice = {
        id: `device_${Date.now()}`,
        name: `${childName}'s Phone`,
        platform: 'android',
        batteryLevel: battery.level,
        batteryCharging: battery.isCharging,
        isOnline: true,
        lastSeen: new Date(),
        location,
        screenTimeToday: screenTime.today,
        installedAppsCount: apps,
        pairingCode: code,
        isPaired: true,
        childName,
      };

      logger.log('PAIRING_SUCCESS', { deviceId: pairedDevice.id, childName });
      logger.log('DEVICE_CONNECTED', { deviceId: pairedDevice.id });
      pairingListeners.forEach((cb) => cb(pairedDevice));
      return true;
    } catch (error) {
      logger.error('PAIRING_FAILED', error);
      return false;
    }
  },

  async refreshDeviceInfo(): Promise<DeviceInfo | null> {
    if (!pairedDevice) return null;

    try {
      const battery = await batteryService.getBatteryStatus();
      const location = await locationService.getCurrentLocation();
      const screenTime = await usageService.getScreenTimeStats();

      pairedDevice = {
        ...pairedDevice,
        batteryLevel: battery.level,
        batteryCharging: battery.isCharging,
        location,
        screenTimeToday: screenTime.today,
        lastSeen: new Date(),
        isOnline: true,
      };

      pairingListeners.forEach((cb) => cb(pairedDevice));
      return pairedDevice;
    } catch (error) {
      logger.error('SERVICE_ERROR', error);
      return pairedDevice;
    }
  },

  getPairedDevice(): DeviceInfo | null {
    return pairedDevice;
  },

  unpairDevice(): void {
    logger.log('DEVICE_DISCONNECTED', { deviceId: pairedDevice?.id });
    pairedDevice = null;
    pairingListeners.forEach((cb) => cb(null));
  },

  subscribe(callback: (device: DeviceInfo | null) => void): () => void {
    pairingListeners.push(callback);
    return () => {
      pairingListeners = pairingListeners.filter((l) => l !== callback);
    };
  },

  startAutoRefresh(intervalMs = 30000): () => void {
    const interval = setInterval(() => {
      deviceService.refreshDeviceInfo();
    }, intervalMs);
    return () => clearInterval(interval);
  },
};
