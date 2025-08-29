import {FC, JSX} from 'react';
import google from '@/assets/images/landing.png';
import React from 'react';
import {View, Text, FlatList, Image, StyleSheet} from 'react-native';

type Conversation = {
  id: string;
  name: string;
  lastMessage: string;
  time: string;
  unreadCount?: number;
  imageUri: any;
};

const DATA: Conversation[] = [
  {
    id: '1',
    name: 'Andrea Ramírez',
    lastMessage: 'Perfecto, nos vemos mañana a las 9',
    time: '12:30',
    unreadCount: 2,
    imageUri: google,
  },
  {
    id: '2',
    name: 'Carlos Herrera',
    lastMessage: '¿Podrías enviarme más detalles del trab…',
    time: '11:45',
    imageUri: google,
  },
  {
    id: '3',
    name: 'María Valencia',
    lastMessage: 'Gracias por tu servicio',
    time: 'Ayer',
    imageUri: google,
  },
];

export const ConversationsScreen = () => {
  const renderItem = ({item}: {item: Conversation}) => (
    <View style={styles.card}>
      <Image source={item.imageUri} style={styles.avatar} />
      <View style={styles.info}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.lastMessage} numberOfLines={1}>
          {item.lastMessage}
        </Text>
      </View>
      <View style={styles.rightContent}>
        <Text style={styles.time}>{item.time}</Text>
        {item.unreadCount ? (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{item.unreadCount}</Text>
          </View>
        ) : null}
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={DATA}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  heading: {
    padding: 16,
    fontSize: 22,
    fontWeight: 'bold',
  },
  listContent: {
    // paddingHorizontal: 16,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    backgroundColor: 'white',
    borderRadius: 5,
    borderWidth: 0.5,
    borderColor: '#ddd',
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
  },
  info: {
    flex: 1,
    marginLeft: 12,
  },
  name: {
    fontWeight: '600',
    fontSize: 16,
  },
  lastMessage: {
    color: '#666',
    fontSize: 14,
    marginTop: 2,
  },
  rightContent: {
    alignItems: 'flex-end',
    justifyContent: 'center',
    minWidth: 60,
  },
  time: {
    color: '#999',
    fontSize: 12,
  },
  badge: {
    marginTop: 4,
    backgroundColor: '#007bff',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  badgeText: {
    color: 'white',
    fontSize: 12,
    fontWeight: '500',
  },
});

export const MessagesScreen: FC = (): JSX.Element => {
  return <ConversationsScreen />;
};
