import React, { useEffect, useState, useCallback } from 'react';
import {
  View, Text, ScrollView, SafeAreaView, StyleSheet, RefreshControl, TouchableOpacity,
} from 'react-native';
import { router } from 'expo-router';
import { useApp } from '../context/AppContext';
import { DashboardHeader } from '../components/DashboardHeader';
import { StatusCard } from '../components/StatusCard';
import { DeviceCard } from '../components/DeviceCard';
import { BigActionButton } from '../components/BigActionButton';
import { COLORS } from '../utils/constants';
import { usageService } from '../services/usageService';

export default function ParentDashboard() {
  const { pairedDevice, refreshDevice, alerts, unreadCount, user } = useApp();
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await refreshDevice();
    setRefreshing(false);
  }, [refreshDevice]);

  const batteryStatus =
    (pairedDevice?.batteryLevel ?? 100) > 50
      ? 'ok'
      : (pairedDevice?.batteryLevel ?? 100) > 20
      ? 'warning'
      : 'critical';

  const screenTimeMinutes = pairedDevice?.screenTimeToday ?? 0;
  const screenTimeStatus = screenTimeMinutes > 180 ? 'critical' : screenTimeMinutes > 120 ? 'warning' : 'ok';

  return (
    <SafeAreaView style={styles.safe}>
      <DashboardHeader
        title="Parent Dashboard"
        subtitle={user ? `Hello, ${user.name}` : undefined}
        onBack={() => router.back()}
        rightAction={{ label: '🔔', onPress: () => router.push('/alerts') }}
        badgeCount={unreadCount}
      />
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={COLORS.primary} />}
      >
        {/* No device paired */}
        {!pairedDevice ? (
          <View style={styles.noPairBox}>
            <Text style={styles.noPairEmoji}>📵</Text>
            <Text style={styles.noPairTitle}>No Device Paired</Text>
            <Text style={styles.noPairSub}>Pair with your child's device to start monitoring.</Text>
            <BigActionButton
              label="Pair Child Device"
              icon="🔗"
              onPress={() => router.push('/pairing')}
              color={COLORS.primary}
            />
          </View>
        ) : (
          <>
            {/* Device Card */}
            <Text style={styles.sectionTitle}>Connected Device</Text>
            <DeviceCard device={pairedDevice} />

            {/* Status Cards */}
            <Text style={styles.sectionTitle}>Live Status</Text>
            <StatusCard
              title="Battery Level"
              value={`${pairedDevice.batteryLevel}%${pairedDevice.batteryCharging ? ' ⚡' : ''}`}
              subtitle={pairedDevice.batteryCharging ? 'Currently charging' : 'Not charging'}
              icon="🔋"
              status={batteryStatus}
            />
            <StatusCard
              title="Screen Time Today"
              value={usageService.formatMinutes(screenTimeMinutes)}
              subtitle={`Limit: ${usageService.formatMinutes(180)} • ${screenTimeMinutes > 180 ? 'Exceeded!' : 'Within limit'}`}
              icon="⏱"
              status={screenTimeStatus}
            />
            <StatusCard
              title="Installed Apps"
              value={`${pairedDevice.installedAppsCount} apps`}
              subtitle="Tap to review installed apps"
              icon="📦"
              status="info"
            />
            <StatusCard
              title="Location Status"
              value={pairedDevice.location?.address?.split(' - ')[0] ?? 'Unknown'}
              subtitle={pairedDevice.location ? `Last updated: just now` : 'Location not available'}
              icon="📍"
              status={pairedDevice.location ? 'ok' : 'warning'}
            />
            <StatusCard
              title="Alert Notifications"
              value={`${unreadCount} unread`}
              subtitle={`${alerts.length} total alerts`}
              icon="🔔"
              status={unreadCount > 0 ? 'warning' : 'ok'}
            />
            <StatusCard
              title="Device Status"
              value={pairedDevice.isOnline ? 'Online' : 'Offline'}
              subtitle={`Last seen: just now`}
              icon="📡"
              status={pairedDevice.isOnline ? 'ok' : 'critical'}
            />
          </>
        )}

        {/* Navigation shortcuts */}
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.quickRow}>
          <TouchableOpacity style={styles.quickBtn} onPress={() => router.push('/alerts')}>
            <Text style={styles.quickEmoji}>🚨</Text>
            <Text style={styles.quickLabel}>Alerts</Text>
            {unreadCount > 0 && <View style={styles.badge}><Text style={styles.badgeText}>{unreadCount}</Text></View>}
          </TouchableOpacity>
          <TouchableOpacity style={styles.quickBtn} onPress={() => router.push('/pairing')}>
            <Text style={styles.quickEmoji}>🔗</Text>
            <Text style={styles.quickLabel}>Pairing</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.quickBtn} onPress={() => router.push('/settings')}>
            <Text style={styles.quickEmoji}>⚙️</Text>
            <Text style={styles.quickLabel}>Settings</Text>
          </TouchableOpacity>
        </View>

        {/* Placeholder future features */}
        <Text style={styles.sectionTitle}>Coming Soon</Text>
        {[
          { icon: '🗺️', label: 'Real GPS Tracking', desc: 'Live map with history' },
          { icon: '🚫', label: 'App Blocking', desc: 'Block specific apps remotely' },
          { icon: '🤖', label: 'AI Behavior Analysis', desc: 'Detect unusual patterns' },
          { icon: '☁️', label: 'Cloud Sync', desc: 'Access data from any device' },
        ].map((f) => (
          <View key={f.label} style={styles.futureCard}>
            <Text style={styles.futureIcon}>{f.icon}</Text>
            <View>
              <Text style={styles.futureLabel}>{f.label}</Text>
              <Text style={styles.futureDesc}>{f.desc}</Text>
            </View>
            <Text style={styles.futureBadge}>SOON</Text>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.background },
  scroll: { padding: 20, paddingBottom: 40 },
  sectionTitle: { color: COLORS.textSecondary, fontSize: 12, fontWeight: '700', letterSpacing: 1, marginBottom: 12, marginTop: 8, textTransform: 'uppercase' },
  noPairBox: { alignItems: 'center', paddingVertical: 40 },
  noPairEmoji: { fontSize: 64, marginBottom: 16 },
  noPairTitle: { color: COLORS.text, fontSize: 22, fontWeight: '800', marginBottom: 8 },
  noPairSub: { color: COLORS.textSecondary, fontSize: 14, textAlign: 'center', marginBottom: 28, maxWidth: 260 },
  quickRow: { flexDirection: 'row', gap: 12, marginBottom: 12 },
  quickBtn: {
    flex: 1,
    backgroundColor: COLORS.card,
    borderRadius: 14,
    padding: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
    position: 'relative',
  },
  quickEmoji: { fontSize: 26, marginBottom: 6 },
  quickLabel: { color: COLORS.textSecondary, fontSize: 12, fontWeight: '600' },
  badge: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: COLORS.alert,
    borderRadius: 10,
    width: 18,
    height: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgeText: { color: '#fff', fontSize: 10, fontWeight: '700' },
  futureCard: {
    backgroundColor: COLORS.card,
    borderRadius: 12,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
    opacity: 0.6,
  },
  futureIcon: { fontSize: 24, marginRight: 12 },
  futureLabel: { color: COLORS.text, fontSize: 14, fontWeight: '600' },
  futureDesc: { color: COLORS.textSecondary, fontSize: 12 },
  futureBadge: {
    marginLeft: 'auto',
    backgroundColor: COLORS.cardBorder,
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 3,
    color: COLORS.textMuted,
    fontSize: 10,
    fontWeight: '700',
  },
});
