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

// Função para extrair valor numérico do preço
const extrairValor = (preco: string) => {
  const numero = parseFloat(
    preco.replace('R$', '').replace('.', '').replace(',', '.').trim()
  );
  return isNaN(numero) ? 0 : numero;
};

export default function ProdutosRecentes({ visibleCount = 6, activeMenu }) {
  const [modalVisible, setModalVisible] = useState(false);
  const [switchValue, setSwitchValue] = useState(false);
  const [sliderValue, setSliderValue] = useState(50);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);

  const produtos = [
    {
      id: 1,
      titulo: 'Smartwatch Y10 Pro Max',
      preco: 'R$ 79,90',
      tempo: 4,
      data: '2025-01-05',
      imagem: require('../../../assets/produtos/smartwatch.png'),
    },
    {
      id: 2,
      titulo: 'Fone Bluetooth TWS X8',
      preco: 'R$ 29,90',
      tempo: 8,
      data: '2025-01-03',
      imagem: require('../../../assets/produtos/fone.png'),
    },
    {
      id: 3,
      titulo: 'Carregador Turbo 20W',
      preco: 'R$ 18,90',
      tempo: 15,
      data: '2025-01-02',
      imagem: require('../../../assets/produtos/carregador.png'),
    },
    {
      id: 4,
      titulo: 'Caixa de Som Bluetooth',
      preco: 'R$ 59,90',
      tempo: 20,
      data: '2024-12-30',
      imagem: require('../../../assets/produtos/caixa.png'),
    },
    {
      id: 5,
      titulo: 'Maquina de Cortar Cabelo',
      preco: 'R$ 39,90',
      tempo: 28,
      data: '2024-12-28',
      imagem: require('../../../assets/produtos/cortador.png'),
    },
    {
      id: 6,
      titulo: 'Ventilador Turbo 40cm',
      preco: 'R$ 89,90',
      tempo: 35,
      data: '2024-12-25',
      imagem: require('../../../assets/produtos/ventilador.png'),
    },
  ];

  // ------------------------------
  // NOVA LÓGICA — AJUSTADA AO MENU
  // ------------------------------

  let produtosFiltrados = [...produtos];

  // Aplicar efeitos do menu principal
  switch (activeMenu) {
    case 'alerts':
      produtosFiltrados.sort((a, b) => a.tempo - b.tempo);
      break;

    case 'hots':
      produtosFiltrados = produtosFiltrados.reverse();
      break;

    case 'news':
      produtosFiltrados.sort(
        (a, b) => new Date(b.data).getTime() - new Date(a.data).getTime()
      );
      break;

    case 'lowprice':
      produtosFiltrados.sort(
        (a, b) => extrairValor(a.preco) - extrairValor(b.preco)
      );
      break;

    case 'liked':
      produtosFiltrados.sort((a, b) => b.tempo - a.tempo);
      break;
  }

  const produtosVisiveis = produtosFiltrados.slice(0, visibleCount);

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Recent Products</Text>

      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {produtosVisiveis.map((item) => (
          <TouchableOpacity key={item.id} style={styles.card}>
            <Image source={item.imagem} style={styles.imagem} />

            <Text style={styles.nome}>{item.titulo}</Text>

            <Text style={styles.preco}>{item.preco}</Text>

            <View style={styles.tempoContainer}>
              <Ionicons name="time-outline" size={14} color="#444" />
              <Text style={styles.tempo}>{item.tempo} minutes ago</Text>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 10,
    marginLeft: 10,
  },
  titulo: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 10,
    color: '#000',
  },
  card: {
    width: 160,
    backgroundColor: '#fff',
    padding: 10,
    borderRadius: 12,
    marginRight: 12,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  imagem: {
    width: '100%',
    height: 110,
    resizeMode: 'contain',
  },
  nome: {
    fontSize: 14,
    marginTop: 6,
    fontWeight: '500',
    color: '#333',
  },
  preco: {
    fontSize: 15,
    marginTop: 4,
    fontWeight: '700',
    color: '#00D8B6',
  },
  tempoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  tempo: {
    marginLeft: 4,
    fontSize: 12,
    color: '#555',
  },
});
