import { Pressable, Text, ActivityIndicator, StyleSheet } from 'react-native';
import { useTheme } from '@/hooks/use-theme';
import { Spacing } from '@/constants/theme';

type ButtonProps = {
    title: string;
    onPress: () => void;
    loading?: boolean;
};

export function Button({title, onPress, loading = false}: ButtonProps) {
    const theme = useTheme();

    return (
        <Pressable
            onPress={onPress}
            disabled={loading}
            style={[styles.button, {backgroundColor: theme.primary, opacity: loading ? 0.6 : 1}]}
        >
            {loading ? (
                <ActivityIndicator color="#ffffff"/>
            ): (
                <Text style={styles.text}>{title}</Text>
            )}
        </Pressable>
    );
}

const styles = StyleSheet.create({
    button: {
        paddingVertical: Spacing.three,
        borderRadius: 8,
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: 52,
    },
    text: {color: '#ffffff', fontSize: 16, fontWeight: '600'},
});