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

export default function RegisterScreen() {
  const { register } = useApp();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [role, setRole] = useState<'parent' | 'child'>('parent');
  const [loading, setLoading] = useState(false);

  async function handleRegister() {
    if (!name.trim() || !email.trim() || !password.trim() || !confirm.trim()) {
      Alert.alert('Error', 'Please fill in all fields.');
      return;
    }
    if (password !== confirm) {
      Alert.alert('Error', 'Passwords do not match.');
      return;
    }
    if (password.length < 6) {
      Alert.alert('Error', 'Password must be at least 6 characters.');
      return;
    }
    setLoading(true);
    const success = await register(email.trim().toLowerCase(), password, name.trim(), role);
    setLoading(false);
    if (success) {
      router.replace(role === 'parent' ? '/parentDashboard' : '/childDevice');
    } else {
      Alert.alert('Error', 'Registration failed. Please try again.');
    }
  }

  return (
    <SafeAreaView style={styles.safe}>
      <DashboardHeader title="Create Account" onBack={() => router.back()} />
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
          <View style={styles.hero}>
            <Text style={styles.heroEmoji}>👨‍👩‍👧‍👦</Text>
            <Text style={styles.heroTitle}>Join Guardian AI</Text>
            <Text style={styles.heroSub}>Create your family safety account</Text>
          </View>

          <Text style={styles.label}>Full Name</Text>
          <TextInput style={styles.input} value={name} onChangeText={setName} placeholder="Your name" placeholderTextColor={COLORS.textMuted} autoCapitalize="words" />

          <Text style={styles.label}>Email Address</Text>
          <TextInput style={styles.input} value={email} onChangeText={setEmail} placeholder="you@example.com" placeholderTextColor={COLORS.textMuted} keyboardType="email-address" autoCapitalize="none" />

          <Text style={styles.label}>Password</Text>
          <TextInput style={styles.input} value={password} onChangeText={setPassword} placeholder="Min. 6 characters" placeholderTextColor={COLORS.textMuted} secureTextEntry />

          <Text style={styles.label}>Confirm Password</Text>
          <TextInput style={styles.input} value={confirm} onChangeText={setConfirm} placeholder="Repeat password" placeholderTextColor={COLORS.textMuted} secureTextEntry />

          <Text style={styles.label}>Account Type</Text>
          <View style={styles.roleRow}>
            {(['parent', 'child'] as const).map((r) => (
              <TouchableOpacity
                key={r}
                style={[styles.roleBtn, role === r && styles.roleBtnActive]}
                onPress={() => setRole(r)}
              >
                <Text style={styles.roleEmoji}>{r === 'parent' ? '👨‍👩‍👧' : '👦'}</Text>
                <Text style={[styles.roleLabel, role === r && styles.roleLabelActive]}>
                  {r.charAt(0).toUpperCase() + r.slice(1)}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <View style={{ marginTop: 24 }}>
            <BigActionButton label="Create Account" icon="✓" onPress={handleRegister} loading={loading} color={COLORS.success} />
          </View>

          <TouchableOpacity style={styles.switchLink} onPress={() => router.push('/login')}>
            <Text style={styles.switchText}>
              Already have an account? <Text style={styles.switchHighlight}>Sign In</Text>
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.background },
  scroll: { flexGrow: 1, padding: 24 },
  hero: { alignItems: 'center', marginBottom: 28, marginTop: 8 },
  heroEmoji: { fontSize: 52, marginBottom: 10 },
  heroTitle: { color: COLORS.text, fontSize: 24, fontWeight: '800' },
  heroSub: { color: COLORS.textSecondary, fontSize: 14, marginTop: 4 },
  label: { color: COLORS.textSecondary, fontSize: 13, fontWeight: '600', marginBottom: 8, marginTop: 14 },
  input: {
    backgroundColor: COLORS.card,
    borderRadius: 12,
    padding: 16,
    color: COLORS.text,
    fontSize: 15,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
  },
  roleRow: { flexDirection: 'row', gap: 12 },
  roleBtn: {
    flex: 1,
    backgroundColor: COLORS.card,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: COLORS.cardBorder,
  },
  roleBtnActive: { borderColor: COLORS.primary, backgroundColor: COLORS.primary + '11' },
  roleEmoji: { fontSize: 28, marginBottom: 6 },
  roleLabel: { color: COLORS.textSecondary, fontWeight: '600' },
  roleLabelActive: { color: COLORS.primary },
  switchLink: { alignItems: 'center', marginTop: 20 },
  switchText: { color: COLORS.textSecondary, fontSize: 14 },
  switchHighlight: { color: COLORS.primary, fontWeight: '600' },
});
