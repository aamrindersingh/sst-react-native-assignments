import { Stack, useRouter } from 'expo-router';
import { useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import { validateForm, type FormErrors, type Mode } from '@/auth/validate';
import { supabase } from '../../utils/supabase';

export default function SignupScreen() {
  const router = useRouter();
  const [mode, setMode] = useState<Mode>('signup');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [notice, setNotice] = useState('');
  const [authError, setAuthError] = useState('');
  const [pending, setPending] = useState(false);

  const switchMode = (next: Mode) => {
    setMode(next);
    setPassword('');
    setConfirmPassword('');
    setErrors({});
    setNotice('');
    setAuthError('');
  };

  const submit = async () => {
    if (pending) return;
    const found = validateForm(mode, { fullName, email, password, confirmPassword });
    setErrors(found);
    setNotice('');
    setAuthError('');
    if (Object.keys(found).length > 0) return;
    if (!supabase) {
      setAuthError('Supabase is not configured. Copy .env.example to .env and fill in your project values.');
      return;
    }

    setPending(true);
    try {
      const result =
        mode === 'signup'
          ? await supabase.auth.signUp({
              email: email.trim(),
              password,
              options: { data: { full_name: fullName.trim() } },
            })
          : await supabase.auth.signInWithPassword({ email: email.trim(), password });

      if (result.error) {
        setAuthError(result.error.message);
        return;
      }
      if (!result.data.session) {
        setNotice('Account created, but no session was started. Confirm your email, then sign in.');
        setPassword('');
        setConfirmPassword('');
        return;
      }
      setPassword('');
      setConfirmPassword('');
      router.replace('/profile');
    } catch {
      setAuthError('Could not reach the server. Check your connection and try again.');
    } finally {
      setPending(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <Stack.Screen options={{ title: mode === 'signup' ? 'Create account' : 'Sign in' }} />
      <ScrollView
        style={styles.flex}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.switch}>
          <Pressable
            style={[styles.tab, mode === 'signup' && styles.tabActive]}
            onPress={() => switchMode('signup')}
            accessibilityRole="button"
          >
            <Text style={[styles.tabText, mode === 'signup' && styles.tabTextActive]}>Sign up</Text>
          </Pressable>
          <Pressable
            style={[styles.tab, mode === 'signin' && styles.tabActive]}
            onPress={() => switchMode('signin')}
            accessibilityRole="button"
          >
            <Text style={[styles.tabText, mode === 'signin' && styles.tabTextActive]}>Sign in</Text>
          </Pressable>
        </View>

        {mode === 'signup' && (
          <Field
            label="Full name"
            value={fullName}
            onChangeText={setFullName}
            error={errors.fullName}
            autoCapitalize="words"
            autoComplete="name"
          />
        )}
        <Field
          label="Email"
          value={email}
          onChangeText={setEmail}
          error={errors.email}
          keyboardType="email-address"
          autoCapitalize="none"
          autoComplete="email"
          autoCorrect={false}
        />
        <Field
          label="Password"
          value={password}
          onChangeText={setPassword}
          error={errors.password}
          secureTextEntry
          autoCapitalize="none"
          autoCorrect={false}
        />
        {mode === 'signup' && (
          <Field
            label="Confirm password"
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            error={errors.confirmPassword}
            secureTextEntry
            autoCapitalize="none"
            autoCorrect={false}
          />
        )}

        {notice.length > 0 && <Text style={styles.notice}>{notice}</Text>}
        {authError.length > 0 && (
          <Text style={styles.authError} accessibilityRole="alert">
            {authError}
          </Text>
        )}

        <Pressable
          style={[styles.submit, pending && styles.submitPending]}
          onPress={submit}
          disabled={pending}
          accessibilityRole="button"
          accessibilityState={{ disabled: pending }}
        >
          {pending ? (
            <ActivityIndicator color="#ffffff" />
          ) : (
            <Text style={styles.submitText}>{mode === 'signup' ? 'Create account' : 'Sign in'}</Text>
          )}
        </Pressable>
        <Pressable onPress={() => router.back()} accessibilityRole="button">
          <Text style={styles.back}>Back</Text>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

type FieldProps = React.ComponentProps<typeof TextInput> & { label: string; error?: string };

function Field({ label, error, ...input }: FieldProps) {
  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        style={[styles.input, error ? styles.inputError : null]}
        accessibilityLabel={label}
        placeholderTextColor="#9ca3af"
        {...input}
      />
      {error ? (
        <Text style={styles.error} accessibilityRole="alert">
          {error}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: '#f4f7f2' },
  content: { padding: 20, paddingBottom: 60 },
  switch: { flexDirection: 'row', backgroundColor: '#e5efe6', borderRadius: 10, padding: 4, marginBottom: 20 },
  tab: { flex: 1, alignItems: 'center', paddingVertical: 9, borderRadius: 8 },
  tabActive: { backgroundColor: '#14532d' },
  tabText: { fontWeight: '700', color: '#14532d' },
  tabTextActive: { color: '#ffffff' },
  field: { marginBottom: 14 },
  label: { fontSize: 13, fontWeight: '600', color: '#374151', marginBottom: 6 },
  input: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 11,
    fontSize: 15,
    color: '#111827',
  },
  inputError: { borderColor: '#b91c1c' },
  error: { color: '#b91c1c', fontSize: 12, marginTop: 4 },
  notice: { color: '#14532d', backgroundColor: '#dcfce7', padding: 10, borderRadius: 8, marginBottom: 12 },
  authError: { color: '#b91c1c', backgroundColor: '#fee2e2', padding: 10, borderRadius: 8, marginBottom: 12 },
  submitPending: { opacity: 0.7 },
  submit: { backgroundColor: '#14532d', borderRadius: 10, paddingVertical: 13, alignItems: 'center', marginTop: 6 },
  submitText: { color: '#ffffff', fontWeight: '800', fontSize: 16 },
  back: { textAlign: 'center', color: '#14532d', fontWeight: '600', paddingVertical: 16 },
});
