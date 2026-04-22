import { logger } from '../utils/logger';

export interface BatteryStatus {
  level: number; // 0-100
  isCharging: boolean;
  estimatedTimeRemaining?: number; // minutes
}

// Simulates real battery monitoring
let mockBatteryLevel = 72;
let mockCharging = false;

export const batteryService = {
  async getBatteryStatus(): Promise<BatteryStatus> {
    try {
      // In production: use expo-battery
      // const battery = await Battery.getBatteryLevelAsync();
      // const state = await Battery.getBatteryStateAsync();

      // Simulate gradual drain
      if (!mockCharging && mockBatteryLevel > 5) {
        mockBatteryLevel = Math.max(5, mockBatteryLevel - Math.random() * 0.5);
      } else if (mockCharging && mockBatteryLevel < 100) {
        mockBatteryLevel = Math.min(100, mockBatteryLevel + Math.random() * 1.5);
      }

      return {
        level: Math.round(mockBatteryLevel),
        isCharging: mockCharging,
        estimatedTimeRemaining: mockCharging ? undefined : Math.round((mockBatteryLevel / 100) * 480),
      };
    } catch (error) {
      logger.error('SERVICE_ERROR', error);
      return { level: 50, isCharging: false };
    }
  },

  setCharging(charging: boolean): void {
    mockCharging = charging;
  },

  startMonitoring(callback: (status: BatteryStatus) => void, intervalMs = 30000): () => void {
    const interval = setInterval(async () => {
      const status = await batteryService.getBatteryStatus();
      callback(status);
    }, intervalMs);
    return () => clearInterval(interval);
  },
};
