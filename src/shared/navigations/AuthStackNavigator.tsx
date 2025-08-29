import {FC, JSX} from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {TAuthStackParamList} from '../types/authStackNavigator.type';
import {LandingScreen} from '@/features/auth/screens/LandingScreen';
import {PasswordRecoveryScreen} from '@/features/auth/screens/PasswordRecoveryScreen';
import {SignInScreen} from '@/features/auth/screens/SignInScreen';
import {SignUpScreen} from '@/features/auth/screens/SignUpScreen';

const {Navigator, Screen} = createNativeStackNavigator<TAuthStackParamList>();

export const AuthStackNavigator: FC = (): JSX.Element => {
  return (
    <Navigator initialRouteName="Landing" screenOptions={{headerShown: false}}>
      <Screen name="Landing" component={LandingScreen} />
      <Screen name="SignIn" component={SignInScreen} />
      <Screen name="SignUp" component={SignUpScreen} />
      <Screen name="PasswordRecovery" component={PasswordRecoveryScreen} />
    </Navigator>
  );
};
