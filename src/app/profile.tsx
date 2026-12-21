import { Stack, useFocusEffect, useRouter } from 'expo-router';
import { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';

import { initialsOf } from '@/auth/initials';
import { supabase } from '../../utils/supabase';

type Account = {
  name: string;
  email: string;
  createdAt: string | null;
};

type State =
  | { kind: 'loading' }
  | { kind: 'noclient' }
  | { kind: 'expired' }
  | { kind: 'network' }
  | { kind: 'ready'; account: Account };

export default function ProfileScreen() {
  const router = useRouter();
  const [state, setState] = useState<State>({ kind: 'loading' });
  const [attempt, setAttempt] = useState(0);
  const [signingOut, setSigningOut] = useState(false);
  const [logoutError, setLogoutError] = useState('');

  useFocusEffect(
    useCallback(() => {
      setAttempt((value) => value + 1);
    }, []),
  );

  useEffect(() => {
    let active = true;
    setState({ kind: 'loading' });

    async function load() {
      if (!supabase) {
        if (active) setState({ kind: 'noclient' });
        return;
      }
      const { data: sessionData, error: sessionError } = await supabase.auth.getSession();
      if (!active) return;
      if (sessionError) {
        setState({ kind: 'expired' });
        return;
      }
      if (!sessionData.session) {
        router.replace('/signup');
        return;
      }
      const { data, error } = await supabase.auth.getUser();
      if (!active) return;
      if (error || !data.user) {
        const network = error?.name === 'AuthRetryableFetchError';
        setState({ kind: network ? 'network' : 'expired' });
        return;
      }
      const meta = data.user.user_metadata as { full_name?: string } | null;
      setState({
        kind: 'ready',
        account: {
          name: meta?.full_name ?? '',
          email: data.user.email ?? '',
          createdAt: data.user.created_at ?? null,
        },
      });
    }

    load().catch(() => {
      if (active) setState({ kind: 'network' });
    });
    return () => {
      active = false;
    };
  }, [attempt, router]);

  const retry = useCallback(() => setAttempt((value) => value + 1), []);

  const logout = async () => {
    if (!supabase || signingOut) return;
    setSigningOut(true);
    setLogoutError('');
    const { error } = await supabase.auth.signOut({ scope: 'local' });
    setSigningOut(false);
    if (error) {
      setLogoutError(error.message);
      return;
    }
    router.replace('/signup');
  };

  if (state.kind === 'loading') {
    return (
      <View style={styles.center}>
        <Stack.Screen options={{ title: 'Profile' }} />
        <ActivityIndicator color="#14532d" />
        <Text style={styles.body}>Checking your session...</Text>
      </View>
    );
  }

  if (state.kind === 'noclient') {
    return (
      <Message
        title="Not configured"
        body="Supabase is not configured. Copy .env.example to .env and fill in your project values."
      />
    );
  }

  if (state.kind === 'network') {
    return (
      <Message
        title="Could not reach the server"
        body="Check your connection and try again."
        action="Retry"
        onAction={retry}
      />
    );
  }

  if (state.kind === 'expired') {
    return (
      <Message
        title="Session expired"
        body="Please sign in again."
        action="Sign in"
        onAction={() => router.replace('/signup')}
      />
    );
  }

  const { name, email, createdAt } = state.account;
  const joined = createdAt ? new Date(createdAt).toLocaleDateString() : 'Unknown';

  return (
    <View style={styles.screen}>
      <Stack.Screen options={{ title: 'Profile' }} />
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>{initialsOf(name, email)}</Text>
      </View>
      <Text style={styles.name}>{name || 'CampusStore shopper'}</Text>
      <Text style={styles.email}>{email}</Text>
      <Text style={styles.joined}>Member since {joined}</Text>
      <Pressable style={styles.button} onPress={() => router.replace('/')} accessibilityRole="button">
        <Text style={styles.buttonText}>Back to shop</Text>
      </Pressable>
      <Pressable
        style={[styles.logout, signingOut && styles.disabled]}
        onPress={logout}
        disabled={signingOut}
        accessibilityRole="button"
        accessibilityState={{ disabled: signingOut }}
      >
        <Text style={styles.logoutText}>{signingOut ? 'Signing out...' : 'Log out'}</Text>
      </Pressable>
      {logoutError.length > 0 && <Text style={styles.logoutError}>{logoutError}</Text>}
    </View>
  );
}

type MessageProps = { title: string; body: string; action?: string; onAction?: () => void };

function Message({ title, body, action, onAction }: MessageProps) {
  return (
    <View style={styles.center}>
      <Stack.Screen options={{ title: 'Profile' }} />
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.body}>{body}</Text>
      {action && onAction ? (
        <Pressable style={styles.button} onPress={onAction} accessibilityRole="button">
          <Text style={styles.buttonText}>{action}</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, alignItems: 'center', backgroundColor: '#f4f7f2', padding: 32 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#f4f7f2', padding: 24 },
  avatar: {
    width: 84,
    height: 84,
    borderRadius: 42,
    backgroundColor: '#14532d',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 24,
  },
  avatarText: { color: '#ffffff', fontSize: 30, fontWeight: '800' },
  name: { fontSize: 22, fontWeight: '800', color: '#14532d', marginTop: 16 },
  email: { fontSize: 15, color: '#374151', marginTop: 4 },
  joined: { fontSize: 13, color: '#6b7280', marginTop: 6 },
  title: { fontSize: 20, fontWeight: '800', color: '#14532d' },
  body: { fontSize: 15, color: '#374151', marginTop: 8, textAlign: 'center', lineHeight: 22 },
  button: { marginTop: 22, backgroundColor: '#14532d', borderRadius: 10, paddingVertical: 11, paddingHorizontal: 22 },
  logout: { marginTop: 12, borderWidth: 1.5, borderColor: '#b91c1c', borderRadius: 10, paddingVertical: 10, paddingHorizontal: 22 },
  logoutText: { color: '#b91c1c', fontWeight: '700' },
  logoutError: { color: '#b91c1c', marginTop: 10, textAlign: 'center' },
  disabled: { opacity: 0.6 },
  buttonText: { color: '#ffffff', fontWeight: '700' },
});
