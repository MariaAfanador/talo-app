import {FieldValues, Path, Control, FieldError, Merge} from 'react-hook-form';
import {ColorValue} from 'react-native';
import {
  TFlatList,
  TSectionList,
} from 'react-native-input-select/lib/typescript/src/types/index.types';

export type TDropdownControlProps<T extends FieldValues> = {
  name: Path<T>;
  control: Control<T>;
  placeholder?: string;
  backgroundColor?: ColorValue;
  color?: ColorValue;
  options: TFlatList | TSectionList;
  label?: string;
  errors: Merge<FieldError, (FieldError | undefined)[]> | undefined;
  isMultiple?: boolean;
  isSearchable?: boolean;
};
