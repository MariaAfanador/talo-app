import {NativeStackNavigationProp} from '@react-navigation/native-stack';

export type TAuthStackParamList = {
  Landing: undefined;
  SignIn: undefined;
  SignUp: undefined;
  PasswordRecovery: undefined;
};

export type TAuthStackNavigation =
  NativeStackNavigationProp<TAuthStackParamList>;
