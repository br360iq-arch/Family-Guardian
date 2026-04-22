import React from 'react';
import {
  View, Text, ScrollView, SafeAreaView, StyleSheet, TouchableOpacity,
} from 'react-native';
import { router } from 'expo-router';
import { useApp } from '../context/AppContext';
import { DashboardHeader } from '../components/DashboardHeader';
import { AlertCard } from '../components/AlertCard';
import { Alert } from '../types/alert';
import { COLORS } from '../utils/constants';

export default function AlertsScreen() {
  const { alerts, unreadCount, markAlertRead, markAllRead } = useApp();

  function handleAlertPress(alert: Alert) {
    markAlertRead(alert.id);
  }

  const criticalAlerts = alerts.filter((a) => a.severity === 'critical');
  const warningAlerts = alerts.filter((a) => a.severity === 'warning');
  const infoAlerts = alerts.filter((a) => a.severity === 'info');

  return (
    <SafeAreaView style={styles.safe}>
      <DashboardHeader
        title="Alerts"
        subtitle={`${unreadCount} unread`}
        onBack={() => router.back()}
        rightAction={unreadCount > 0 ? { label: 'Mark All Read', onPress: markAllRead } : undefined}
      />
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>

        {alerts.length === 0 && (
          <View style={styles.emptyBox}>
            <Text style={styles.emptyEmoji}>✅</Text>
            <Text style={styles.emptyTitle}>All Clear</Text>
            <Text style={styles.emptyText}>No alerts at this time.</Text>
          </View>
        )}

        {criticalAlerts.length > 0 && (
          <>
            <Text style={styles.sectionTitle}>🚨 Critical</Text>
            {criticalAlerts.map((a) => <AlertCard key={a.id} alert={a} onPress={handleAlertPress} />)}
          </>
        )}

        {warningAlerts.length > 0 && (
          <>
            <Text style={styles.sectionTitle}>⚠️ Warnings</Text>
            {warningAlerts.map((a) => <AlertCard key={a.id} alert={a} onPress={handleAlertPress} />)}
          </>
        )}

        {infoAlerts.length > 0 && (
          <>
            <Text style={styles.sectionTitle}>ℹ️ Information</Text>
            {infoAlerts.map((a) => <AlertCard key={a.id} alert={a} onPress={handleAlertPress} />)}
          </>
        )}

        {/* Alert Legend */}
        <View style={styles.legendBox}>
          <Text style={styles.legendTitle}>Alert Types</Text>
          {[
            { color: COLORS.alert, label: 'Critical — Requires immediate action (SOS, device offline)' },
            { color: COLORS.warning, label: 'Warning — Needs attention (low battery, screen time)' },
            { color: COLORS.primary, label: 'Info — General updates (location, app activity)' },
          ].map((l) => (
            <View key={l.label} style={styles.legendRow}>
              <View style={[styles.legendDot, { backgroundColor: l.color }]} />
              <Text style={styles.legendText}>{l.label}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.background },
  scroll: { padding: 20, paddingBottom: 40 },
  sectionTitle: { color: COLORS.textSecondary, fontSize: 12, fontWeight: '700', letterSpacing: 1, marginBottom: 10, marginTop: 8, textTransform: 'uppercase' },
  emptyBox: { alignItems: 'center', paddingVertical: 60 },
  emptyEmoji: { fontSize: 56, marginBottom: 16 },
  emptyTitle: { color: COLORS.text, fontSize: 22, fontWeight: '800' },
  emptyText: { color: COLORS.textSecondary, fontSize: 14, marginTop: 8 },
  legendBox: {
    backgroundColor: COLORS.card,
    borderRadius: 12,
    padding: 16,
    marginTop: 16,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
  },
  legendTitle: { color: COLORS.textSecondary, fontSize: 12, fontWeight: '700', marginBottom: 12, textTransform: 'uppercase', letterSpacing: 1 },
  legendRow: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 8, gap: 10 },
  legendDot: { width: 10, height: 10, borderRadius: 5, marginTop: 3, flexShrink: 0 },
  legendText: { color: COLORS.textSecondary, fontSize: 12, flex: 1, lineHeight: 18 },
});
