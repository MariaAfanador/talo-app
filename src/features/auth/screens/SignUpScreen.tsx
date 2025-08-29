import {FC, JSX} from 'react';
import {COLORS} from '@/shared/enums/colors.enum';
import {View, TouchableOpacity, Text} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import {useGoogle} from '../hooks/useGoogle';
import {useSignUp} from '../hooks/useSignUp';
import {styles} from '../styles/signUp.style';
import {Container} from '@/shared/components/Container';
import {DividerWithText} from '@/shared/components/DividerWithText';
import {InputControl} from '@/shared/components/Input';
import {SocialButton} from '@/shared/components/SocialButton';
import {Button} from '@/shared/components/Button';

export const SignUpScreen: FC = (): JSX.Element => {
  const {control, errors, onSubmit, loading, goBack} = useSignUp();
  const {googleSignIn} = useGoogle();
  return (
    <Container>
      <View style={styles.header}>
        <TouchableOpacity onPress={goBack}>
          <Feather name="arrow-left" size={20} />
        </TouchableOpacity>
      </View>
      <View style={styles.body}>
        <View style={styles.nameContent}>
          <View style={styles.inputName}>
            <InputControl
              label="* Nombre"
              name="name"
              control={control}
              errors={errors.name}
            />
          </View>
          <View style={styles.inputName}>
            <InputControl
              label="* Apellido"
              name="lastName"
              control={control}
              errors={errors.lastName}
            />
          </View>
        </View>
        <InputControl
          label="* Correo electrónico"
          name="email"
          control={control}
          errors={errors.email}
          keyboardType="email-address"
        />
        <InputControl
          label="* Contraseña"
          name="password"
          control={control}
          errors={errors.password}
          secureTextEntry
        />
        <Button
          loading={loading}
          leftIcon={<Feather name="user-plus" size={18} color={COLORS.WHITE} />}
          title="Crear cuenta"
          onPress={onSubmit}
          style={styles.submitButton}
        />
        <DividerWithText />
        <SocialButton loading={loading} type="google" onPress={googleSignIn} />
      </View>
      <View style={styles.footer}>
        <Text style={styles.footerTitle}>{`Al registrarse, acepta las `}</Text>
        <Text style={[styles.footerTitle, {color: COLORS.PRIMARY}]}>
          {`Condiciones de servicio`}
        </Text>
        <Text style={styles.footerTitle}>{` de Talo.`}</Text>
      </View>
    </Container>
  );
};
