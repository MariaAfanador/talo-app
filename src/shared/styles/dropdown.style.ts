import {StyleSheet} from 'react-native';
import {COLORS} from '@/shared/enums/colors.enum';

export const styles = StyleSheet.create({
  label: {
    fontSize: 15,
    fontWeight: '400',
    paddingVertical: 4,
  },
  textError: {
    marginTop: 5,
    marginBottom: 10,
    color: COLORS.RED,
    fontWeight: '600',
    fontSize: 12,
  },
  dropdownStyle: {
    paddingVertical: 5,
    paddingHorizontal: 10,
    minHeight: 45,
    maxHeight: 23,
    borderRadius: 5,
    borderWidth: 1,
  },
  selectedItemStyle: {
    fontWeight: '400',
    fontSize: 15,
    marginLeft: 5,
  },
  placeholderStyle: {
    fontWeight: '400',
    fontSize: 15,
    marginLeft: 0,
  },
});
