import {BottomTabNavigationProp} from '@react-navigation/bottom-tabs';
import {TProfileNavigatorScreenParams} from '../../features/profile/types/profileStackNavigator.type';

export type TAppTabStackParamList = {
  AppTabHome: undefined;
  AppTabSearch: undefined;
  AppTabJobs: undefined;
  AppTabMessages: undefined;
  AppTabProfile: TProfileNavigatorScreenParams;
};

export type TAppTabNavigation = BottomTabNavigationProp<TAppTabStackParamList>;
