import React, { useState } from 'react';
import {
  View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity, Alert,
} from 'react-native';
import { router } from 'expo-router';
import { useApp } from '../context/AppContext';
import { DashboardHeader } from '../components/DashboardHeader';
import { BigActionButton } from '../components/BigActionButton';
import { COLORS } from '../utils/constants';

export default function ChildDeviceScreen() {
  const { triggerSOS, pairedDevice } = useApp();
  const [sosSent, setSosSent] = useState(false);
  const [locationSent, setLocationSent] = useState(false);

  function handleSOS() {
    Alert.alert(
      '🚨 Send SOS Alert',
      'This will send an emergency alert to your parent. Are you sure?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Send SOS',
          style: 'destructive',
          onPress: () => {
            triggerSOS();
            setSosSent(true);
            setTimeout(() => setSosSent(false), 5000);
          },
        },
      ]
    );
  }

  function handleSendLocation() {
    setLocationSent(true);
    setTimeout(() => setLocationSent(false), 4000);
    Alert.alert('📍 Location Sent', 'Your current location has been shared with your parent.');
  }

  const isMonitored = !!pairedDevice;

  return (
    <SafeAreaView style={styles.safe}>
      <DashboardHeader title="Child Device Mode" onBack={() => router.back()} />
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>

        {/* Status Banner */}
        <View style={[styles.statusBanner, { borderColor: isMonitored ? COLORS.success : COLORS.warning }]}>
          <Text style={styles.statusEmoji}>{isMonitored ? '🛡️' : '⚠️'}</Text>
          <View>
            <Text style={[styles.statusTitle, { color: isMonitored ? COLORS.success : COLORS.warning }]}>
              {isMonitored ? 'Monitoring Active' : 'Not Connected'}
            </Text>
            <Text style={styles.statusSub}>
              {isMonitored ? 'This device is being monitored' : 'Enter a pairing code to connect'}
            </Text>
          </View>
          <View style={[styles.pulsingDot, { backgroundColor: isMonitored ? COLORS.success : COLORS.warning }]} />
        </View>

        {/* Connection info */}
        {isMonitored && (
          <View style={styles.infoBox}>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Device Name</Text>
              <Text style={styles.infoValue}>{pairedDevice?.name}</Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Status</Text>
              <Text style={[styles.infoValue, { color: COLORS.success }]}>Connected</Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Battery</Text>
              <Text style={styles.infoValue}>{pairedDevice?.batteryLevel}%</Text>
            </View>
          </View>
        )}

        {/* Monitoring info cards */}
        <Text style={styles.sectionTitle}>What Is Being Monitored</Text>
        {[
          { icon: '📍', label: 'Location Tracking', desc: 'Your location is shared with your parent' },
          { icon: '🔋', label: 'Battery Status', desc: 'Low battery alerts sent automatically' },
          { icon: '⏱', label: 'Screen Time', desc: 'Daily usage is tracked per app' },
          { icon: '📦', label: 'Installed Apps', desc: 'App list visible to parent' },
        ].map((item) => (
          <View key={item.label} style={styles.monitorCard}>
            <Text style={styles.monitorIcon}>{item.icon}</Text>
            <View>
              <Text style={styles.monitorLabel}>{item.label}</Text>
              <Text style={styles.monitorDesc}>{item.desc}</Text>
            </View>
          </View>
        ))}

        {/* Actions */}
        <Text style={styles.sectionTitle}>Actions</Text>

        {!isMonitored && (
          <BigActionButton
            label="Enter Pairing Code"
            icon="🔗"
            onPress={() => router.push('/pairing')}
            color={COLORS.primary}
          />
        )}

        <TouchableOpacity
          style={[styles.locationBtn, locationSent && { opacity: 0.7 }]}
          onPress={handleSendLocation}
          activeOpacity={0.8}
          disabled={locationSent}
        >
          <Text style={styles.locationIcon}>📍</Text>
          <Text style={styles.locationLabel}>
            {locationSent ? 'Location Sent ✓' : 'Send My Location'}
          </Text>
        </TouchableOpacity>

        {/* SOS Button */}
        <TouchableOpacity
          style={[styles.sosBtn, sosSent && styles.sosSent]}
          onPress={handleSOS}
          activeOpacity={0.75}
        >
          <Text style={styles.sosIcon}>🆘</Text>
          <Text style={styles.sosLabel}>{sosSent ? 'SOS Alert Sent!' : 'Emergency SOS'}</Text>
          <Text style={styles.sosSub}>Tap to alert your parent immediately</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.background },
  scroll: { padding: 20, paddingBottom: 40 },
  statusBanner: {
    backgroundColor: COLORS.card,
    borderRadius: 16,
    padding: 18,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 2,
    marginBottom: 16,
    gap: 12,
  },
  statusEmoji: { fontSize: 32 },
  statusTitle: { fontSize: 16, fontWeight: '700' },
  statusSub: { color: COLORS.textSecondary, fontSize: 12, marginTop: 2 },
  pulsingDot: { width: 10, height: 10, borderRadius: 5, marginLeft: 'auto' },
  infoBox: {
    backgroundColor: COLORS.card,
    borderRadius: 14,
    padding: 16,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
  },
  infoRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: COLORS.cardBorder },
  infoLabel: { color: COLORS.textSecondary, fontSize: 13 },
  infoValue: { color: COLORS.text, fontSize: 13, fontWeight: '600' },
  sectionTitle: { color: COLORS.textSecondary, fontSize: 12, fontWeight: '700', letterSpacing: 1, marginBottom: 12, marginTop: 8, textTransform: 'uppercase' },
  monitorCard: {
    backgroundColor: COLORS.card,
    borderRadius: 12,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
    gap: 14,
  },
  monitorIcon: { fontSize: 24 },
  monitorLabel: { color: COLORS.text, fontSize: 14, fontWeight: '600' },
  monitorDesc: { color: COLORS.textSecondary, fontSize: 12, marginTop: 2 },
  locationBtn: {
    backgroundColor: COLORS.card,
    borderRadius: 14,
    padding: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: COLORS.cyan,
    marginBottom: 14,
    gap: 10,
  },
  locationIcon: { fontSize: 22 },
  locationLabel: { color: COLORS.cyan, fontSize: 16, fontWeight: '700' },
  sosBtn: {
    backgroundColor: COLORS.alert,
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    marginBottom: 12,
    borderWidth: 3,
    borderColor: COLORS.alertDark,
  },
  sosSent: { backgroundColor: COLORS.success, borderColor: '#15803d' },
  sosIcon: { fontSize: 40, marginBottom: 6 },
  sosLabel: { color: '#fff', fontSize: 20, fontWeight: '900' },
  sosSub: { color: '#ffffff99', fontSize: 12, marginTop: 4 },
});
