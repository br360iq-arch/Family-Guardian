import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { DeviceInfo } from '../types/device';
import { COLORS } from '../utils/constants';
import { usageService } from '../services/usageService';

interface Props {
  device: DeviceInfo;
}

export function DeviceCard({ device }: Props) {
  const batteryColor =
    device.batteryLevel > 50
      ? COLORS.success
      : device.batteryLevel > 20
      ? COLORS.warning
      : COLORS.alert;

  const batteryBarWidth = `${device.batteryLevel}%`;

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <View style={styles.deviceIcon}>
          <Text style={styles.deviceEmoji}>📱</Text>
        </View>
        <View style={styles.headerInfo}>
          <Text style={styles.deviceName}>{device.name}</Text>
          <View style={styles.statusRow}>
            <View style={[styles.statusDot, { backgroundColor: device.isOnline ? COLORS.success : COLORS.alert }]} />
            <Text style={styles.statusText}>{device.isOnline ? 'Online' : 'Offline'}</Text>
          </View>
        </View>
        <View style={styles.platformBadge}>
          <Text style={styles.platformText}>{device.platform.toUpperCase()}</Text>
        </View>
      </View>

      {/* Battery Bar */}
      <View style={styles.batterySection}>
        <Text style={styles.batteryLabel}>Battery</Text>
        <View style={styles.batteryBarTrack}>
          <View style={[styles.batteryBarFill, { width: batteryBarWidth, backgroundColor: batteryColor }]} />
        </View>
        <Text style={[styles.batteryValue, { color: batteryColor }]}>
          {device.batteryLevel}%{device.batteryCharging ? ' ⚡' : ''}
        </Text>
      </View>

      <View style={styles.statsRow}>
        <View style={styles.stat}>
          <Text style={styles.statValue}>{usageService.formatMinutes(device.screenTimeToday)}</Text>
          <Text style={styles.statLabel}>Screen Time</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.stat}>
          <Text style={styles.statValue}>{device.installedAppsCount}</Text>
          <Text style={styles.statLabel}>Apps</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.stat}>
          <Text style={styles.statValue}>{device.location?.address?.split(' - ')[0] ?? 'Unknown'}</Text>
          <Text style={styles.statLabel}>Location</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.card,
    borderRadius: 16,
    padding: 18,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
  },
  header: { flexDirection: 'row', alignItems: 'center', marginBottom: 16 },
  deviceIcon: {
    width: 48,
    height: 48,
    backgroundColor: COLORS.primary + '22',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  deviceEmoji: { fontSize: 24 },
  headerInfo: { flex: 1 },
  deviceName: { color: COLORS.text, fontSize: 16, fontWeight: '700' },
  statusRow: { flexDirection: 'row', alignItems: 'center', marginTop: 3 },
  statusDot: { width: 7, height: 7, borderRadius: 4, marginRight: 5 },
  statusText: { color: COLORS.textSecondary, fontSize: 12 },
  platformBadge: {
    backgroundColor: COLORS.cardBorder,
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  platformText: { color: COLORS.textMuted, fontSize: 10, fontWeight: '700' },
  batterySection: { flexDirection: 'row', alignItems: 'center', marginBottom: 14 },
  batteryLabel: { color: COLORS.textSecondary, fontSize: 12, width: 50 },
  batteryBarTrack: { flex: 1, height: 6, backgroundColor: COLORS.cardBorder, borderRadius: 3, marginHorizontal: 8 },
  batteryBarFill: { height: 6, borderRadius: 3 },
  batteryValue: { fontSize: 12, fontWeight: '600', width: 48, textAlign: 'right' },
  statsRow: { flexDirection: 'row', justifyContent: 'space-around' },
  stat: { alignItems: 'center', flex: 1 },
  statValue: { color: COLORS.text, fontSize: 13, fontWeight: '700', textAlign: 'center' },
  statLabel: { color: COLORS.textMuted, fontSize: 11, marginTop: 2 },
  statDivider: { width: 1, backgroundColor: COLORS.cardBorder },
});
