import {StyleSheet} from 'react-native';
import {COLORS} from '@/shared/enums/colors.enum';

export const styles = StyleSheet.create({
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 5,
    padding: 16,
  },
  title: {
    textAlign: 'center',
    fontSize: 16,
    marginHorizontal: 8,
  },
  loading: {backgroundColor: COLORS.DARK_GRAY, opacity: 0.7},
});
