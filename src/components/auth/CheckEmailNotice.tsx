import { Link } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { authTheme } from '@/constants/authTheme';

export function CheckEmailNotice({ email }: { email: string }) {
  return (
    <View style={styles.wrap}>
      <Text style={styles.title}>Check your email</Text>
      <Text style={styles.message}>
        We sent a confirmation link to{'\n'}
        <Text style={styles.bold}>{email}</Text>.{'\n'}
        Open it to activate your account, then sign in.
      </Text>
      {/* <Link href="/sign-in" style={styles.link}>Go to Sign In</Link> */}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, padding: 24, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 28, fontWeight: '700', marginBottom: 16 },
  message: { textAlign: 'center', fontSize: 16, lineHeight: 24, marginBottom: 24 },
  bold: { fontWeight: '700' },
  link: { color: authTheme.primary, fontWeight: '600' },
});