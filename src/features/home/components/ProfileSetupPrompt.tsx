import {FC, JSX} from 'react';
import {Text} from 'react-native';
import {useNavigator} from '@/shared/hooks/useNavigator';
import {Button} from '@/shared/components/Button';
import {Card} from '@/shared/components/Card';
import {styles} from '../styles/profileSetupPrompt.style';

export const ProfileSetupPrompt: FC = (): JSX.Element => {
  const {appTabNavigator} = useNavigator();
  return (
    <Card
      title="Configura tu perfil para empezar"
      closeButton={{onPress: () => console.log('Closed button pressed')}}>
      <Text style={styles.completeYourProfile}>
        Completa tu perfil para comenzar a buscar trabajos o encontrar
        trabajadores de confianza cerca de ti. Publica tus servicios o contrata
        con seguridad en la comunidad Talo.
      </Text>
      <Button
        title="Editar perfil"
        onPress={() =>
          appTabNavigator.navigate('AppTabProfile', {
            screen: 'EditProfile',
            params: {},
          })
        }
      />
    </Card>
  );
};
