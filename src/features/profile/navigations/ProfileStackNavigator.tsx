import {FC, JSX} from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {TProfileStackParamList} from '../types/profileStackNavigator.type';
import {EditProfileScreen} from '../screens/EditProfileScreen';
import {ProfileScreen} from '../screens/ProfileScreen';

const {Navigator, Screen} =
  createNativeStackNavigator<TProfileStackParamList>();

export const ProfileStackNavigator: FC = (): JSX.Element => {
  return (
    <Navigator initialRouteName="Profile" screenOptions={{headerShown: false}}>
      <Screen name="Profile" component={ProfileScreen} />
      <Screen name="EditProfile" component={EditProfileScreen} />
    </Navigator>
  );
};
