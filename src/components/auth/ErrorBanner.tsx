import { StyleSheet, Text, View } from 'react-native';
import { authTheme } from '@/constants/authTheme';

export function ErrorBanner({ message }: { message: string | null }) {
  if (!message) return null;
  return (
    <View style={styles.banner}>
      <Text style={styles.text}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  banner: {
    backgroundColor: authTheme.errorBg,
    borderRadius: authTheme.radius,
    padding: 12,
    marginBottom: 8,
  },
  text: { color: authTheme.errorText },
});