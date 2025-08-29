import {StyleSheet} from 'react-native';
import {COLORS} from '@/shared/enums/colors.enum';

export const styles = StyleSheet.create({
  header: {
    height: '25%',
    justifyContent: 'flex-end',
    paddingHorizontal: 20,
  },
  welcomeTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 30,
  },
  title: {
    fontSize: 12,
    marginTop: 10,
  },
  logo: {
    marginVertical: 15,
    fontSize: 28,
    fontWeight: 'bold',
    color: COLORS.PRIMARY,
    textAlign: 'center',
  },
  body: {
    height: '65%',
    paddingHorizontal: 20,
    paddingVertical: 30,
  },
  footer: {
    height: '10%',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  footerTitle: {
    fontSize: 15,
    fontWeight: '500',
    textAlign: 'center',
    marginRight: 5,
  },
  link: {
    color: COLORS.LINK,
  },
  forgotPassword: {
    textAlign: 'right',
  },
  submitButton: {
    marginVertical: 20,
  },
});
