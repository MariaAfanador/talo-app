import {NavigatorScreenParams} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';

export type TProfileStackParamList = {
  Profile: undefined;
  EditProfile: {
    userId?: string;
  };
  AccountSettings: undefined;
};

export type TProfileStackNavigation =
  NativeStackNavigationProp<TProfileStackParamList>;

export type TProfileNavigatorScreenParams =
  NavigatorScreenParams<TProfileStackParamList>;
