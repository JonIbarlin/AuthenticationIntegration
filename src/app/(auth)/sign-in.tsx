import { zodResolver } from '@hookform/resolvers/zod';
import { Link } from 'expo-router';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text } from 'react-native';
import { Button } from '@/components/ui/Button';
import { ErrorBanner } from '@/components/ui/ErrorBanner';
import { FormInput } from '@/components/ui/FormInput';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { getAuthErrorMessage } from '@/lib/auth-errors';
import { supabase } from '@/lib/supabase';
import { SignInFormData, signInSchema } from '@/lib/validation/auth';

export default function SignInScreen() {
  const theme = useTheme();
  const [formError, setFormError] = useState<string | null>(null);

  const {
    control,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<SignInFormData>({
    resolver: zodResolver(signInSchema),
    defaultValues: { email: '', password: '' },
  });

  const onSubmit = async (values: SignInFormData) => {
    setFormError(null);

    try {
      const { error } = await supabase.auth.signInWithPassword({
        email: values.email.toLowerCase(),
        password: values.password,
      });

      if (error) {
        setFormError(getAuthErrorMessage(error));
      }
    } catch (err) {
      setFormError(getAuthErrorMessage(err));
    }
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: theme.background }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <Text style={[styles.title, { color: theme.text }]}>Welcome back</Text>
        <Text style={[styles.subtitle, { color: theme.textSecondary }]}>
          Sign in to your account
        </Text>

        <ErrorBanner message={formError} />

        <FormInput
          control={control}
          name="email"
          label="Email"
          placeholder="you@example.com"
          keyboardType="email-address"
          autoCapitalize="none"
          autoComplete="email"
        />

        <FormInput
          control={control}
          name="password"
          label="Password"
          placeholder="Your password"
          secureTextEntry
          autoCapitalize="none"
          autoComplete="password"
        />

        <Button title="Sign In" onPress={handleSubmit(onSubmit)} loading={isSubmitting} />

        <Text style={[styles.footer, { color: theme.textSecondary }]}>
          Don't have an account?{' '}
          <Link href="/sign-up" style={{ color: theme.primary, fontWeight: '600' }}>
            Sign up
          </Link>
        </Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: Spacing.four,
  },
  title: { fontSize: 28, fontWeight: '700', marginBottom: Spacing.one },
  subtitle: { fontSize: 16, marginBottom: Spacing.four },
  footer: { textAlign: 'center', marginTop: Spacing.four, fontSize: 15 },
});