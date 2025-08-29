import {StyleSheet} from 'react-native';

export const styles = StyleSheet.create({
  header: {
    height: '10%',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  body: {
    height: '80%',
    paddingVertical: 10,
    paddingHorizontal: 20,
  },
  footer: {
    height: '10%',
    paddingHorizontal: 20,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  footerTitle: {
    fontSize: 13,
    fontWeight: '500',
    textAlign: 'center',
  },
  nameContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
  },
  submitButton: {
    marginVertical: 20,
  },
  inputName: {
    flex: 1,
  },
});
