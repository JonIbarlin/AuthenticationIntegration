import { Control, Controller, FieldValues, Path } from 'react-hook-form';
import { StyleSheet, Text, TextInput, TextInputProps } from 'react-native';
import { authTheme } from '@/constants/authTheme';

type Props<T extends FieldValues> = TextInputProps & {
    control: Control<T>;
    name: Path<T>;
    label: string;
};

export function FormInput<T extends FieldValues>({control, name, label, ...inputProps }: Props<T>) {
    return (
    <Controller
            control={control}
            name={name}
            render={({field: {onChange, onBlur, value}, fieldState: {error} }) => (
                <>
                    <Text style={styles.label}>{label}</Text>
                    <TextInput
                        {...inputProps}
                        style={[styles.input, error && styles.inputError]}
                        value={value}
                        onChangeText={onChange}
                        onBlur={onBlur}
                    />
                    {error && <Text style={styles.error}>{error.message}</Text>}
                </>
            )}
        />
    );
}

const styles = StyleSheet.create({
    label: {
        fontSize: 14, 
        fontWeight: '600',
        marginTop: 16,
        marginBottom: 6
    },
    input: {
        borderWidth: 1,
        borderColor: authTheme.border,
        borderRadius: authTheme.radius,
        padding: 12,
        fontSize: 16,
    },
    inputError: { borderColor: authTheme.error },
    error: { color: authTheme.error, marginTop: 4, fontSize: 13 },
});