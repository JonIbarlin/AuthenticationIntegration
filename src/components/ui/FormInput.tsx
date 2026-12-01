import { Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";
import { Control, Controller, FieldValues, Path } from "react-hook-form";
import {
    StyleSheet,
    Text,
    TextInput,
    TextInputProps,
    View,
} from "react-native";

type FormInputProps<T extends FieldValues> = {
  control: Control<T>;
  name: Path<T>;
  label: string;
} & TextInputProps;

export function FormInput<T extends FieldValues>({
  control,
  name,
  label,
  ...inputProps
}: FormInputProps<T>) {
  const theme = useTheme();

  return (
    <Controller
      control={control}
      name={name}
      render={({
        field: { value, onChange, onBlur },
        fieldState: { error },
      }) => (
        <View style={styles.container}>
          <Text style={[styles.label, { color: theme.text }]}>{label}</Text>

          <TextInput
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            placeholderTextColor={theme.textSecondary}
            style={[
              styles.input,
              {
                color: theme.text,
                borderColor: error ? theme.error : theme.border,
              },
            ]}
            {...inputProps}
          />

          {error && (
            <Text style={[styles.error, { color: theme.error }]}>
              {error.message}
            </Text>
          )}
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  container: { marginBottom: Spacing.three },
  label: { fontSize: 14, fontWeight: "600", marginBottom: Spacing.one },
  input: {
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: Spacing.three,
    paddingVertical: 12,
    fontSize: 16,
  },
  error: { fontSize: 13, marginTop: Spacing.one },
});
