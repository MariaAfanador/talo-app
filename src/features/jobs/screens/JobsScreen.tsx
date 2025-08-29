import { COLORS } from '@/shared/enums/colors.enum';
import {FC, JSX} from 'react';

import React from 'react';
import {View, Text, FlatList, TouchableOpacity, StyleSheet} from 'react-native';

type Opportunity = {
  id: string;
  title: string;
  price: string;
  description: string;
  location: string;
  timeAgo: string;
};

const DATA: Opportunity[] = [
  {
    id: '1',
    title: 'Servicio de Aseo',
    price: 'COP 120.000',
    description:
      'Se necesita personal para limpieza de apartamento de 3 habitaciones',
    location: 'Bogotá, Chapinero',
    timeAgo: 'Hace 2h',
  },
  {
    id: '2',
    title: 'Plomería Urgente',
    price: 'COP 180.000',
    description: 'Reparación de tubería en baño principal',
    location: 'Medellín, El Poblado',
    timeAgo: 'Hace 4h',
  },
  {
    id: '3',
    title: 'Jardinería',
    price: 'COP 150.000',
    description: 'Mantenimiento de jardín y poda de árboles',
    location: 'Cali, Ciudad Jardín',
    timeAgo: 'Hace 6h',
  },
];

export const OpportunitiesScreen = () => {
  const renderOpportunity = ({item}: {item: Opportunity}) => (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.price}>{item.price}</Text>
      </View>
      <Text style={styles.description}>{item.description}</Text>
      <View style={styles.footerRow}>
        <Text style={styles.location}>{item.location}</Text>
        <Text style={styles.time}>{item.timeAgo}</Text>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.publishButton}>
        <Text style={styles.publishButtonText}>+ Publicar Nuevo Trabajo</Text>
      </TouchableOpacity>

      <FlatList
        data={DATA}
        keyExtractor={item => item.id}
        renderItem={renderOpportunity}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  heading: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  publishButton: {
    backgroundColor: COLORS.PRIMARY,
    paddingVertical: 10,
    borderRadius: 5,
    alignItems: 'center',
    marginBottom: 16,
  },
  publishButtonText: {
    color: 'white',
    fontWeight: '600',
    fontSize: 16,
  },
  listContent: {
    paddingBottom: 24,
  },
  card: {
    backgroundColor: 'white',
    borderRadius: 5,
    padding: 12,
    marginBottom: 7,
    borderWidth: 0.5,
    borderColor: '#ddd',
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
  },
  price: {
    color: '#007bff',
    fontWeight: '600',
  },
  description: {
    marginVertical: 4,
    color: '#555',
    fontSize: 14,
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 4,
  },
  location: {
    color: '#777',
    fontSize: 12,
  },
  time: {
    color: '#777',
    fontSize: 12,
  },
});

export const JobsScreen: FC = (): JSX.Element => {
  return <OpportunitiesScreen />;
};
