import { StyleSheet, Text, View } from 'react-native';
import { authTheme } from '@/constants/authTheme';
import { passwordRules } from '@/lib/validation/auth';

export function PasswordChecklist({ password }: { password: string }) {
  return (
    <View style={styles.wrap}>
      {passwordRules.map((rule) => {
        const ok = rule.test(password);
        return (
          <Text key={rule.key} style={[styles.rule, ok && styles.ok]}>
            {ok ? '✓' : '•'} {rule.label}
          </Text>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { marginTop: 8 },
  rule: { color: authTheme.muted, fontSize: 13, marginTop: 2 },
  ok: { color: authTheme.success },
});