import {useMemo, useCallback} from 'react';
import {Text, TextStyle} from 'react-native';
import Dropdown from 'react-native-input-select';
import {FieldValues, useController} from 'react-hook-form';
import {TDropdownControlProps} from '../types/dropdown.type';
import {COLORS} from '@/shared/enums/colors.enum';
import {styles} from '../styles/dropdown.style';

export const DropdownControl = <T extends FieldValues>(
  dropdownControlProps: TDropdownControlProps<T>,
) => {
  const {
    name,
    control,
    errors,
    color,
    options,
    placeholder = '',
    backgroundColor,
    label,
    isMultiple = false,
    isSearchable = false,
  } = dropdownControlProps;
  const {
    field: {onChange, value},
  } = useController({name, control});
  const dynamicStyle = useMemo(() => {
    return {
      marginBottom: errors ? 0 : 10,
      borderColor: errors ? COLORS.RED : COLORS.LIGHT_GRAY,
      placeholderTextColor: errors ? COLORS.RED : COLORS.LIGHT_GRAY,
    };
  }, [errors]);
  const selectedValue = useMemo(() => {
    if (isMultiple) {
      return Array.isArray(value) ? value : [];
    }
    return value;
  }, [value, isMultiple]);
  const handleValueChange = useCallback(
    (selected: unknown) => onChange(selected),
    [onChange],
  );
  const checkboxLabelStyle = useMemo(
    () => ({
      color,
      fontSize: 15,
      fontWeight: '400' as TextStyle['fontWeight'],
    }),
    [color],
  );
  const dropdownStyle = useMemo(
    () => ({
      ...styles.dropdownStyle,
      backgroundColor,
      borderColor: dynamicStyle.borderColor,
    }),
    [backgroundColor, dynamicStyle.borderColor],
  );
  const selectedItemStyle = useMemo(
    () => ({
      ...styles.selectedItemStyle,
      color: color ?? COLORS.DARK,
    }),
    [color],
  );
  const placeholderStyle = useMemo(
    () => ({
      ...styles.placeholderStyle,
      color: color ?? dynamicStyle.placeholderTextColor,
    }),
    [color, dynamicStyle.placeholderTextColor],
  );
  return (
    <>
      {label && <Text style={styles.label}>{label}</Text>}
      <Dropdown
        isMultiple={isMultiple}
        isSearchable={isSearchable}
        searchControls={{
          textInputProps: {
            placeholder: 'Buscar...',
          },
          textInputStyle: {
            borderRadius: 5,
            borderColor: COLORS.LIGHT_GRAY,
            backgroundColor: COLORS.WHITE,
          },
        }}
        placeholder={placeholder}
        primaryColor={backgroundColor}
        dropdownStyle={dropdownStyle}
        selectedItemStyle={selectedItemStyle}
        dropdownIcon={<></>}
        placeholderStyle={placeholderStyle}
        checkboxControls={{
          checkboxStyle: {
            backgroundColor: COLORS.PRIMARY,
            borderRadius: 5,
            borderWidth: 1,
            borderColor: COLORS.LIGHT_GRAY,
          },
          checkboxLabelStyle,
        }}
        options={options}
        selectedValue={selectedValue}
        onValueChange={handleValueChange}
        modalControls={{
          modalOptionsContainerStyle: {
            padding: 5,
            backgroundColor: COLORS.WHITE,
          },
          modalProps: {
            animationType: 'fade',
            supportedOrientations: ['portrait', 'portrait-upside-down'],
          },
        }}
        listControls={{
          emptyListMessage: 'No hay resultados',
          selectAllText: 'Seleccionar todos',
          unselectAllText: 'Deseleccionar todos',
        }}
      />
      {errors && <Text style={styles.textError}>{errors.message}</Text>}
    </>
  );
};
