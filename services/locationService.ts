import { LocationData } from '../types/device';
import { logger } from '../utils/logger';

// Mock locations simulating movement around a neighborhood
const MOCK_LOCATIONS: LocationData[] = [
  { latitude: 37.7749, longitude: -122.4194, accuracy: 10, timestamp: new Date(), address: 'Home - 123 Oak Street' },
  { latitude: 37.7751, longitude: -122.4188, accuracy: 12, timestamp: new Date(), address: 'Near Home' },
  { latitude: 37.7758, longitude: -122.4175, accuracy: 8, timestamp: new Date(), address: 'Oak Street & 5th Ave' },
  { latitude: 37.7762, longitude: -122.4165, accuracy: 15, timestamp: new Date(), address: 'Lincoln Middle School' },
  { latitude: 37.7760, longitude: -122.4170, accuracy: 10, timestamp: new Date(), address: 'School Playground' },
];

let currentLocationIndex = 0;

export const locationService = {
  async getCurrentLocation(): Promise<LocationData> {
    try {
      // In production: use expo-location
      // const { status } = await Location.requestForegroundPermissionsAsync();
      // const loc = await Location.getCurrentPositionAsync({});

      const location = {
        ...MOCK_LOCATIONS[currentLocationIndex],
        timestamp: new Date(),
      };

      logger.log('LOCATION_UPDATED', {
        lat: location.latitude,
        lng: location.longitude,
        address: location.address,
      });

      return location;
    } catch (error) {
      logger.error('SERVICE_ERROR', error);
      return MOCK_LOCATIONS[0];
    }
  },

  simulateMovement(): void {
    currentLocationIndex = (currentLocationIndex + 1) % MOCK_LOCATIONS.length;
  },

  startTracking(callback: (location: LocationData) => void, intervalMs = 30000): () => void {
    const interval = setInterval(async () => {
      locationService.simulateMovement();
      const location = await locationService.getCurrentLocation();
      callback(location);
    }, intervalMs);
    return () => clearInterval(interval);
  },

  async getLastKnownLocation(): Promise<LocationData> {
    return MOCK_LOCATIONS[currentLocationIndex];
  },
};
