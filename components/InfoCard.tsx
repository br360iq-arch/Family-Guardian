import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS } from '../utils/constants';

interface InfoRow {
  label: string;
  value: string;
  valueColor?: string;
}

interface Props {
  title: string;
  icon?: string;
  rows: InfoRow[];
  accentColor?: string;
}

export function InfoCard({ title, icon, rows, accentColor = COLORS.primary }: Props) {
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        {icon && <Text style={[styles.icon, { color: accentColor }]}>{icon}</Text>}
        <Text style={styles.title}>{title}</Text>
      </View>
      {rows.map((row, i) => (
        <View key={i} style={[styles.row, i < rows.length - 1 && styles.rowBorder]}>
          <Text style={styles.label}>{row.label}</Text>
          <Text style={[styles.value, row.valueColor ? { color: row.valueColor } : {}]}>
            {row.value}
          </Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.card,
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
  },
  icon: { fontSize: 18, marginRight: 8 },
  title: { color: COLORS.text, fontSize: 15, fontWeight: '700' },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
  },
  rowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: COLORS.cardBorder,
  },
  label: { color: COLORS.textSecondary, fontSize: 13 },
  value: { color: COLORS.text, fontSize: 13, fontWeight: '600' },
});
