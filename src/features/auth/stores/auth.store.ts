import AsyncStorage from '@react-native-async-storage/async-storage';
import {HttpStatusCode} from 'axios';
import {create} from 'zustand';
import {api} from '@/shared/clients/api.client';
import {API} from '@/shared/constants/api.constant';
import {MESSAGES} from '@/shared/constants/messages.constant';
import {SecureStorageService} from '@/shared/services/secureStorage.service';
import {persist, createJSONStorage} from 'zustand/middleware';
import {NoTokensException} from '../exceptions/auth.exception';
import {IAuthState, IAuthMe} from '../interfaces/auth.interface';
import {ISignInResponse} from '../interfaces/signIn.interface';

const initialState = {
  isLoggedIn: false,
  email: null,
  loading: false,
};

export const useAuthStore = create<IAuthState>()(
  persist(
    (set, get) => ({
      ...initialState,
      signIn: async ({accessToken, refreshToken, email}) => {
        await SecureStorageService.setTokens(accessToken, refreshToken);
        set({email, isLoggedIn: true});
      },
      signOut: async () => {
        await SecureStorageService.clearAllTokens();
        set({...initialState});
      },
      tryAutoSignIn: async () => {
        try {
          set({loading: true});
          const {accessToken, refreshToken} =
            await SecureStorageService.getTokens();
          if (!accessToken && !refreshToken) throw new NoTokensException();
          try {
            const response = await api.get<IAuthMe>(API.AUTH.ME, {
              headers: {Authorization: `Bearer ${accessToken}`},
            });
            return set({email: response.data.email, isLoggedIn: true});
          } catch (error) {
            if (
              error.statusCode === HttpStatusCode.Unauthorized &&
              error.message === MESSAGES.ERROR.NO_AUTH
            ) {
              const response = await api.post<ISignInResponse>(
                API.AUTH.REFRESH_TOKEN,
                {refreshToken},
              );
              return await get().signIn(response.data);
            }
            throw error;
          }
        } catch {
          return await get().signOut();
        } finally {
          set({loading: false});
        }
      },
    }),
    {
      name: 'authStorage',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: state => ({
        isLoggedIn: state.isLoggedIn,
        email: state.email,
      }),
    },
  ),
);
