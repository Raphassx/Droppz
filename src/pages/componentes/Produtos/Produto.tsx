import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet, ScrollView, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRoute, useNavigation } from '@react-navigation/native';

const { width } = Dimensions.get("window"); // largura da tela

export default function Produto() {
  const route = useRoute();
  const navigation = useNavigation();
  const { produto } = route.params as any;

  const [currentIndex, setCurrentIndex] = React.useState(0);

  return (
    <View style={{ flex: 1, backgroundColor: '#fff', paddingTop: 35 }}>

      {/* 🔵 TOPO (NOVO) */}
      <View style={styles.topHeader}>
        {/* Botão voltar */}
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={{
            borderRadius: 10,
            backgroundColor: '#ffffff',
            padding: 8,
            borderColor: '#eee',
            borderWidth: 1
          }}
        >
          <Ionicons name="chevron-back" size={26} color="#222" />
        </TouchableOpacity>

        {/* Loja + promoção */}
        <View style={styles.headerCenter}>
          <Image
            source={require('../../assets/bemol-icon.png')}
            style={styles.storeLogo}
          />

          <View style={{ marginLeft: 8 }}>
            <Text style={styles.promoLabel}>Store promotion</Text>

            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Text style={styles.storeName}>{produto.store}</Text>
              <Ionicons
                name="checkmark-circle"
                size={14}
                color="#2ecc71"
                style={{ marginLeft: 4 }}
              />
            </View>
          </View>
        </View>

        {/* Tempo */}
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <Ionicons name="time-outline" size={18} color="#555" />
          <Text style={styles.timeText}> 4 min</Text>
        </View>
      </View>

      {/* 🔻 CARD PRINCIPAL */}
      <View style={styles.card}>

        {/* Header loja */}
        <View style={styles.headerRow}>
          <Ionicons name="pricetag-outline" size={16} color="#3b82f6" />

          <View style={styles.headerInfo}>
            <Text style={styles.store}>{produto.store}</Text>
            <Text style={styles.time}> • 4 min</Text>
          </View>

          <Text style={styles.categoryRight}>{produto.category}</Text>
        </View>

        {/* 🎠 Carrossel de Imagens */}
        <View style={styles.imageWrapper}>
          <ScrollView
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onScroll={(e) => {
              const scrollX = e.nativeEvent.contentOffset.x;
              const index = Math.round(scrollX / width);
              setCurrentIndex(index);
            }}
            scrollEventThrottle={16}
            style={{ width }}
          >
            <Image
              style={styles.productImage}
              source={require('../../assets/geladeiraDroppz.png')}
            />
             <Image
              style={styles.productImage}
              source={require('../../assets/geladeiraDroppzDentro.png')}
            />

            <Image
              style={styles.productImage}
              source={require('../../assets/geladeiraDroppzAtras.png')}
            />
          </ScrollView>

          <TouchableOpacity style={styles.heartBtn}>
            <Ionicons name="heart-outline" size={22} color="#999" />
          </TouchableOpacity>

          <View style={styles.pageIndicator}>
            <Text style={styles.pageText}>{currentIndex + 1}/2</Text>
          </View>
        </View>

        {/* Lowest Price */}
        <View style={styles.lowestRow}>
          <Ionicons name="trending-down-outline" size={18} color="#20c997" />
          <Text style={styles.lowestText}> Lowest price in the last 90 days!</Text>
        </View>

        {/* Barra de progresso */}
        <View style={styles.progressBarContainer}>
          <View style={styles.progressFill} />
        </View>

        {/* Nome */}
        <Text style={styles.title}>{produto.title}</Text>

        {/* Preços */}
        <View style={styles.pricesRow}>
          <Text style={styles.price}>R$ {produto.price.toFixed(3)}</Text>

          {produto.oldPrice > 0 && (
            <Text style={styles.oldPrice}>R$ {produto.oldPrice.toFixed(3)}</Text>
          )}
        </View>

        {/* Botão */}
        <TouchableOpacity style={styles.btn}>
          <Text style={styles.btnText}>Get Promotion</Text>
        </TouchableOpacity>

      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  /* 🔵 TOPO NOVO */
  topHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    paddingVertical: 12,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    marginBottom: 5,
  },

  headerCenter: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  storeLogo: {
    width: 32,
    height: 32,
    borderRadius: 16,
    resizeMode: 'contain',
  },

  promoLabel: {
    fontSize: 11,
    color: '#888',
  },

  storeName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#222',
  },

  timeText: {
    fontSize: 13,
    color: '#555',
  },

  /* CARD */
  card: {
    backgroundColor: '#fff',
    paddingBottom: 20,
    borderRadius: 12,
    marginVertical: 15,
    overflow: 'hidden',
  },

  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingTop: 10,
  },

  headerInfo: { flexDirection: 'row', marginLeft: 5 },

  store: { fontSize: 13, fontWeight: '600' },

  time: { fontSize: 12, color: '#555' },

  categoryRight: {
    marginLeft: 'auto',
    fontSize: 12,
    color: '#777',
  },

  /* 🎠 Carrossel */
  imageWrapper: {
    marginTop: 10,
    width: width,       // largura da tela
    height: 260,        // altura fixa
  },

  productImage: {
    width: width,       // largura da tela
    height: "100%",
    resizeMode: "contain",
  },

  heartBtn: {
    position: 'absolute',
    top: 15,
    right: 15,
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 4,
  },

  pageIndicator: {
    position: 'absolute',
    bottom: 10,
    right: 15,
    backgroundColor: 'rgba(0,0,0,0.2)',
    borderRadius: 10,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },

  pageText: { color: '#fff', fontSize: 12 },

  lowestRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    marginTop: 10,
  },

  lowestText: { fontSize: 13, color: '#555' },

  progressBarContainer: {
    height: 5,
    width: '90%',
    backgroundColor: '#e2e8f0',
    borderRadius: 5,
    overflow: 'hidden',
    alignSelf: 'center',
    marginTop: 8,
  },

  progressFill: {
    width: '65%',
    height: '100%',
    backgroundColor: '#ff6700',
  },

  title: {
    fontSize: 15,
    fontWeight: '600',
    paddingHorizontal: 15,
    marginTop: 10,
  },

  pricesRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    marginTop: 5,
  },

  price: { fontSize: 22, fontWeight: 'bold', color: 'red' },

  oldPrice: {
    marginLeft: 10,
    fontSize: 16,
    textDecorationLine: 'line-through',
    color: '#777',
  },

  btn: {
    backgroundColor: '#ff2d2d',
    width: '90%',
    alignSelf: 'center',
    paddingVertical: 12,
    borderRadius: 10,
    marginTop: 10,
  },

  btnText: {
    textAlign: 'center',
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
  },
});
