import {FC, JSX} from 'react';
import {ImageBackground, View, Text} from 'react-native';
import {styles} from '../styles/landing.style';
import {Button} from '@/shared/components/Button';
import {COLORS} from '@/shared/enums/colors.enum';
import Feather from 'react-native-vector-icons/Feather';
import LandingImage from '@/assets/images/landing.png';
import {useNavigator} from '@/shared/hooks/useNavigator';

export const LandingScreen: FC = (): JSX.Element => {
  const {
    authStackNavigator: {navigate},
  } = useNavigator();
  return (
    // <ImageBackground
    //   source={LandingImage}
    //   style={styles.background}
    //   resizeMode="cover">
    <View>
      <View style={styles.overlay} />
      <View style={styles.body}>
        <Text style={styles.title}>
          Bienvenido a <Text style={styles.textTalo}>Talo!</Text>
        </Text>
        <Text style={styles.subtitle}>
          Crea tu cuenta y completa tu perfil para comenzar a ofrecer o
          solicitar servicios de manera segura y rápida.
        </Text>
        <Button
          leftIcon={<Feather name="user-plus" size={18} color={COLORS.WHITE} />}
          title="Crear cuenta"
          onPress={() => navigate('SignUp')}
        />
        <Button
          style={styles.buttonOutline}
          titleColor={COLORS.PRIMARY}
          leftIcon={<Feather name="log-in" size={18} color={COLORS.PRIMARY} />}
          title="Iniciar sesión"
          onPress={() => navigate('SignIn')}
        />
      </View>
      <View style={styles.footer}>
        <Text style={styles.footerText}>
          © {new Date().getFullYear()} Talo • Todos los derechos reservados
        </Text>
      </View>
    </View>
    // </ImageBackground>
  );
};
