import {useState} from 'react';
import {Alert} from 'react-native';
import {zodResolver} from '@hookform/resolvers/zod';
import {useForm} from 'react-hook-form';
import {TSignUpDto} from '../types/signUp.type';
import {signUpDto} from '../dtos/signUp.dto';
import {useSignUpMutation} from '../mutations/signUp.mutation';
import {useNavigator} from '@/shared/hooks/useNavigator';

export const useSignUp = () => {
  const {mutateAsync} = useSignUpMutation();
  const {authStackNavigator} = useNavigator();
  const [loading, setLoading] = useState<boolean>(false);
  const {
    control,
    handleSubmit,
    formState: {errors},
  } = useForm<TSignUpDto>({
    defaultValues: {
      name: '',
      lastName: '',
      email: '',
      password: '',
    },
    resolver: zodResolver(signUpDto),
  });

  const goBack = () => authStackNavigator.goBack();

  const onSubmit = handleSubmit(async data => {
    try {
      setLoading(true);
      await mutateAsync(data);
      Alert.alert(
        '¡Cuenta creada con éxito!',
        'Tu cuenta ha sido registrada. Ahora puedes iniciar sesión.',
        [
          {
            text: 'Iniciar sesión',
            onPress: () => authStackNavigator.navigate('SignIn'),
          },
        ],
      );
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
