import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '@/hooks/use-theme';
import { Spacing } from '@/constants/theme';

type ErrorBannerProps = {
    message?: string | null;
};

export function ErrorBanner({message}: ErrorBannerProps) {
    const theme = useTheme();

    if (!message) {
        return null;
    }

    return (
        <View style={[styles.banner, {backgroundColor: theme.errorBackground, borderLeftColor: theme.error}]}>
            <Text style={[styles.text, {color: theme.error}]}>{message}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    banner: {
        borderLeftWidth: 4,
        padding: Spacing.three,
        borderRadius: 8,
        marginBottom: Spacing.three,
    },
    text: {fontSize: 15},
});