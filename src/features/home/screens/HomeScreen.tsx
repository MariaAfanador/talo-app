import {FC, JSX} from 'react';
import {FlatList, ScrollView, View} from 'react-native';
import {styles} from '../styles/home.style';
import plomeria from '@/assets/images/services/plomeria.jpeg';
import electricidad from '@/assets/images/services/electricidad.jpeg';
import pintura from '@/assets/images/services/pintura.jpeg';
import jardineria from '@/assets/images/services/jardineria.jpeg';
import profileNone from '@/assets/images/profile_none.png';
import {Card, HorizontalCard, VerticalCard} from '@/shared/components/Card';
import {ProfileSetupPrompt} from '../components/ProfileSetupPrompt';

const services = [
  {
    id: '1',
    title: 'Plomería',
    subtitle: 'Reparaciones y mantenimiento',
    imageSource: plomeria,
  },
  {
    id: '2',
    title: 'Electricidad',
    subtitle: 'Instalaciones y arreglos',
    imageSource: electricidad,
  },
  {
    id: '3',
    title: 'Pintura',
    subtitle: 'Interiores y exteriores',
    imageSource: pintura,
  },
  {
    id: '4',
    title: 'Jardinería',
    subtitle: 'Corte y mantenimiento',
    imageSource: jardineria,
  },
];

const DATA = [
  {
    id: '1',
    name: 'Carolina Gómez',
    service: 'Servicio de Aseo',
    rating: 4.9,
    reviews: 156,
    image: profileNone,
  },
  {
    id: '2',
    name: 'Andrés Pérez',
    service: 'Reparación de Electrodomésticos',
    rating: 1.8,
    reviews: 120,
    image: profileNone,
  },
  {
    id: '3',
    name: 'Laura Martínez',
    service: 'Cuidado de Mascotas',
    rating: 2.5,
    reviews: 98,
    image: profileNone,
  },
  {
    id: '4',
    name: 'Juan Rodríguez',
    service: 'Clases Particulares',
    rating: 5.0,
    reviews: 75,
    image: profileNone,
  },
];

export const HomeScreen: FC = (): JSX.Element => {
  // const {email, signOut} = useAuthStore();
  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={{paddingVertical: 20}}
        showsVerticalScrollIndicator={false}>
        <ProfileSetupPrompt />
        <Card title="Servicios destacados">
          <FlatList
            horizontal
            data={services}
            keyExtractor={item => item.id}
            renderItem={({item}) => (
              <VerticalCard
                title={item.title}
                subtitle={item.subtitle}
                imageSource={item.imageSource}
                onPress={() => console.log(`Presionaste ${item.title}`)}
              />
            )}
            contentContainerStyle={{gap: 12}}
            showsHorizontalScrollIndicator={false}
          />
        </Card>
        <Card title="Profesionales mejor calificados">
          {DATA.map(item => (
            <HorizontalCard
              key={item.id}
              title={item.name}
              subtitle={item.service}
              rating={item.rating}
              reviews={item.reviews}
              imageSource={item.image}
            />
          ))}
        </Card>
      </ScrollView>
    </View>
  );
};
