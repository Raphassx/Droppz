import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

export default function Notificacoes() {
  const navigation = useNavigation<any>();

  const notificacoes = [
    {
      id: '1',
      titulo: 'Promoção Relâmpago!',
      mensagem: 'O preço do Freezer Electrolux caiu 15%.',
      hora: 'Agora mesmo',
      tipo: 'promo',
    },
    {
      id: '2',
      titulo: 'Novo produto adicionado',
      mensagem: 'Smartphone Samsung Galaxy S24 disponível.',
      hora: 'Há 2h',
      tipo: 'novo',
    },
    {
      id: '3',
      titulo: 'Favorito em oferta',
      mensagem: 'A TV LG 50" que você favoritou está com desconto!',
      hora: 'Ontem',
      tipo: 'favorito',
    },
  ];

  const renderItem = ({ item }: any) => (
    <View style={styles.card}>
      <View style={styles.iconContainer}>
        {item.tipo === 'promo' && (
          <Ionicons name="pricetag-outline" size={24} color="#6C63FF" />
        )}
        {item.tipo === 'novo' && (
          <Ionicons name="cube-outline" size={24} color="#4CAF50" />
        )}
        {item.tipo === 'favorito' && (
          <Ionicons name="heart-outline" size={24} color="#E91E63" />
        )}
      </View>

      <View style={styles.textContainer}>
        <Text style={styles.title}>{item.titulo}</Text>
        <Text style={styles.message}>{item.mensagem}</Text>
        <Text style={styles.time}>{item.hora}</Text>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Cabeçalho */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={26} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Notificações</Text>
        <View style={{ width: 26 }} /> {/* Espaço para centralizar o título */}
      </View>

      {/* Lista de notificações */}
      <FlatList
        data={notificacoes}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={{ padding: 16 }}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    paddingTop: 40,
    paddingBottom: 10,
    backgroundColor: '#f9f9f9',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111',
  },
  card: {
    flexDirection: 'row',
    backgroundColor: '#f8f8f8',
    borderRadius: 12,
    padding: 14,
    alignItems: 'center',
  },
  iconContainer: {
    marginRight: 12,
  },
  textContainer: {
    flex: 1,
  },
  title: {
    fontWeight: '600',
    fontSize: 15,
    color: '#333',
  },
  message: {
    fontSize: 13,
    color: '#555',
    marginTop: 2,
  },
  time: {
    fontSize: 12,
    color: '#888',
    marginTop: 4,
  },
  separator: {
    height: 10,
  },
});
