import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS } from '../utils/constants';

interface Props {
  title: string;
  value: string;
  subtitle?: string;
  icon: string;
  color?: string;
  status?: 'ok' | 'warning' | 'critical' | 'info';
}

const STATUS_COLORS = {
  ok: COLORS.success,
  warning: COLORS.warning,
  critical: COLORS.alert,
  info: COLORS.primary,
};

export function StatusCard({ title, value, subtitle, icon, color, status = 'info' }: Props) {
  const accentColor = color ?? STATUS_COLORS[status];

  return (
    <View style={[styles.card, { borderLeftColor: accentColor }]}>
      <View style={[styles.iconContainer, { backgroundColor: accentColor + '22' }]}>
        <Text style={[styles.icon, { color: accentColor }]}>{icon}</Text>
      </View>
      <View style={styles.content}>
        <Text style={styles.title}>{title}</Text>
        <Text style={[styles.value, { color: accentColor }]}>{value}</Text>
        {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.card,
    borderRadius: 14,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    borderLeftWidth: 4,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  icon: { fontSize: 22 },
  content: { flex: 1 },
  title: { color: COLORS.textSecondary, fontSize: 12, fontWeight: '500', marginBottom: 3 },
  value: { fontSize: 20, fontWeight: '700', marginBottom: 2 },
  subtitle: { color: COLORS.textMuted, fontSize: 12 },
});
