import { zodResolver } from '@hookform/resolvers/zod';
import { Link, useRouter } from 'expo-router';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import { CheckEmailNotice } from '@/components/auth/CheckEmailNotice';
import { ErrorBanner } from '@/components/auth/ErrorBanner';
import { FormInput } from '@/components/auth/FormInput';
import { PasswordChecklist } from '@/components/auth/PasswordChecklist';
import { PrimaryButton } from '@/components/auth/PrimaryButton';
import { authTheme } from '@/constants/authTheme';
import { AuthErrorResult, EMAIL_TAKEN, mapAuthError } from '@/lib/auth-errors';
import { supabase } from '@/lib/supabase';
import { SignUpFormData, signUpSchema } from '@/lib/validation/auth';

export default function SignUpScreen() {
  const router = useRouter();
  const [formError, setFormError] = useState<string | null>(null);
  const [checkEmail, setCheckEmail] = useState<string | null>(null);

  const { control, handleSubmit, setError, watch, formState: { isSubmitting } } =
    useForm<SignUpFormData>({
      resolver: zodResolver(signUpSchema),
      defaultValues: { email: '', password: '', confirmPassword: '' },
      mode: 'onTouched',
    });

  const showError = ({ field, message }: AuthErrorResult) => {
    if (field) setError(field, { message });
    else setFormError(message);
  };

  const onSubmit = async (values: SignUpFormData) => {
    setFormError(null);
    const email = values.email.trim().toLowerCase();

    try {
      const { data, error } = await supabase.auth.signUp({ email, password: values.password });

      if (error) return showError(mapAuthError(error));

      // Confirmation ON + existing email: no error, but user has no identities
      if (data.user?.identities?.length === 0) {
        return showError({ field: 'email', message: EMAIL_TAKEN });
      }

      if (data.session) return router.replace('./(tabs)/index'); // confirmation OFF: logged in
      setCheckEmail(email); // confirmation ON: tell them to check their email
    } catch (err) {
      showError(mapAuthError(err)); // offline / timeout, no crash
    }
  };

  if (checkEmail) return <CheckEmailNotice email={checkEmail} />;

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <Text style={styles.title}>Create account</Text>
        <ErrorBanner message={formError} />

        <FormInput
          control={control}
          name="email"
          label="Email"
          placeholder="you@example.com"
          autoCapitalize="none"
          autoCorrect={false}
          keyboardType="email-address"
          textContentType="emailAddress"
          editable={!isSubmitting}
        />

        <FormInput
          control={control}
          name="password"
          label="Password"
          placeholder="Password"
          secureTextEntry
          autoCapitalize="none"
          textContentType="newPassword"
          editable={!isSubmitting}
        />
        <PasswordChecklist password={watch('password')} />

        <FormInput
          control={control}
          name="confirmPassword"
          label="Confirm password"
          placeholder="Confirm password"
          secureTextEntry
          autoCapitalize="none"
          textContentType="newPassword"
          editable={!isSubmitting}
          onSubmitEditing={() => handleSubmit(onSubmit)}
        />

        <PrimaryButton title="Sign Up" onPress={handleSubmit(onSubmit)} loading={isSubmitting} />

        <View style={styles.footer}>
          <Text>Already have an account? </Text>
          {/* <Link href="/sign-in" style={styles.link}>Sign In</Link> */}
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 24, paddingTop: 80 },
  title: { fontSize: 28, fontWeight: '700', marginBottom: 24 },
  footer: { flexDirection: 'row', justifyContent: 'center', marginTop: 20 },
  link: { color: authTheme.primary, fontWeight: '600' },
});