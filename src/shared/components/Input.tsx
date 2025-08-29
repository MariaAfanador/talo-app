import {useMemo, useState} from 'react';
import {
  Text,
  View,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import {FieldValues, useController} from 'react-hook-form';
import {COLORS} from '@/shared/enums/colors.enum';
import {TInputControlProps} from '../types/input.type';
import {styles} from '../styles/input.style';
import Feather from 'react-native-vector-icons/Feather';

export const InputControl = <T extends FieldValues>(
  inputControlProps: TInputControlProps<T>,
) => {
  const {name, control, errors, style, ...rest} = inputControlProps;
  const {
    color,
    loading,
    placeholder,
    placeholderTextColor,
    backgroundColor,
    secureTextEntry,
    keyboardType,
    label,
    ...viewProps
  } = rest;
  const {
    field: {onChange, onBlur, value},
  } = useController({name, control});
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const isPasswordField = secureTextEntry && name === 'password';
  const containerStyle = useMemo(
    () =>
      StyleSheet.flatten([
        styles.inputContainer,
        {marginBottom: errors ? 0 : 10},
        {backgroundColor: backgroundColor ?? COLORS.TRANSPARENT},
        {borderColor: errors ? COLORS.RED : COLORS.LIGHT_GRAY},
        style,
      ]),
    [backgroundColor, errors, style],
  );
  const resolvedPlaceholderColor =
    placeholderTextColor ?? (errors ? COLORS.RED : COLORS.LIGHT_GRAY);
  return (
    <>
      {label && <Text style={styles.label}>{label}</Text>}
      <View {...viewProps} style={containerStyle}>
        <TextInput
          editable={!loading}
          style={[styles.inputContent, {color: color ?? COLORS.DARK}]}
          placeholder={placeholder}
          placeholderTextColor={resolvedPlaceholderColor}
          keyboardType={keyboardType ?? 'default'}
          onBlur={onBlur}
          onChangeText={onChange}
          value={value}
          secureTextEntry={isPasswordField ? !showPassword : false}
        />
        {isPasswordField && (
          <TouchableOpacity onPress={() => setShowPassword(prev => !prev)}>
            <Feather
              name={showPassword ? 'eye-off' : 'eye'}
              size={18}
              color={COLORS.LIGHT_GRAY}
            />
          </TouchableOpacity>
        )}
      </View>
      {errors?.message && (
        <Text style={styles.textError}>{errors.message}</Text>
      )}
    </>
  );
};
