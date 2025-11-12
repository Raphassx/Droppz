// src/pages/Home/Favoritos.tsx
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

export default function Favoritos() {
  const navigation = useNavigation<any>();
  const [favoritos, setFavoritos] = useState([
    {
      id: 1,
      loja: 'Bemol Eletrônicos',
      imagemLoja: require('../assets/bemol-icon.png'),
      produto: 'Freezer Industrial Horizontal 1 Porta Midea 100L - Cfa10b1',
      imagemProduto: require('../assets/freezer.png'),
      precoAtual: 'R$ 1.142',
      precoAntigo: 'R$ 1.950',
      tempo: '1 month ago',
      favorito: true,
    },
    {
      id: 2,
      loja: 'Bemol Eletrônicos',
      imagemLoja: require('../assets/bemol-icon.png'),
      produto: 'Freezer Industrial Horizontal 1 Porta Midea 100L - Cfa10b1',
      imagemProduto: require('../assets/freezer.png'),
      precoAtual: 'R$ 1.142',
      precoAntigo: 'R$ 1.950',
      tempo: '1 month ago',
      favorito: true,
    },
    {
      id: 3,
      loja: 'Bemol Eletrônicos',
      imagemLoja: require('../assets/bemol-icon.png'),
      produto: 'Freezer Industrial Horizontal 1 Porta Midea 100L - Cfa10b1',
      imagemProduto: require('../assets/freezer.png'),
      precoAtual: 'R$ 1.142',
      precoAntigo: 'R$ 1.950',
      tempo: '1 month ago',
      favorito: true,
    },
    {
      id: 4,
      loja: 'Bemol Eletrônicos',
      imagemLoja: require('../assets/bemol-icon.png'),
      produto: 'Freezer Industrial Horizontal 1 Porta Midea 100L - Cfa10b1',
      imagemProduto: require('../assets/freezer.png'),
      precoAtual: 'R$ 1.142',
      precoAntigo: 'R$ 1.950',
      tempo: '1 month ago',
      favorito: false,
    },
  ]);

  const toggleFavorito = (id: number) => {
    setFavoritos((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, favorito: !item.favorito } : item
      )
    );
  };

  return (
    <View style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={{   borderRadius: 10,
    backgroundColor: '#ffffffff', padding:8, borderColor:'#eee', borderWidth:1}}>
          <Ionicons name="chevron-back" size={24} color="#111"  />
        </TouchableOpacity> 
        <Text style={styles.headerTitle}>Favorites</Text>
        <View style={{ width: 24 }} /> {/* espaçamento simétrico */}
      </View>

      {/* LISTA */}
      <FlatList
        data={favoritos}
        keyExtractor={(item) => item.id.toString()}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <View style={styles.cardWrapper}>
            <View style={styles.card}>
              {/* Imagem do produto */}
              <Image source={item.imagemProduto} style={styles.productImage} />

              {/* Texto e loja */}
              <View style={styles.infoContainer}>
                <View style={styles.lojaContainer}>
                  <Image source={item.imagemLoja} style={styles.lojaImagem} />
                  <View>
                    <Text style={styles.lojaNome}>{item.loja}</Text>
                    <Text style={styles.tempo}>{item.tempo}</Text>
                  </View>
                </View>

                <Text style={styles.produtoNome}>{item.produto}</Text>

                {/* Preço */}
                <View style={styles.priceContainer}>
                  <Text style={styles.precoAtual}>{item.precoAtual}</Text>
                  <Text style={styles.precoAntigo}>{item.precoAntigo}</Text>
                </View>
              </View>

              {/* Ícone de favorito */}
              <TouchableOpacity
                style={[
                  styles.heartButton,
                  {
                    backgroundColor: item.favorito ? '#E74C3C' : '#e7e7e7ff',
                  },
                ]}
                onPress={() => toggleFavorito(item.id)}
              >
                <Ionicons
                  name={item.favorito ? 'heart' : 'heart-outline'}
                  size={18}
                  color="#FFF"
                />
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: 45,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    marginBottom: 10,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111',
  },
  cardWrapper: {
    backgroundColor: '#f1f1f163', // leve cinza separando grupos
    marginBottom: 8,
    borderRadius: 10,
    marginHorizontal: 10,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 10,
  },
  productImage: {
    width: 70,
    height: 70,
    resizeMode: 'contain',
    marginRight: 10,
  },
  infoContainer: {
    flex: 1,
  },
  lojaContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 2,
  },
  lojaImagem: {
    width: 16,
    height: 16,
    borderRadius: 8,
    marginRight: 4,
  },
  lojaNome: {
    fontSize: 12,
    color: '#333',
    fontWeight: '600',
  },
  tempo: {
    fontSize: 11,
    color: '#888',
  },
  produtoNome: {
    fontSize: 13,
    color: '#111',
    marginTop: 3,
    marginBottom: 3,
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  precoAtual: {
    fontSize: 17,
    fontWeight: '700',
    color: '#E74C3C',
    marginRight: 8,
  },
  precoAntigo: {
    fontSize: 13,
    color: '#999',
    textDecorationLine: 'line-through',
  },
  heartButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
