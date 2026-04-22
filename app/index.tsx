import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Image,
} from 'react-native';
import { router } from 'expo-router';
import { BigActionButton } from '../components/BigActionButton';
import { COLORS } from '../utils/constants';
import { logger } from '../utils/logger';

export default function HomeScreen() {
  useEffect(() => {
    logger.log('APP_STARTED', { screen: 'home' });
  }, []);

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Hero Section */}
        <View style={styles.hero}>
          <View style={styles.shieldContainer}>
            <Text style={styles.shieldEmoji}>🛡️</Text>
            <View style={styles.shieldGlow} />
          </View>
          <Text style={styles.appName}>Guardian AI</Text>
          <Text style={styles.tagline}>Family Safety</Text>
          <Text style={styles.description}>
            Real-time monitoring, location tracking, and intelligent alerts — keeping your family safe, together.
          </Text>
        </View>

        {/* Feature Pills */}
        <View style={styles.pills}>
          {['📍 Location', '🔋 Battery', '⏱ Screen Time', '🚨 SOS Alerts'].map((f) => (
            <View key={f} style={styles.pill}>
              <Text style={styles.pillText}>{f}</Text>
            </View>
          ))}
        </View>

        {/* Actions */}
        <View style={styles.actions}>
          <BigActionButton
            label="Parent Dashboard"
            icon="👨‍👩‍👧"
            subtitle="Monitor your child's device"
            onPress={() => router.push('/parentDashboard')}
            color={COLORS.primary}
          />
          <BigActionButton
            label="Child Device Mode"
            icon="📱"
            subtitle="Set up monitoring on this device"
            onPress={() => router.push('/childDevice')}
            color={COLORS.purple}
          />
          <BigActionButton
            label="Login / Register"
            icon="🔐"
            subtitle="Access your account"
            onPress={() => router.push('/login')}
            variant="outline"
            color={COLORS.primary}
          />
        </View>

        {/* Demo hint */}
        <View style={styles.demoHint}>
          <Text style={styles.demoText}>Demo: login with parent@demo.com / demo1234</Text>
        </View>

        {/* Footer */}
        <Text style={styles.footer}>Guardian AI Family Safety v1.0.0</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.background },
  scroll: { flexGrow: 1, paddingHorizontal: 24, paddingTop: 40, paddingBottom: 32 },
  hero: { alignItems: 'center', marginBottom: 32 },
  shieldContainer: { position: 'relative', marginBottom: 20 },
  shieldEmoji: { fontSize: 80 },
  shieldGlow: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    width: 100,
    height: 100,
    marginLeft: -50,
    marginTop: -50,
    backgroundColor: COLORS.primary,
    borderRadius: 50,
    opacity: 0.15,
    zIndex: -1,
  },
  appName: {
    fontSize: 36,
    fontWeight: '800',
    color: COLORS.text,
    letterSpacing: -0.5,
  },
  tagline: {
    fontSize: 18,
    color: COLORS.primary,
    fontWeight: '600',
    marginBottom: 14,
  },
  description: {
    color: COLORS.textSecondary,
    fontSize: 15,
    textAlign: 'center',
    lineHeight: 22,
    maxWidth: 300,
  },
  pills: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 8,
    marginBottom: 36,
  },
  pill: {
    backgroundColor: COLORS.card,
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
  },
  pillText: { color: COLORS.textSecondary, fontSize: 13 },
  actions: { width: '100%', marginBottom: 24 },
  demoHint: {
    backgroundColor: COLORS.card,
    borderRadius: 10,
    padding: 12,
    borderWidth: 1,
    borderColor: COLORS.primary + '44',
    marginBottom: 20,
  },
  demoText: { color: COLORS.primary, fontSize: 12, textAlign: 'center' },
  footer: { color: COLORS.textMuted, fontSize: 12, textAlign: 'center' },
});
