import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, StyleSheet,
  SafeAreaView, ScrollView, KeyboardAvoidingView, Platform, Alert,
} from 'react-native';
import { router } from 'expo-router';
import { useApp } from '../context/AppContext';
import { DashboardHeader } from '../components/DashboardHeader';
import { BigActionButton } from '../components/BigActionButton';
import { COLORS } from '../utils/constants';

export default function LoginScreen() {
  const { login } = useApp();
  const [email, setEmail] = useState('parent@demo.com');
  const [password, setPassword] = useState('demo1234');
  const [loading, setLoading] = useState(false);

  async function handleLogin() {
    if (!email.trim() || !password.trim()) {
      Alert.alert('Error', 'Please fill in all fields.');
      return;
    }
    setLoading(true);
    const success = await login(email.trim().toLowerCase(), password);
    setLoading(false);
    if (success) {
      router.replace('/parentDashboard');
    } else {
      Alert.alert('Login Failed', 'Invalid email or password.\n\nTry: parent@demo.com / demo1234');
    }
  }

  return (
    <SafeAreaView style={styles.safe}>
      <DashboardHeader title="Login" onBack={() => router.back()} />
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
          <View style={styles.hero}>
            <Text style={styles.heroEmoji}>🔐</Text>
            <Text style={styles.heroTitle}>Welcome Back</Text>
            <Text style={styles.heroSub}>Sign in to your Guardian AI account</Text>
          </View>

          <View style={styles.form}>
            <Text style={styles.label}>Email Address</Text>
            <TextInput
              style={styles.input}
              value={email}
              onChangeText={setEmail}
              placeholder="you@example.com"
              placeholderTextColor={COLORS.textMuted}
              keyboardType="email-address"
              autoCapitalize="none"
              autoComplete="email"
            />

            <Text style={styles.label}>Password</Text>
            <TextInput
              style={styles.input}
              value={password}
              onChangeText={setPassword}
              placeholder="Enter your password"
              placeholderTextColor={COLORS.textMuted}
              secureTextEntry
              autoComplete="password"
            />

            <BigActionButton
              label="Sign In"
              icon="→"
              onPress={handleLogin}
              loading={loading}
              color={COLORS.primary}
            />

            <TouchableOpacity style={styles.switchLink} onPress={() => router.push('/register')}>
              <Text style={styles.switchText}>
                Don't have an account? <Text style={styles.switchHighlight}>Register</Text>
              </Text>
            </TouchableOpacity>
          </View>

          <View style={styles.demoBox}>
            <Text style={styles.demoTitle}>Demo Credentials</Text>
            <Text style={styles.demoLine}>Email: parent@demo.com</Text>
            <Text style={styles.demoLine}>Password: demo1234</Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.background },
  scroll: { flexGrow: 1, padding: 24 },
  hero: { alignItems: 'center', marginBottom: 36, marginTop: 12 },
  heroEmoji: { fontSize: 56, marginBottom: 12 },
  heroTitle: { color: COLORS.text, fontSize: 26, fontWeight: '800' },
  heroSub: { color: COLORS.textSecondary, fontSize: 14, marginTop: 6 },
  form: { marginBottom: 24 },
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
  switchLink: { alignItems: 'center', marginTop: 16 },
  switchText: { color: COLORS.textSecondary, fontSize: 14 },
  switchHighlight: { color: COLORS.primary, fontWeight: '600' },
  demoBox: {
    backgroundColor: COLORS.card,
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORS.primary + '44',
  },
  demoTitle: { color: COLORS.primary, fontWeight: '700', marginBottom: 8 },
  demoLine: { color: COLORS.textSecondary, fontSize: 13, marginBottom: 3 },
});
