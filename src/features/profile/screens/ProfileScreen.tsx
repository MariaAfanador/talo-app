import {FC, JSX, useState} from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  FlatList,
  Switch,
} from 'react-native';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import {SafeAreaView} from 'react-native-safe-area-context';
import profileNone from '@/assets/images/profile_none.png';
import {styles} from '../styles/profile.style';
import {useAuthStore} from '@/features/auth/stores/auth.store';
import {Button} from '@/shared/components/Button';
import {COLORS} from '@/shared/enums/colors.enum';

const menuItems = [
  {id: '1', label: 'Editar perfil', icon: 'user-o'},
  {id: '2', label: 'Configuración de la cuenta', icon: 'lock'},
  {id: '3', label: 'Contraseña y seguridad', icon: 'shield'},
  {id: '4', label: 'Notificaciones', icon: 'bell-o'},
  {id: '5', label: 'Mis reseñas', icon: 'star-o'},
  {id: '6', label: 'Información legal', icon: 'info-circle'},
];

export const ProfileScreen: FC = (): JSX.Element => {
  const {email, signOut} = useAuthStore();
  const [available, setAvailable] = useState(true);

  const renderItem = ({item}: {item: (typeof menuItems)[0]}) => (
    <TouchableOpacity style={styles.menuItem}>
      <FontAwesome
        name={item.icon as string}
        size={20}
        color="#555"
        style={styles.menuIcon}
      />
      <Text style={styles.menuLabel}>{item.label}</Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.avatarWrapper}>
          <Image style={styles.avatar} source={profileNone} />
        </View>
        <Text style={styles.name}>Juan Pérez</Text>
        <Text style={styles.role}>Guía Turístico</Text>
        <TouchableOpacity style={styles.upgradeButton}>
          <Text style={styles.upgradeButtonText}>Actualizar a Premium</Text>
        </TouchableOpacity>
      </View>

      <View>
        <FlatList
          data={menuItems}
          renderItem={renderItem}
          keyExtractor={item => item.id}
        />
      </View>

      <View style={styles.switchRow}>
        <Text style={styles.switchLabel}>Modo: Soy talento disponible</Text>
        <Switch value={available} onValueChange={setAvailable} />
      </View>

      {/* <TouchableOpacity style={styles.logoutButton} onPress={signOut}>
        <FontAwesome
          name="sign-out"
          size={18}
          color="#555"
          style={{marginRight: 8}}
        />
        <Text style={styles.logoutText}>Cerrar sesión</Text>
      </TouchableOpacity> */}

      <Button
        onPress={signOut}
        title="Cerrar Sesión"
        titleColor={COLORS.DARK}
        style={{
          backgroundColor: 'transparent',
          padding: 0,
          marginTop: 10,
          justifyContent: 'flex-start',
        }}
        leftIcon={<FontAwesome name="sign-out" size={18} />}
      />

      <Text style={styles.version}>Talo v1.0.0</Text>
    </SafeAreaView>
  );
};
