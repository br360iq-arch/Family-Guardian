import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import { User } from '../types/user';
import { DeviceInfo } from '../types/device';
import { Alert } from '../types/alert';
import { alertService } from '../services/alertService';
import { deviceService } from '../services/deviceService';
import { logger } from '../utils/logger';

interface AppContextType {
  // Auth
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  register: (email: string, password: string, name: string, role: 'parent' | 'child') => Promise<boolean>;
  logout: () => void;

  // Device
  pairedDevice: DeviceInfo | null;
  pairDevice: (code: string, childName: string) => Promise<boolean>;
  unpairDevice: () => void;
  refreshDevice: () => Promise<void>;

  // Alerts
  alerts: Alert[];
  unreadCount: number;
  markAlertRead: (id: string) => void;
  markAllRead: () => void;
  triggerSOS: () => void;
}

const AppContext = createContext<AppContextType | null>(null);

// Mock user storage
const MOCK_USERS: Record<string, { password: string; user: User }> = {
  'parent@demo.com': {
    password: 'demo1234',
    user: { id: 'user_1', email: 'parent@demo.com', name: 'Alex Johnson', role: 'parent', createdAt: new Date() },
  },
};

export function AppProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [pairedDevice, setPairedDevice] = useState<DeviceInfo | null>(null);
  const [alerts, setAlerts] = useState<Alert[]>(alertService.getAlerts());

  useEffect(() => {
    logger.log('APP_STARTED');

    const unsubDevice = deviceService.subscribe((device) => setPairedDevice(device));
    const unsubAlerts = alertService.subscribe((a) => setAlerts(a));

    return () => {
      unsubDevice();
      unsubAlerts();
    };
  }, []);

  const login = useCallback(async (email: string, password: string): Promise<boolean> => {
    try {
      const record = MOCK_USERS[email.toLowerCase()];
      if (!record || record.password !== password) return false;
      setUser(record.user);
      logger.log('USER_LOGGED_IN', { email, role: record.user.role });
      return true;
    } catch {
      return false;
    }
  }, []);

  const register = useCallback(
    async (email: string, password: string, name: string, role: 'parent' | 'child'): Promise<boolean> => {
      try {
        const newUser: User = {
          id: `user_${Date.now()}`,
          email,
          name,
          role,
          createdAt: new Date(),
        };
        MOCK_USERS[email.toLowerCase()] = { password, user: newUser };
        setUser(newUser);
        logger.log('USER_LOGGED_IN', { email, role, action: 'register' });
        return true;
      } catch {
        return false;
      }
    },
    []
  );

  const logout = useCallback(() => {
    logger.log('USER_LOGGED_OUT', { userId: user?.id });
    setUser(null);
  }, [user]);

  const pairDevice = useCallback(async (code: string, childName: string): Promise<boolean> => {
    return deviceService.connectWithPairingCode(code, childName);
  }, []);

  const unpairDevice = useCallback(() => {
    deviceService.unpairDevice();
  }, []);

  const refreshDevice = useCallback(async () => {
    await deviceService.refreshDeviceInfo();
  }, []);

  const markAlertRead = useCallback((id: string) => {
    alertService.markAsRead(id);
  }, []);

  const markAllRead = useCallback(() => {
    alertService.markAllAsRead();
  }, []);

  const triggerSOS = useCallback(() => {
    const childName = pairedDevice?.childName ?? 'Child';
    alertService.triggerSOS(childName);
    logger.log('SOS_TRIGGERED', { childName });
  }, [pairedDevice]);

  const unreadCount = alerts.filter((a) => !a.isRead).length;

  return (
    <AppContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        login,
        register,
        logout,
        pairedDevice,
        pairDevice,
        unpairDevice,
        refreshDevice,
        alerts,
        unreadCount,
        markAlertRead,
        markAllRead,
        triggerSOS,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp(): AppContextType {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
