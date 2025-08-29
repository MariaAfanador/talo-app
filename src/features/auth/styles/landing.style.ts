import {StyleSheet} from 'react-native';
import {COLORS} from '@/shared/enums/colors.enum';

export const styles = StyleSheet.create({
  background: {
    flex: 1,
    justifyContent: 'center',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: COLORS.OVERLAY,
  },
  body: {
    height: '90%',
    paddingHorizontal: 20,
    justifyContent: 'center',
  },
  footer: {
    height: '10%',
    justifyContent: 'center',
  },
  footerText: {
    fontSize: 12,
    color: COLORS.WHITE,
    textAlign: 'center',
  },
  textTalo: {
    color: COLORS.PRIMARY,
  },
  title: {
    fontSize: 28,
    color: COLORS.WHITE,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    fontWeight: '400',
    color: COLORS.WHITE,
    marginBottom: 20,
  },
  buttonOutline: {
    backgroundColor: COLORS.TRANSPARENT,
    borderWidth: 2,
    borderColor: COLORS.PRIMARY,
    marginVertical: 20,
  },
});
