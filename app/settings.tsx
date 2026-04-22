import React, { useState } from 'react';
import {
  View, Text, ScrollView, SafeAreaView, StyleSheet, Switch, TouchableOpacity, Alert,
} from 'react-native';
import { router } from 'expo-router';
import { useApp } from '../context/AppContext';
import { DashboardHeader } from '../components/DashboardHeader';
import { COLORS } from '../utils/constants';

export default function SettingsScreen() {
  const { user, logout, unpairDevice, pairedDevice } = useApp();
  const [notifications, setNotifications] = useState(true);
  const [locationTracking, setLocationTracking] = useState(true);
  const [batteryAlerts, setBatteryAlerts] = useState(true);
  const [screenTimeAlerts, setScreenTimeAlerts] = useState(true);
  const [sosAlerts, setSosAlerts] = useState(true);
  const [darkMode] = useState(true);

  function handleUnpair() {
    Alert.alert(
      'Unpair Device',
      `Are you sure you want to unpair ${pairedDevice?.name ?? 'this device'}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Unpair',
          style: 'destructive',
          onPress: () => { unpairDevice(); router.back(); },
        },
      ]
    );
  }

  function handleLogout() {
    Alert.alert('Log Out', 'Are you sure you want to log out?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Log Out',
        style: 'destructive',
        onPress: () => { logout(); router.replace('/'); },
      },
    ]);
  }

  const ToggleRow = ({
    label, value, onChange, icon, desc,
  }: {
    label: string; value: boolean; onChange: (v: boolean) => void; icon: string; desc?: string;
  }) => (
    <View style={styles.toggleRow}>
      <Text style={styles.toggleIcon}>{icon}</Text>
      <View style={styles.toggleInfo}>
        <Text style={styles.toggleLabel}>{label}</Text>
        {desc && <Text style={styles.toggleDesc}>{desc}</Text>}
      </View>
      <Switch
        value={value}
        onValueChange={onChange}
        trackColor={{ false: COLORS.cardBorder, true: COLORS.primary + '88' }}
        thumbColor={value ? COLORS.primary : COLORS.textMuted}
      />
    </View>
  );

  return (
    <SafeAreaView style={styles.safe}>
      <DashboardHeader title="Settings" onBack={() => router.back()} />
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>

        {/* Profile */}
        {user && (
          <View style={styles.profileCard}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{user.name.charAt(0).toUpperCase()}</Text>
            </View>
            <View>
              <Text style={styles.profileName}>{user.name}</Text>
              <Text style={styles.profileEmail}>{user.email}</Text>
              <View style={styles.roleBadge}>
                <Text style={styles.roleText}>{user.role.toUpperCase()}</Text>
              </View>
            </View>
          </View>
        )}

        {/* Notifications */}
        <Text style={styles.sectionTitle}>Notifications</Text>
        <View style={styles.section}>
          <ToggleRow label="Push Notifications" value={notifications} onChange={setNotifications} icon="🔔" desc="Receive alerts on this device" />
          <ToggleRow label="SOS Alerts" value={sosAlerts} onChange={setSosAlerts} icon="🚨" desc="Emergency alerts from child" />
          <ToggleRow label="Battery Alerts" value={batteryAlerts} onChange={setBatteryAlerts} icon="🔋" desc="Alert when battery < 20%" />
          <ToggleRow label="Screen Time Alerts" value={screenTimeAlerts} onChange={setScreenTimeAlerts} icon="⏱" desc="Alert when limit exceeded" />
        </View>

        {/* Privacy */}
        <Text style={styles.sectionTitle}>Privacy & Monitoring</Text>
        <View style={styles.section}>
          <ToggleRow label="Location Tracking" value={locationTracking} onChange={setLocationTracking} icon="📍" desc="Track child's location" />
          <ToggleRow label="Dark Mode" value={darkMode} onChange={() => {}} icon="🌙" desc="Always on for better visibility" />
        </View>

        {/* Screen Time Limits */}
        <Text style={styles.sectionTitle}>Screen Time Limits</Text>
        <View style={styles.section}>
          {[
            { label: 'Daily Limit', value: '3 hours', icon: '⏰' },
            { label: 'Bedtime Mode', value: '9:00 PM', icon: '🌛' },
            { label: 'Weekend Limit', value: '5 hours', icon: '📅' },
          ].map((item) => (
            <TouchableOpacity key={item.label} style={styles.settingRow}>
              <Text style={styles.toggleIcon}>{item.icon}</Text>
              <Text style={styles.toggleLabel}>{item.label}</Text>
              <Text style={styles.settingValue}>{item.value} ›</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Device */}
        <Text style={styles.sectionTitle}>Device</Text>
        <View style={styles.section}>
          {pairedDevice && (
            <TouchableOpacity style={styles.dangerRow} onPress={handleUnpair}>
              <Text style={styles.toggleIcon}>🔗</Text>
              <Text style={styles.dangerLabel}>Unpair {pairedDevice.name}</Text>
              <Text style={styles.dangerArrow}>›</Text>
            </TouchableOpacity>
          )}
          <TouchableOpacity style={styles.settingRow} onPress={() => router.push('/pairing')}>
            <Text style={styles.toggleIcon}>➕</Text>
            <Text style={styles.toggleLabel}>Add New Device</Text>
            <Text style={styles.settingValue}>›</Text>
          </TouchableOpacity>
        </View>

        {/* About */}
        <Text style={styles.sectionTitle}>About</Text>
        <View style={styles.section}>
          {[
            { label: 'App Version', value: '1.0.0', icon: 'ℹ️' },
            { label: 'Privacy Policy', value: '›', icon: '🔒' },
            { label: 'Terms of Service', value: '›', icon: '📄' },
            { label: 'Support', value: '›', icon: '💬' },
          ].map((item) => (
            <View key={item.label} style={styles.settingRow}>
              <Text style={styles.toggleIcon}>{item.icon}</Text>
              <Text style={styles.toggleLabel}>{item.label}</Text>
              <Text style={styles.settingValue}>{item.value}</Text>
            </View>
          ))}
        </View>

        {/* Logout */}
        {user && (
          <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
            <Text style={styles.logoutText}>Log Out</Text>
          </TouchableOpacity>
        )}

        <Text style={styles.footer}>Guardian AI Family Safety © 2024</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.background },
  scroll: { padding: 20, paddingBottom: 40 },
  profileCard: {
    backgroundColor: COLORS.card,
    borderRadius: 16,
    padding: 18,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
    gap: 16,
  },
  avatar: {
    width: 56,
    height: 56,
    backgroundColor: COLORS.primary,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: { color: '#fff', fontSize: 22, fontWeight: '800' },
  profileName: { color: COLORS.text, fontSize: 17, fontWeight: '700' },
  profileEmail: { color: COLORS.textSecondary, fontSize: 13, marginTop: 2 },
  roleBadge: {
    backgroundColor: COLORS.primary + '22',
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 3,
    marginTop: 5,
    alignSelf: 'flex-start',
  },
  roleText: { color: COLORS.primary, fontSize: 10, fontWeight: '700' },
  sectionTitle: { color: COLORS.textSecondary, fontSize: 12, fontWeight: '700', letterSpacing: 1, marginBottom: 10, marginTop: 4, textTransform: 'uppercase' },
  section: {
    backgroundColor: COLORS.card,
    borderRadius: 14,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
    overflow: 'hidden',
  },
  toggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.cardBorder,
    gap: 12,
  },
  toggleIcon: { fontSize: 20, width: 28, textAlign: 'center' },
  toggleInfo: { flex: 1 },
  toggleLabel: { color: COLORS.text, fontSize: 14, fontWeight: '600' },
  toggleDesc: { color: COLORS.textMuted, fontSize: 12, marginTop: 2 },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.cardBorder,
    gap: 12,
  },
  settingValue: { color: COLORS.textMuted, fontSize: 13, marginLeft: 'auto' },
  dangerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.cardBorder,
    gap: 12,
  },
  dangerLabel: { color: COLORS.alert, fontSize: 14, fontWeight: '600', flex: 1 },
  dangerArrow: { color: COLORS.alert },
  logoutBtn: {
    backgroundColor: COLORS.alert + '22',
    borderRadius: 14,
    padding: 16,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: COLORS.alert + '44',
    marginBottom: 20,
  },
  logoutText: { color: COLORS.alert, fontSize: 16, fontWeight: '700' },
  footer: { color: COLORS.textMuted, fontSize: 12, textAlign: 'center' },
});
