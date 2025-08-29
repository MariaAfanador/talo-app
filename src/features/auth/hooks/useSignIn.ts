import {useState} from 'react';
import {Alert} from 'react-native';
import {zodResolver} from '@hookform/resolvers/zod';
import {useForm} from 'react-hook-form';
import {useAuthStore} from '../stores/auth.store';
import {useLocalSignInMutation} from '../mutations/signIn.mutation';
import {TSignInDto} from '../types/signIn.type';
import {signInDto} from '../dtos/signIn.dto';
import {useNavigator} from '@/shared/hooks/useNavigator';

export const useSignIn = () => {
  const authStore = useAuthStore.getState();
  const {mutateAsync} = useLocalSignInMutation();
  const {authStackNavigator} = useNavigator();
  const [loading, setLoading] = useState<boolean>(false);
  const {
    control,
    handleSubmit,
    formState: {errors},
  } = useForm<TSignInDto>({
    defaultValues: {
      email: '',
      password: '',
    },
    resolver: zodResolver(signInDto),
  });

  const goBack = () => authStackNavigator.goBack();

  const onSubmit = handleSubmit(async data => {
    try {
      setLoading(true);
      const response = await mutateAsync(data);
      await authStore.signIn(response);
    } catch (error) {
      Alert.alert(error.message);
    } finally {
      setLoading(false);
    }
  });

  return {
    errors,
    control,
    onSubmit,
    loading,
    goBack,
  };
};
