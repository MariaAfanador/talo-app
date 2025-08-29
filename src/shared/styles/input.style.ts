import {StyleSheet} from 'react-native';
import {COLORS} from '@/shared/enums/colors.enum';

export const styles = StyleSheet.create({
  label: {
    fontSize: 15,
    fontWeight: '400',
    paddingVertical: 4,
  },
  inputContainer: {
    flexDirection: 'row',
    borderRadius: 5,
    borderColor: COLORS.LIGHT_GRAY,
    padding: 12,
    borderWidth: 1,
    alignItems: 'center',
  },
  inputContent: {
    flex: 1,
    fontSize: 15,
    paddingVertical: 0,
    marginHorizontal: 4,
    fontWeight: '400',
  },
  textError: {
    marginTop: 5,
    marginBottom: 10,
    color: COLORS.RED,
    fontWeight: '600',
    fontSize: 12,
  },
});
