import React, { useState } from 'react';
import {
  View, Text, TextInput, StyleSheet, SafeAreaView,
  ScrollView, Alert, ActivityIndicator,
} from 'react-native';
import { router } from 'expo-router';
import { useApp } from '../context/AppContext';
import { DashboardHeader } from '../components/DashboardHeader';
import { BigActionButton } from '../components/BigActionButton';
import { COLORS, MOCK_PAIRING_CODE } from '../utils/constants';
import { deviceService } from '../services/deviceService';

type Mode = 'choose' | 'generate' | 'enter';

export default function PairingScreen() {
  const { pairDevice } = useApp();
  const [mode, setMode] = useState<Mode>('choose');
  const [pairingCode, setPairingCode] = useState('');
  const [childName, setChildName] = useState('');
  const [generatedCode] = useState(deviceService.generatePairingCode());
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  async function handleConnect() {
    if (!pairingCode.trim()) {
      Alert.alert('Error', 'Please enter the pairing code.');
      return;
    }
    if (!childName.trim()) {
      Alert.alert('Error', "Please enter your child's name.");
      return;
    }
    setLoading(true);
    const ok = await pairDevice(pairingCode.trim(), childName.trim());
    setLoading(false);
    if (ok) {
      setSuccess(true);
      setTimeout(() => router.replace('/parentDashboard'), 1800);
    } else {
      Alert.alert('Pairing Failed', `Invalid code. For demo use: ${MOCK_PAIRING_CODE}`);
    }
  }

  if (success) {
    return (
      <SafeAreaView style={styles.safe}>
        <View style={styles.successScreen}>
          <Text style={styles.successEmoji}>🎉</Text>
          <Text style={styles.successTitle}>Device Paired!</Text>
          <Text style={styles.successSub}>Redirecting to dashboard...</Text>
          <ActivityIndicator color={COLORS.primary} style={{ marginTop: 24 }} />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe}>
      <DashboardHeader title="Device Pairing" onBack={() => (mode === 'choose' ? router.back() : setMode('choose'))} />
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>

        {mode === 'choose' && (
          <>
            <View style={styles.hero}>
              <Text style={styles.heroEmoji}>🔗</Text>
              <Text style={styles.heroTitle}>Connect Devices</Text>
              <Text style={styles.heroSub}>Securely link parent and child devices together.</Text>
            </View>
            <BigActionButton
              label="I'm a Parent — Generate Code"
              icon="👨‍👩‍👧"
              subtitle="Get a code to share with child's device"
              onPress={() => setMode('generate')}
              color={COLORS.primary}
            />
            <BigActionButton
              label="I'm a Child — Enter Code"
              icon="📱"
              subtitle="Enter the code from your parent's device"
              onPress={() => setMode('enter')}
              color={COLORS.purple}
              variant="outline"
            />
          </>
        )}

        {mode === 'generate' && (
          <>
            <View style={styles.hero}>
              <Text style={styles.heroEmoji}>📋</Text>
              <Text style={styles.heroTitle}>Your Pairing Code</Text>
              <Text style={styles.heroSub}>Share this code with your child's device.</Text>
            </View>
            <View style={styles.codeBox}>
              <Text style={styles.codeLabel}>PAIRING CODE</Text>
              <Text style={styles.code}>{generatedCode.split('').join(' ')}</Text>
              <Text style={styles.codeExpiry}>This code expires in 10 minutes</Text>
            </View>
            <View style={styles.stepBox}>
              {[
                '1. Open Guardian AI on your child\'s device',
                '2. Select "Child Device Mode"',
                '3. Tap "Enter Pairing Code"',
                `4. Enter code: ${generatedCode}`,
              ].map((step) => (
                <Text key={step} style={styles.step}>{step}</Text>
              ))}
            </View>
            <BigActionButton
              label="I Already Have a Code"
              icon="⌨️"
              onPress={() => setMode('enter')}
              color={COLORS.primary}
            />
          </>
        )}

        {mode === 'enter' && (
          <>
            <View style={styles.hero}>
              <Text style={styles.heroEmoji}>⌨️</Text>
              <Text style={styles.heroTitle}>Enter Pairing Code</Text>
              <Text style={styles.heroSub}>Enter the 6-digit code from your parent's device.</Text>
            </View>
            <Text style={styles.label}>Child's Name</Text>
            <TextInput
              style={styles.input}
              value={childName}
              onChangeText={setChildName}
              placeholder="e.g. Emma"
              placeholderTextColor={COLORS.textMuted}
              autoCapitalize="words"
            />
            <Text style={styles.label}>Pairing Code</Text>
            <TextInput
              style={[styles.input, styles.codeInput]}
              value={pairingCode}
              onChangeText={setPairingCode}
              placeholder={`Try: ${MOCK_PAIRING_CODE}`}
              placeholderTextColor={COLORS.textMuted}
              keyboardType="number-pad"
              maxLength={6}
            />
            <View style={{ marginTop: 8 }}>
              <BigActionButton
                label="Connect Device"
                icon="🔗"
                onPress={handleConnect}
                loading={loading}
                color={COLORS.success}
              />
            </View>
            <View style={styles.demoHint}>
              <Text style={styles.demoText}>Demo pairing code: {MOCK_PAIRING_CODE}</Text>
            </View>
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.background },
  scroll: { padding: 24, paddingBottom: 40 },
  hero: { alignItems: 'center', marginBottom: 32 },
  heroEmoji: { fontSize: 60, marginBottom: 12 },
  heroTitle: { color: COLORS.text, fontSize: 26, fontWeight: '800' },
  heroSub: { color: COLORS.textSecondary, fontSize: 14, marginTop: 6, textAlign: 'center' },
  codeBox: {
    backgroundColor: COLORS.card,
    borderRadius: 16,
    padding: 28,
    alignItems: 'center',
    marginBottom: 20,
    borderWidth: 2,
    borderColor: COLORS.primary + '44',
  },
  codeLabel: { color: COLORS.textMuted, fontSize: 11, letterSpacing: 2, marginBottom: 12, fontWeight: '700' },
  code: { color: COLORS.primary, fontSize: 38, fontWeight: '900', letterSpacing: 12 },
  codeExpiry: { color: COLORS.textMuted, fontSize: 12, marginTop: 10 },
  stepBox: {
    backgroundColor: COLORS.card,
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
  },
  step: { color: COLORS.textSecondary, fontSize: 13, marginBottom: 8, lineHeight: 20 },
  label: { color: COLORS.textSecondary, fontSize: 13, fontWeight: '600', marginBottom: 8, marginTop: 16 },
  input: {
    backgroundColor: COLORS.card,
    borderRadius: 12,
    padding: 16,
    color: COLORS.text,
    fontSize: 15,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
  },
  codeInput: { fontSize: 28, fontWeight: '700', textAlign: 'center', letterSpacing: 8 },
  demoHint: {
    backgroundColor: COLORS.card,
    borderRadius: 10,
    padding: 12,
    borderWidth: 1,
    borderColor: COLORS.primary + '44',
    marginTop: 12,
  },
  demoText: { color: COLORS.primary, fontSize: 12, textAlign: 'center' },
  successScreen: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: COLORS.background },
  successEmoji: { fontSize: 72, marginBottom: 20 },
  successTitle: { color: COLORS.text, fontSize: 28, fontWeight: '800' },
  successSub: { color: COLORS.textSecondary, fontSize: 15, marginTop: 8 },
});
