import React, {FC, JSX, useEffect} from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {QueryClient, QueryClientProvider} from '@tanstack/react-query';
import {useAuthStore} from '@/features/auth/stores/auth.store';
import {AuthStackNavigator} from './AuthStackNavigator';
import {AppTabNavigator} from './AppTabNavigator';

const queryClient = new QueryClient({
  defaultOptions: {queries: {retry: 2}},
});

export const RootStackNavigator: FC = (): JSX.Element => {
  const {isLoggedIn, loading, tryAutoSignIn} = useAuthStore();

  useEffect(() => {
    tryAutoSignIn();
  }, [tryAutoSignIn]);

  if (loading) return <></>;

  return (
    <SafeAreaProvider>
      <QueryClientProvider client={queryClient}>
        <NavigationContainer>
          {isLoggedIn ? <AppTabNavigator /> : <AuthStackNavigator />}
        </NavigationContainer>
      </QueryClientProvider>
    </SafeAreaProvider>
  );
};
