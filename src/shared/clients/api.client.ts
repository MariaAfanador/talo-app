import {Platform} from 'react-native';
import Environment from 'react-native-config';
import {HttpStatusCode} from 'axios';
import {useAuthStore} from '@/features/auth/stores/auth.store';
import {MESSAGES} from '@/shared/constants/messages.constant';
import {AxiosService} from '@/shared/services/axios.service';
import {SecureStorageService} from '@/shared/services/secureStorage.service';
import {ISignInResponse} from '@/features/auth/interfaces/signIn.interface';
import {NoTokensException} from '@/features/auth/exceptions/auth.exception';
import {API} from '../constants/api.constant';

const baseURL = Platform.select({
  ios: Environment.API_URL,
  android: Environment.API_URL_ANDROID,
});

export const api = new AxiosService({baseURL});

api.axiosInstance.interceptors.request.use(
  async request => {
    const {accessToken} = await SecureStorageService.getTokens();
    if (accessToken && request.headers) {
      request.headers.Authorization = `Bearer ${accessToken}`;
    }
    return request;
  },
  error => Promise.reject(error),
);

api.axiosInstance.interceptors.response.use(
  response => response,
  async error => {
    const originalRequest = error.config;
    if (
      error.statusCode === HttpStatusCode.Unauthorized &&
      error.message === MESSAGES.ERROR.NO_AUTH &&
      !originalRequest._retry
    ) {
      originalRequest._retry = true;
      try {
        const {refreshToken} = await SecureStorageService.getTokens();
        if (!refreshToken) throw new NoTokensException();
        const response = await api.post<ISignInResponse>(
          API.AUTH.REFRESH_TOKEN,
          {refreshToken},
        );
        const newAccessToken = response.data.accessToken;
        const newRefreshToken = response.data.refreshToken;
        await SecureStorageService.setTokens(newAccessToken, newRefreshToken);
        originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
        return await api.axiosInstance(originalRequest);
      } catch (errorRefresh) {
        console.warn('errorRefresh:', errorRefresh);
        return await useAuthStore.getState().signOut();
      }
    }
    return Promise.reject(error);
  },
);
