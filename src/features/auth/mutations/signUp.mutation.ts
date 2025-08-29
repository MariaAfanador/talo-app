import {useMutation} from '@tanstack/react-query';
import {TSignUpDto} from '../types/signUp.type';
import {API} from '@/shared/constants/api.constant';
import {api} from '@/shared/clients/api.client';

export const useSignUpMutation = () => {
  return useMutation({
    mutationFn: async (data: TSignUpDto) => {
      const response = await api.post(API.USERS.CREATE, data);
      return response.data;
    },
  });
};
