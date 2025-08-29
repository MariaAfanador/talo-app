import {Alert} from 'react-native';
import Environment from 'react-native-config';
import {GoogleSignin} from '@react-native-google-signin/google-signin';
import {useGoogleSignInMutation} from '../mutations/signIn.mutation';
import {useAuthStore} from '../stores/auth.store';
import {GoogleNoIDTokenReceivedException} from '../exceptions/auth.exception';

const googleUserContent = `.apps.googleusercontent.com`;

GoogleSignin.configure({
  webClientId: `${Environment.GOOGLE_WEB_CLIENT_ID}${googleUserContent}`,
  iosClientId: `${Environment.GOOGLE_IOS_CLIENT_ID}${googleUserContent}`,
  offlineAccess: false,
  scopes: Environment.GOOGLE_SCOPES?.split(','),
});

export const useGoogle = () => {
  const authStore = useAuthStore.getState();
  const googleSignInMutation = useGoogleSignInMutation();

  const googleSignIn = async () => {
    try {
      await GoogleSignin.hasPlayServices();
      const userInfo = await GoogleSignin.signIn();
      if (!userInfo?.data?.idToken) {
        throw new GoogleNoIDTokenReceivedException();
      }
      const response = await googleSignInMutation.mutateAsync(
        userInfo.data.idToken,
      );
      await authStore.signIn(response);
    } catch (error) {
      Alert.alert(error.message);
    }
  };

  const googleSignOut = async () => {
    try {
      await GoogleSignin.signOut();
      await authStore.signOut();
      console.log('User signed out');
    } catch (error) {
      console.error('Google Sign-Out error:', error);
    }
  };

  return {
    googleSignIn,
    googleSignOut,
  };
};
