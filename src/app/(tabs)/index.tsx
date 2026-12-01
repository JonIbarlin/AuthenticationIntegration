import { Href, useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text } from 'react-native';

export default function HomeScreen() {
  const router = useRouter();

  return (
    <>
      {/* ...your existing home screen content... */}

      <Pressable style={styles.button} onPress={() => router.push('(auth)/sign-up' as Href)}>
        <Text style={styles.buttonText}>Go to Sign Up</Text>
      </Pressable>
    </>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#1a73e8',
    borderRadius: 8,
    padding: 14,
    alignItems: 'center',
    margin: 24,
  },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
});
