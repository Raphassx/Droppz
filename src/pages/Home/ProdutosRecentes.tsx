// 📁 ProdutosRecentes.tsx
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

// IMPORT DO FILTRO
import Filtro from './Filtro';

export default function ProdutosRecentes({ visibleCount = 6 }) {
  const [ordenacao, setOrdenacao] = useState<'recente' | 'antigo'>('recente');
  const [modalVisible, setModalVisible] = useState(false);
  const navigation = useNavigation<any>();

  // ESTADOS DOS FILTROS
  const [priceRange, setPriceRange] = useState<[number, number]>([600, 2900]);
  const [hideClosed, setHideClosed] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('list');

  const [personalizeEnabled, setPersonalizeEnabled] = useState(false);
  const [produtoNome, setProdutoNome] = useState('');
  const [produtoMarca, setProdutoMarca] = useState('');
  const [produtoData, setProdutoData] = useState('');
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [dateTemp, setDateTemp] = useState(new Date());

  // DADOS DE EXEMPLO
  const produtos = [
    {
      id: 1,
      loja: 'Bemol Eletrônicos',
      imagemLoja: require('../assets/bemol-icon.png'),
      imagemProduto: require('../assets/freezer.png'),
      nome: 'Freezer Industrial Horizontal 1 Porta Midea 100L - Cfa10b1',
      marca: 'Midea',
      data: '2025-01-10',
      preco: 'R$ 1.142',
      precoAntigo: 'R$ 1.950',
      tempo: 1,
      fechado: false,
    },
    {
      id: 2,
      loja: 'Magazine Luiza',
      imagemLoja: require('../assets/bemol-icon.png'),
      imagemProduto: require('../assets/freezer.png'),
      nome: 'Smart TV 50” 4K UHD Samsung Crystal com Alexa Built-in',
      marca: 'Samsung',
      data: '2025-02-15',
      preco: 'R$ 2.699',
      precoAntigo: 'R$ 3.299',
      tempo: 2,
      fechado: false,
    },
    {
      id: 3,
      loja: 'Amazon Brasil',
      imagemLoja: require('../assets/bemol-icon.png'),
      imagemProduto: require('../assets/freezer.png'),
      nome: 'Fone de Ouvido Bluetooth JBL Tune 510BT – Preto',
      marca: 'JBL',
      data: '2025-03-01',
      preco: 'R$ 279',
      precoAntigo: 'R$ 349',
      tempo: 3,
      fechado: true,
    },
    {
      id: 4,
      loja: 'Casas Bahia',
      imagemLoja: require('../assets/bemol-icon.png'),
      imagemProduto: require('../assets/freezer.png'),
      nome: 'Geladeira Frost Free Brastemp Duplex 375L – Branco',
      marca: 'Brastemp',
      data: '2025-01-20',
      preco: 'R$ 2.199',
      precoAntigo: 'R$ 2.799',
      tempo: 5,
      fechado: false,
    },
    {
      id: 5,
      loja: 'Casas Bahia',
      imagemLoja: require('../assets/bemol-icon.png'),
      imagemProduto: require('../assets/freezer.png'),
      nome: 'Micro-ondas Electrolux 34L Branco',
      marca: 'Electrolux',
      data: '2025-04-05',
      preco: 'R$ 599',
      precoAntigo: 'R$ 799',
      tempo: 6,
      fechado: false,
    },
    {
      id: 6,
      loja: 'Americanas',
      imagemLoja: require('../assets/bemol-icon.png'),
      imagemProduto: require('../assets/freezer.png'),
      nome: 'Liquidificador Arno Power Mix 800W 5 Velocidades',
      marca: 'Arno',
      data: '2025-05-12',
      preco: 'R$ 189',
      precoAntigo: 'R$ 249',
      tempo: 7,
      fechado: false,
    },
    {
      id: 7,
      loja: 'Carrefour',
      imagemLoja: require('../assets/bemol-icon.png'),
      imagemProduto: require('../assets/freezer.png'),
      nome: 'Fogão 4 bocas Esmaltec com acendimento automático',
      marca: 'Esmaltec',
      data: '2025-06-22',
      preco: 'R$ 999',
      precoAntigo: 'R$ 1.299',
      tempo: 8,
      fechado: true,
    },
    {
      id: 8,
      loja: 'Ponto Frio',
      imagemLoja: require('../assets/bemol-icon.png'),
      imagemProduto: require('../assets/freezer.png'),
      nome: 'Ar Condicionado Split 9000 BTUs Inverter LG Dual Inverter',
      marca: 'LG',
      data: '2025-07-10',
      preco: 'R$ 2.199',
      precoAntigo: 'R$ 2.899',
      tempo: 9,
      fechado: false,
    },
  ];

  // converte "R$ 1.142" → 1142 (número)
  const extrairValor = (precoStr: string) => {
    const cleaned = precoStr.replace(/[R$\s.]/g, '').replace(',', '.');
    return parseFloat(cleaned) || 0;
  };

  // FILTRAGEM
  const produtosFiltrados = produtos.filter((produto) => {
    const preco = extrairValor(produto.preco);
    const dentroDoRange = preco >= priceRange[0] && preco <= priceRange[1];
    const visivel = hideClosed ? !produto.fechado : true;

    let personalizado = true;
    if (personalizeEnabled) {
      if (produtoNome && !produto.nome.toLowerCase().includes(produtoNome.toLowerCase()))
        personalizado = false;
      if (produtoMarca && !produto.marca.toLowerCase().includes(produtoMarca.toLowerCase()))
        personalizado = false;
      if (produtoData && produto.data !== produtoData) personalizado = false;
    }

    return dentroDoRange && visivel && personalizado;
  });

  // ORDENAÇÃO
  const produtosOrdenados = [...produtosFiltrados].sort((a, b) =>
    ordenacao === 'recente' ? a.tempo - b.tempo : b.tempo - a.tempo
  );

  const produtosVisiveis = produtosOrdenados.slice(0, visibleCount);

  // RESET
  const resetFilters = () => {
    setPriceRange([600, 2900]);
    setHideClosed(false);
    setViewMode('list');
    setPersonalizeEnabled(false);
    setProdutoNome('');
    setProdutoMarca('');
    setProdutoData('');
  };

  return (
    <View style={{ flex: 1 }}>
      {/* BARRA DE PERSONALIZAÇÃO */}
      <View style={styles.personalizeBar}>
        <Text style={styles.personalizeText}>Personalize your experience</Text>
        <TouchableOpacity
          style={{ flexDirection: 'row', alignItems: 'center' }}
          onPress={() => setModalVisible(true)}
        >
          <Ionicons name="filter-outline" size={18} color="#555" />
          <Text style={styles.filterText}> Filters</Text>
        </TouchableOpacity>
      </View>

      {/* LISTA/GRID */}
      <ScrollView showsVerticalScrollIndicator={false}>
        {viewMode === 'list' && (
          produtosVisiveis.map((item) => (
            <View key={item.id} style={styles.productCard}>
              <View style={styles.productHeader}>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <Image source={item.imagemLoja} style={styles.IconImage} />
                  <Text style={styles.brand}>{item.loja}</Text>
                </View>
                <Text style={styles.time}>
                  <Ionicons name="timer" size={12} color="#333" /> {item.tempo}h
                </Text>
              </View>

              <View style={styles.productContent}>
                <Image source={item.imagemProduto} style={styles.productImage} />
                <View style={styles.productInfo}>
                  <Text style={styles.lowestPrice}>⬇ LOWEST PRICE</Text>
                  <Text style={styles.productName}>{item.nome}</Text>

                  <View style={styles.priceRow}>
                    <Text style={styles.productPrice}>{item.preco}</Text>
                    <Text style={styles.oldPrice}>{item.precoAntigo}</Text>
                  </View>

                  <View style={styles.footerRow}>
                    <View style={styles.likeSection}>
                      <Ionicons name="thumbs-up-outline" size={18} color="#444" />
                      <Text style={styles.likeText}>2154</Text>
                      <Ionicons name="chatbubble-outline" size={18} color="#444" style={{ marginLeft: 10 }} />
                    </View>

                    <TouchableOpacity
                      style={styles.seeMoreButton}
                      onPress={() =>
                        navigation.navigate('Produto', {
                          produto: {
                            store: item.loja,
                            category: item.marca,
                            title: item.nome,
                            price: extrairValor(item.preco),
                            oldPrice: extrairValor(item.precoAntigo),
                          },
                        })
                      }
                    >
                      <Text style={styles.seeMoreText}>See more ›</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            </View>
          ))
        )}

        {viewMode === 'grid' && (
          <View style={styles.gridContainer}>
            {produtosVisiveis.map((item) => (
              <View key={item.id} style={styles.gridCard}>
                {/* topo: logo da loja + tempo */}
                <View style={styles.gridHeader}>
                  <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <Image source={item.imagemLoja} style={styles.gridLogo} />
                    <Text style={styles.gridBrand} numberOfLines={1}>{item.loja}</Text>
                  </View>
                  <Text style={styles.gridTime}><Ionicons name="timer" size={12} color="#333" /> {item.tempo}h</Text>
                </View>

                {/* imagem */}
                <Image source={item.imagemProduto} style={styles.gridImage} />

                {/* nome */}
                <Text style={styles.gridTitle} numberOfLines={2}>{item.nome}</Text>

                {/* preço */}
                <View style={styles.gridPriceRow}>
                  <Text style={styles.gridPrice}>{item.preco}</Text>
                  <Text style={styles.gridOldPrice}>{item.precoAntigo}</Text>
                </View>

                {/* footer: likes + ver mais */}
                <View style={styles.gridFooter}>
                  <View style={styles.likeSection}>
                    <Ionicons name="thumbs-up-outline" size={16} color="#444" />
                    <Text style={styles.likeText}>2154</Text>
                  </View>

                  <TouchableOpacity
                    style={styles.seeMoreButtonGrid}
                    onPress={() =>
                      navigation.navigate('Produto', {
                        produto: {
                          store: item.loja,
                          category: item.marca,
                          title: item.nome,
                          price: extrairValor(item.preco),
                          oldPrice: extrairValor(item.precoAntigo),
                        },
                      })
                    }
                  >
                    <Text style={styles.seeMoreTextGrid}>See more ›</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </View>
        )}
      </ScrollView>

      {/* MODAL */}
      <Filtro
        modalVisible={modalVisible}
        setModalVisible={setModalVisible}
        priceRange={priceRange}
        setPriceRange={setPriceRange}
        hideClosed={hideClosed}
        setHideClosed={setHideClosed}
        viewMode={viewMode}
        setViewMode={setViewMode}
        personalizeEnabled={personalizeEnabled}
        setPersonalizeEnabled={setPersonalizeEnabled}
        produtoNome={produtoNome}
        setProdutoNome={setProdutoNome}
        produtoMarca={produtoMarca}
        setProdutoMarca={setProdutoMarca}
        produtoData={produtoData}
        setProdutoData={setProdutoData}
        showDatePicker={showDatePicker}
        setShowDatePicker={setShowDatePicker}
        dateTemp={dateTemp}
        setDateTemp={setDateTemp}
        resetFilters={resetFilters}
      />
    </View>
  );
}

// ESTILOS
const styles = StyleSheet.create({
  personalizeBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#f7f8fa',
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    marginTop: 10,
  },
  personalizeText: { color: '#555', fontSize: 14 },
  filterText: { color: '#555', fontSize: 14, fontWeight: '500' },

  // LISTA
  productCard: {
    backgroundColor: '#fff',
    borderRadius: 10,
    marginHorizontal: 15,
    marginTop: 15,
    padding: 12,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  productHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  brand: { color: '#999', fontSize: 13, marginLeft: 6 },
  time: { color: '#aaa', fontSize: 12 },
  productContent: { flexDirection: 'row', alignItems: 'flex-start' },
  productImage: { width: 90, height: 90, resizeMode: 'contain', marginRight: 10 },
  productInfo: { flex: 1 },
  lowestPrice: { color: '#444', fontSize: 11, fontWeight: '600' },
  productName: {
    color: '#222',
    fontSize: 14,
    fontWeight: '500',
    marginTop: 4,
    marginBottom: 4,
  },
  priceRow: { flexDirection: 'row', alignItems: 'center' },
  productPrice: { color: '#d63031', fontSize: 16, fontWeight: 'bold' },
  oldPrice: { color: '#aaa', fontSize: 13, textDecorationLine: 'line-through' },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
  },
  likeSection: { flexDirection: 'row', alignItems: 'center' },
  likeText: { marginLeft: 5, fontSize: 13, color: '#444' },

  seeMoreButton: {
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  seeMoreText: { color: '#111', fontWeight: '500', fontSize: 13 },
  IconImage: { width: 30, height: 35, resizeMode: 'contain' },

  // GRID
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginHorizontal: 15,
    marginTop: 15,
  },
  gridCard: {
    width: '48%',
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 10,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  gridHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  gridLogo: { width: 22, height: 24, resizeMode: 'contain', marginRight: 6 },
  gridBrand: { fontSize: 12, color: '#777', maxWidth: '70%' },
  gridTime: { fontSize: 11, color: '#aaa' },

  gridImage: {
    width: '100%',
    height: 110,
    resizeMode: 'contain',
    marginBottom: 8,
  },

  gridTitle: {
    fontSize: 13,
    fontWeight: '500',
    color: '#333',
    height: 42,
  },

  gridPriceRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-start' },
  gridPrice: { fontSize: 15, fontWeight: '700', color: '#d63031', marginRight: 8 },
  gridOldPrice: { fontSize: 12, color: '#aaa', textDecorationLine: 'line-through' },

  gridFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
  },

  seeMoreButtonGrid: {
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 6,
  },
  seeMoreTextGrid: { color: '#111', fontWeight: '500', fontSize: 12 },
});
