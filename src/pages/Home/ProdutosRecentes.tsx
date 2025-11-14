// 📁 ProdutosRecentes.tsx
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
  Modal,
  Switch,
  TextInput,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Slider from '@react-native-community/slider';
import DateTimePicker from '@react-native-community/datetimepicker';
import { useNavigation } from '@react-navigation/native';

export default function ProdutosRecentes({ visibleCount = 6 }) {
  const [ordenacao, setOrdenacao] = useState<'recente' | 'antigo'>('recente');
  const [modalVisible, setModalVisible] = useState(false);
  const navigation = useNavigation<any>();

  // Estados do filtro modal
  const [priceRange, setPriceRange] = useState<[number, number]>([600, 2900]);
  const [hideClosed, setHideClosed] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('list');

  // Estados do personalize inputs
  const [personalizeEnabled, setPersonalizeEnabled] = useState(false);
  const [produtoNome, setProdutoNome] = useState('');
  const [produtoMarca, setProdutoMarca] = useState('');
  const [produtoData, setProdutoData] = useState(''); // string yyyy-mm-dd
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [dateTemp, setDateTemp] = useState(new Date());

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

  // ✅ Corrige "R$ 1.142" → 1142 corretamente
  const extrairValor = (precoStr: string) => {
    const cleaned = precoStr.replace(/[R$\s.]/g, '').replace(',', '.');
    return parseFloat(cleaned) || 0;
  };

  // Filtra produtos
  const produtosFiltrados = produtos.filter((produto) => {
    const precoNum = extrairValor(produto.preco);
    const dentroDoRange = precoNum >= priceRange[0] && precoNum <= priceRange[1];
    const visivelPorStatus = hideClosed ? !produto.fechado : true;

    let personalizado = true;
    if (personalizeEnabled) {
      if (produtoNome && !produto.nome.toLowerCase().includes(produtoNome.toLowerCase()))
        personalizado = false;
      if (produtoMarca && !produto.marca.toLowerCase().includes(produtoMarca.toLowerCase()))
        personalizado = false;
      if (produtoData && produto.data !== produtoData) personalizado = false;
    }

    return dentroDoRange && visivelPorStatus && personalizado;
  });

  // Ordena produtos filtrados
  const produtosOrdenados = [...produtosFiltrados].sort((a, b) =>
    ordenacao === 'recente' ? a.tempo - b.tempo : b.tempo - a.tempo
  );

  const produtosVisiveis = produtosOrdenados.slice(0, visibleCount);

  const resetFilters = () => {
    setPriceRange([600, 2900]);
    setHideClosed(false);
    setViewMode('list');
    setPersonalizeEnabled(false);
    setProdutoNome('');
    setProdutoMarca('');
    setProdutoData('');
  };

  // ------------------ HANDLER DATE ------------------
  const onChangeDate = (event: any, selectedDate?: Date) => {
    setShowDatePicker(Platform.OS === 'ios');
    if (selectedDate) {
      setDateTemp(selectedDate);
      const formatted = selectedDate.toISOString().split('T')[0]; // yyyy-mm-dd
      setProdutoData(formatted);
    }
  };

  return (
    <View style={{ flex: 1 }}>
      {/* -------------------- PERSONALIZE BAR -------------------- */}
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

      {/* -------------------- LISTA DE PRODUTOS -------------------- */}
      <ScrollView showsVerticalScrollIndicator={false}>
        {produtosVisiveis.map((item) => (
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
                  <Text style={styles.oldPrice}> {item.precoAntigo}</Text>
                </View>
                <View style={styles.footerRow}>
                  <View style={styles.likeSection}>
                    <Ionicons name="thumbs-up-outline" size={18} color="#444" />
                    <Text style={styles.likeText}>2154</Text>
                    <Ionicons
                      name="chatbubble-outline"
                      size={18}
                      color="#444"
                      style={{ marginLeft: 10 }}
                    />
                  </View>
                <TouchableOpacity
  style={styles.seeMoreButton}
  onPress={() =>
    navigation.navigate("Produto", {
      produto: {
        store: item.loja,
        category: item.marca,
        title: item.nome,
        price: parseFloat(item.preco.replace(/[R$\s.]/g, "").replace(",", ".")),
        oldPrice: parseFloat(item.precoAntigo.replace(/[R$\s.]/g, "").replace(",", ".")),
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
        ))}
      </ScrollView>

      {/* -------------------- MODAL -------------------- */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalBackground}>
          <View style={styles.modalContainer}>
            {/* HEADER */}
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Filters</Text>
              <TouchableOpacity onPress={resetFilters}>
                <Text style={styles.clearText}>Clear</Text>
              </TouchableOpacity>
            </View>

            {/* CONTEÚDO */}
            <ScrollView showsVerticalScrollIndicator={false}>
              {/* PRICE RANGE */}
              <Text style={styles.sectionTitle}>Price</Text>
              <View style={styles.priceLabels}>
                <Text>R$ 0</Text>
                <Text>R${priceRange[0]}</Text>
                <Text>R${priceRange[1]}</Text>
                <Text>R$ 4.000</Text>
              </View>

              <View style={{ marginHorizontal: 10 }}>
                <Slider
                  minimumValue={0}
                  maximumValue={4000}
                  step={10}
                  value={priceRange[0]}
                  onValueChange={(val) => {
                    if (val <= priceRange[1]) setPriceRange([val, priceRange[1]]);
                  }}
                  minimumTrackTintColor="#E74C3C"
                  maximumTrackTintColor="#ccc"
                />
                <Slider
                  minimumValue={0}
                  maximumValue={4000}
                  step={10}
                  value={priceRange[1]}
                  onValueChange={(val) => {
                    if (val >= priceRange[0]) setPriceRange([priceRange[0], val]);
                  }}
                  minimumTrackTintColor="#E74C3C"
                  maximumTrackTintColor="#ccc"
                />
              </View>

              {/* EXHIBITION */}
              <Text style={styles.sectionTitle}>Exhibition</Text>
              <View style={styles.viewModeRow}>
                <TouchableOpacity
                  style={[
                    styles.viewModeButton,
                    viewMode === 'list' && styles.viewModeActive,
                  ]}
                  onPress={() => setViewMode('list')}
                >
                  <Ionicons
                    name="list"
                    size={24}
                    color={viewMode === 'list' ? '#E74C3C' : '#888'}
                  />
                </TouchableOpacity>
                <TouchableOpacity
                  style={[
                    styles.viewModeButton,
                    viewMode === 'grid' && styles.viewModeActive,
                  ]}
                  onPress={() => setViewMode('grid')}
                >
                  <Ionicons
                    name="grid"
                    size={24}
                    color={viewMode === 'grid' ? '#E74C3C' : '#888'}
                  />
                </TouchableOpacity>
              </View>

              {/* HIDE CLOSED */}
              <View style={styles.switchRow}>
                <Text style={styles.switchLabel}>Hide closed</Text>
                <Switch
                  value={hideClosed}
                  onValueChange={setHideClosed}
                  trackColor={{ false: '#ccc', true: '#E74C3C' }}
                  thumbColor="#fff"
                />
              </View>

              {/* PERSONALIZE YOUR EXPERIENCE */}
              <View style={styles.switchRow}>
                <Text style={styles.switchLabel}>Personalize your experience</Text>
                <Switch
                  value={personalizeEnabled}
                  onValueChange={setPersonalizeEnabled}
                  trackColor={{ false: '#ccc', true: '#E74C3C' }}
                  thumbColor="#fff"
                />
              </View>

              {/* INPUTS PERSONALIZE */}
              {personalizeEnabled && (
                <View style={{ marginTop: 10 }}>
                  {/* Nome do Produto */}
                  <Text style={styles.sectionTitle}>Product Name</Text>
                  <TextInput
                    style={styles.input}
                    placeholder="Enter product name"
                    value={produtoNome}
                    onChangeText={setProdutoNome}
                  />

                  {/* Marca */}
                  <Text style={styles.sectionTitle}>Brand</Text>
                  <TextInput
                    style={styles.input}
                    placeholder="Enter brand"
                    value={produtoMarca}
                    onChangeText={setProdutoMarca}
                  />

                  {/* Data com ícone */}
                  <Text style={styles.sectionTitle}>Date</Text>
                  <View style={styles.dateRow}>
                    <TouchableOpacity
                      style={styles.calendarButton}
                      onPress={() => setShowDatePicker(true)}
                    >
                      <Ionicons name="calendar-outline" size={22} color="#E74C3C" />
                    </TouchableOpacity>

                    {produtoData ? (
                      <Text style={styles.dateText}>{produtoData}</Text>
                    ) : (
                      <Text style={styles.datePlaceholder}>Select a date</Text>
                    )}
                  </View>

                  {showDatePicker && (
                    <DateTimePicker
                      value={dateTemp}
                      mode="date"
                      display="default"
                      onChange={onChangeDate}
                      maximumDate={new Date(2030, 11, 31)}
                      minimumDate={new Date(2000, 0, 1)}
                    />
                  )}
                </View>
              )}
            </ScrollView>

            {/* BOTÃO FECHAR */}
            <TouchableOpacity
              style={styles.closeButton}
              onPress={() => setModalVisible(false)}
            >
              <Text style={styles.closeButtonText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

// ⬇️ Estilos completos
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
  modalBackground: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    width: '92%',
    height: '85%',
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  modalTitle: { fontSize: 20, fontWeight: '700' },
  clearText: { color: '#E74C3C', fontWeight: '600' },
  sectionTitle: {
    fontWeight: '600',
    fontSize: 16,
    marginTop: 15,
    marginBottom: 5,
  },
  priceLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  viewModeRow: { flexDirection: 'row', marginVertical: 8 },
  viewModeButton: {
    flex: 1,
    alignItems: 'center',
    padding: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ccc',
    marginHorizontal: 5,
  },
  viewModeActive: { borderColor: '#E74C3C', backgroundColor: '#fdecea' },
  switchRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 12,
  },
  switchLabel: { fontSize: 15, color: '#333' },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 10,
    marginBottom: 12,
    color: '#333',
  },
  closeButton: {
    backgroundColor: '#E74C3C',
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
    marginTop: 10,
  },
  closeButtonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
  // novos estilos da data
  dateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  calendarButton: {
    backgroundColor: '#f9f9f9',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  dateText: {
    fontSize: 14,
    color: '#333',
    fontWeight: '500',
  },
  datePlaceholder: {
    fontSize: 14,
    color: '#aaa',
    fontStyle: 'italic',
  },
});
