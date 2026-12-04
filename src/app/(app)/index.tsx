import { Href, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { ErrorBanner } from '@/components/auth/ErrorBanner';
import { PrimaryButton } from '@/components/auth/PrimaryButton';
import { getAuthErrorMessage } from '@/lib/auth-errors';
import { supabase } from '@/lib/supabase';


export default function HomeScreen() {
  const router = useRouter();
  const [email, setEmail] = useState<string | null>(null);
  const [loadingUser, setLoadingUser] = useState(true);
  const [signingOut, setSigningOut] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    supabase.auth
      .getSession()
      .then(({ data }) => {
        if (active) setEmail(data.session?.user.email ?? null);
      })
      .catch(() => { })
      .finally(() => {
        if (active) setLoadingUser(false);
      });
    // keeps the email correct if the session changes while this screen is open
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      if (active) setEmail(session?.user.email ?? null);
    });

    return () => {
      active = false;
      listener.subscription.unsubscribe();
    };
  }, []);

  const handleSignOut = async () => {
    setError(null);
    setSigningOut(true);
    try {
      const { error: signOutError } = await supabase.auth.signOut();
      if (signOutError) {
        setError(getAuthErrorMessage(signOutError));
        return; // stay signed in, show the error, let the user retry
      }
      router.replace('/(auth)/sign-in' as Href);
    } catch (err) {
      setError(getAuthErrorMessage(err));
    } finally {
      setSigningOut(false);
    }
  };

  if (loadingUser) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Profile</Text>

      <Text style={styles.label}>Signed in as</Text>
      <Text style={styles.email}>{email ?? 'Unknown user'}</Text>

      <View style={styles.spacer} />
      <ErrorBanner message={error} />
      <PrimaryButton title="Sign Out" onPress={handleSignOut} loading={signingOut} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, paddingTop: 80 },
  centered: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 28, fontWeight: '700', marginBottom: 24 },
  label: { fontSize: 14, color: '#777' },
  email: { fontSize: 18, fontWeight: '600', marginTop: 4 },
  spacer: { height: 32 },
});
