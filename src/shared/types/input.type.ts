import {FieldValues, Path, Control, FieldError} from 'react-hook-form';
import {ViewProps, ColorValue, KeyboardTypeOptions} from 'react-native';

export type TInputControlProps<T extends FieldValues> = ViewProps & {
  name: Path<T>;
  control: Control<T>;
  errors?: FieldError;
  color?: ColorValue;
  loading?: boolean;
  placeholder?: string;
  placeholderTextColor?: ColorValue;
  backgroundColor?: ColorValue;
  secureTextEntry?: boolean;
  keyboardType?: KeyboardTypeOptions;
  label?: string;
};
