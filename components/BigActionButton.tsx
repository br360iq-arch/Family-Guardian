import React from 'react';
import { TouchableOpacity, Text, View, StyleSheet, ActivityIndicator } from 'react-native';
import { COLORS } from '../utils/constants';

interface Props {
  label: string;
  icon?: string;
  onPress: () => void;
  color?: string;
  variant?: 'solid' | 'outline' | 'ghost';
  loading?: boolean;
  disabled?: boolean;
  subtitle?: string;
}

export function BigActionButton({
  label,
  icon,
  onPress,
  color = COLORS.primary,
  variant = 'solid',
  loading = false,
  disabled = false,
  subtitle,
}: Props) {
  const bgColor = variant === 'solid' ? color : 'transparent';
  const borderColor = variant === 'outline' ? color : 'transparent';
  const textColor = variant === 'solid' ? '#fff' : color;

  return (
    <TouchableOpacity
      style={[
        styles.button,
        { backgroundColor: bgColor, borderColor, opacity: disabled ? 0.5 : 1 },
        variant === 'outline' && styles.outline,
      ]}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.8}
    >
      {loading ? (
        <ActivityIndicator color={textColor} />
      ) : (
        <View style={styles.inner}>
          {icon && <Text style={[styles.icon, { color: textColor }]}>{icon}</Text>}
          <View>
            <Text style={[styles.label, { color: textColor }]}>{label}</Text>
            {subtitle && <Text style={[styles.subtitle, { color: textColor + 'aa' }]}>{subtitle}</Text>}
          </View>
        </View>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    borderRadius: 14,
    paddingVertical: 18,
    paddingHorizontal: 24,
    marginBottom: 12,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 60,
  },
  outline: { borderWidth: 2 },
  inner: { flexDirection: 'row', alignItems: 'center' },
  icon: { fontSize: 22, marginRight: 10 },
  label: { fontSize: 17, fontWeight: '700' },
  subtitle: { fontSize: 12, marginTop: 2 },
});
