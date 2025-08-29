import {FC, JSX} from 'react';
import Feather from 'react-native-vector-icons/Feather';
import {HomeScreen} from '@/features/home/screens/HomeScreen';
import {JobsScreen} from '@/features/jobs/screens/JobsScreen';
import {MessagesScreen} from '@/features/messages/screens/MessagesScreen';
import {ProfileStackNavigator} from '@/features/profile/navigations/ProfileStackNavigator';
import {SearchScreen} from '@/features/search/screens/SearchScreen';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {TAppTabStackParamList} from '../types/appTabNavigator.type';
import {COLORS} from '../enums/colors.enum';

const {Navigator, Screen} = createBottomTabNavigator<TAppTabStackParamList>();

const ICONS = {
  AppTabHome: 'home',
  AppTabSearch: 'search',
  AppTabJobs: 'briefcase',
  AppTabMessages: 'message-circle',
  AppTabProfile: 'user',
};

export const AppTabNavigator: FC = (): JSX.Element => {
  return (
    <Navigator
      initialRouteName="AppTabHome"
      screenOptions={({route}) => ({
        animation: 'fade',
        headerShown: true,
        headerTitleAlign: 'left',
        tabBarIcon: ({color, size}) => {
          const iconName = ICONS[route.name];
          return <Feather name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: COLORS.PRIMARY,
        tabBarInactiveTintColor: COLORS.DARK_GRAY,
      })}>
      <Screen
        name="AppTabHome"
        component={HomeScreen}
        options={{
          headerTitle: '¡Bienvenido a Talo!',
          tabBarLabel: 'Inicio',
        }}
      />
      <Screen
        name="AppTabSearch"
        component={SearchScreen}
        options={{
          headerTitle: 'Talo',
          tabBarLabel: 'Buscar',
        }}
      />
      <Screen
        name="AppTabJobs"
        component={JobsScreen}
        options={{
          headerTitle: 'Oportunidades',
          tabBarLabel: 'Trabajos',
        }}
      />
      <Screen
        name="AppTabMessages"
        component={MessagesScreen}
        options={{
          headerTitle: 'Conversaciones',
          tabBarLabel: 'Mensajes',
          tabBarBadge: '3k',
          tabBarBadgeStyle: {
            color: COLORS.WHITE,
            backgroundColor: COLORS.PRIMARY,
          },
        }}
      />
      <Screen
        name="AppTabProfile"
        component={ProfileStackNavigator}
        options={{
          headerShown: false,
          tabBarLabel: 'Perfil',
        }}
        listeners={({navigation}) => ({
          tabPress: event => {
            event.preventDefault();
            navigation.navigate('AppTabProfile', {screen: 'Profile'});
          },
        })}
      />
    </Navigator>
  );
};
