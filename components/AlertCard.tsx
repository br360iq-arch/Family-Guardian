import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Alert, AlertSeverity } from '../types/alert';
import { COLORS } from '../utils/constants';

interface Props {
  alert: Alert;
  onPress?: (alert: Alert) => void;
}

const SEVERITY_CONFIG: Record<AlertSeverity, { color: string; bg: string; icon: string }> = {
  info: { color: COLORS.primary, bg: COLORS.primary + '22', icon: 'ℹ️' },
  warning: { color: COLORS.warning, bg: COLORS.warning + '22', icon: '⚠️' },
  critical: { color: COLORS.alert, bg: COLORS.alert + '22', icon: '🚨' },
};

function timeAgo(date: Date): string {
  const seconds = Math.floor((Date.now() - date.getTime()) / 1000);
  if (seconds < 60) return 'Just now';
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  return `${Math.floor(hours / 24)}d ago`;
}

export function AlertCard({ alert, onPress }: Props) {
  const config = SEVERITY_CONFIG[alert.severity];

  return (
    <TouchableOpacity
      style={[styles.card, !alert.isRead && styles.unread, { borderLeftColor: config.color }]}
      onPress={() => onPress?.(alert)}
      activeOpacity={0.7}
    >
      <View style={[styles.iconWrap, { backgroundColor: config.bg }]}>
        <Text style={styles.icon}>{config.icon}</Text>
      </View>
      <View style={styles.content}>
        <View style={styles.titleRow}>
          <Text style={styles.title}>{alert.title}</Text>
          {!alert.isRead && <View style={styles.dot} />}
        </View>
        <Text style={styles.message} numberOfLines={2}>{alert.message}</Text>
        <Text style={styles.time}>{timeAgo(alert.timestamp)}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.card,
    borderRadius: 14,
    padding: 14,
    flexDirection: 'row',
    marginBottom: 10,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
    borderLeftWidth: 4,
  },
  unread: { backgroundColor: '#111827' },
  iconWrap: {
    width: 44,
    height: 44,
    borderRadius: 11,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  icon: { fontSize: 20 },
  content: { flex: 1 },
  titleRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 4 },
  title: { color: COLORS.text, fontSize: 14, fontWeight: '700', flex: 1 },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.primary,
    marginLeft: 6,
  },
  message: { color: COLORS.textSecondary, fontSize: 12, lineHeight: 18, marginBottom: 6 },
  time: { color: COLORS.textMuted, fontSize: 11 },
});
