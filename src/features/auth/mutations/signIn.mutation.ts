import {useMutation} from '@tanstack/react-query';
import {TSignInDto} from '../types/signIn.type';
import {ISignInResponse} from '../interfaces/signIn.interface';
import {API} from '@/shared/constants/api.constant';
import {api} from '@/shared/clients/api.client';

export const useLocalSignInMutation = () => {
  return useMutation({
    mutationFn: async (data: TSignInDto) => {
      const response = await api.post<ISignInResponse>(API.AUTH.LOCAL, data);
      return response.data;
    },
  });
};

export const useGoogleSignInMutation = () => {
  return useMutation({
    mutationFn: async (idToken: string) => {
      const response = await api.post<ISignInResponse>(
        API.AUTH.GOOGLE,
        {},
        {
          headers: {
            Authorization: `Bearer ${idToken}`,
          },
        },
      );
      return response.data;
    },
  });
};
