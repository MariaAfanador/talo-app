import {FC, JSX} from 'react';
import {View, TouchableOpacity, Image, Text} from 'react-native';
import {Link} from '@react-navigation/native';
import {COLORS} from '@/shared/enums/colors.enum';
import {styles} from '../styles/signIn.style';
import {useGoogle} from '../hooks/useGoogle';
import {useSignIn} from '../hooks/useSignIn';
import LogoImage from '@/assets/images/logo.png';
import Feather from 'react-native-vector-icons/Feather';
import {Container} from '@/shared/components/Container';
import {DividerWithText} from '@/shared/components/DividerWithText';
import {InputControl} from '@/shared/components/Input';
import {SocialButton} from '@/shared/components/SocialButton';
import {Button} from '@/shared/components/Button';

export const SignInScreen: FC = (): JSX.Element => {
  const {control, errors, onSubmit, loading, goBack} = useSignIn();
  const {googleSignIn} = useGoogle();
  return (
    <Container>
      <View style={styles.header}>
        <TouchableOpacity onPress={goBack}>
          <Feather name="arrow-left" size={20} />
        </TouchableOpacity>
        {/* <Image style={styles.logo} source={LogoImage} /> */}
        <Text style={styles.logo}>Talo</Text>
        <Text style={styles.welcomeTitle}>Bienvenido a Talo!</Text>
        <Text style={styles.title}>
          Ingresa tu dirección de correo electrónico y contraseña.
        </Text>
      </View>
      <View style={styles.body}>
        <InputControl
          name="email"
          control={control}
          errors={errors.email}
          placeholder="Correo electrónico"
          keyboardType="email-address"
        />
        <InputControl
          name="password"
          control={control}
          errors={errors.password}
          placeholder="Contraseña"
          secureTextEntry
        />
        <Link
          style={[styles.link, styles.forgotPassword]}
          screen="SignUp"
          params={{}}>
          Recuperar contraseña
        </Link>
        <Button
          loading={loading}
          leftIcon={<Feather name="log-in" size={18} color={COLORS.WHITE} />}
          title="Iniciar sesión"
          onPress={onSubmit}
          style={styles.submitButton}
        />
        <DividerWithText />
        <SocialButton loading={loading} type="google" onPress={googleSignIn} />
      </View>
      <View style={styles.footer}>
        <Text style={[styles.footerTitle, {color: COLORS.DARK}]}>
          {`No tiene una cuenta?`}
        </Text>
        <Link style={styles.link} screen="SignUp" params={{}}>
          Crear cuenta
        </Link>
      </View>
    </Container>
  );
};
