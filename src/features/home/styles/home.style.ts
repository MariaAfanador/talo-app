import {StyleSheet} from 'react-native';
import {COLORS} from '@/shared/enums/colors.enum';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
  },
  welcomeText: {
    textAlign: 'left',
    color: COLORS.BLACK,
    fontSize: 20,
    fontWeight: '500',
    marginBottom: 10,
    paddingTop: 20,
  },
});
