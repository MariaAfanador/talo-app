import {StyleSheet} from 'react-native';
import {COLORS} from '@/shared/enums/colors.enum';

export const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  line: {
    flex: 1,
    height: 1,
    backgroundColor: COLORS.LIGHT_GRAY,
  },
  text: {
    fontSize: 14,
    marginHorizontal: 8,
    color: COLORS.DARK_GRAY,
  },
});
