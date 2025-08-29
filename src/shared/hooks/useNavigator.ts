import {useNavigation} from '@react-navigation/native';
import {TAuthStackNavigation} from '../types/authStackNavigator.type';
import {TAppTabNavigation} from '../types/appTabNavigator.type';
import {TProfileStackNavigation} from '@/features/profile/types/profileStackNavigator.type';

export const useNavigator = () => {
  const authStackNavigator = useNavigation<TAuthStackNavigation>();
  const appTabNavigator = useNavigation<TAppTabNavigation>();
  const profileStackNavigator = useNavigation<TProfileStackNavigation>();

  return {
    authStackNavigator,
    appTabNavigator,
    profileStackNavigator,
  };
};
