import { ActivityIndicator, Pressable, StyleSheet, Text } from 'react-native';
import { authTheme } from '@/constants/authTheme';

type Props = { title: string; onPress: () => void; loading?: boolean };

export function PrimaryButton({ title, onPress, loading = false }: Props) {
  return (
    <Pressable
      style={[styles.button, loading && styles.disabled]}
      onPress={onPress}
      disabled={loading}
    >
      {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.text}>{title}</Text>}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: authTheme.primary,
    borderRadius: authTheme.radius,
    padding: 14,
    alignItems: 'center',
    marginTop: 24,
  },
  disabled: { opacity: 0.7 },
  text: { color: '#fff', fontSize: 16, fontWeight: '600' },
});