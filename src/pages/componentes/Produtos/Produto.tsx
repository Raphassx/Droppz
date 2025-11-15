import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet, ScrollView, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRoute, useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get("window"); // largura da tela

function ProductExtraSection() {
  const [likes, setLikes] = React.useState(2154);
  const [liked, setLiked] = React.useState(false);
  const [disliked, setDisliked] = React.useState(false);

  return (
    <View style={extraStyles.container}>

     {/* Linha de botões 👍 número 👎 e outros na mesma linha */}
<View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',paddingHorizontal:20 }}>

    <TouchableOpacity style={[extraStyles.iconButton, { marginLeft: 8,borderRadius: 25,
    borderWidth: 1,borderColor: '#ecececff',padding:8,paddingHorizontal:20 }]}>
    <Ionicons name="flag-outline" size={24} color="#555" />
  </TouchableOpacity>


<View style={{flexDirection: 'row',justifyContent: 'space-around', borderRadius: 25,paddingVertical: 10,
    borderWidth: 1,borderColor: '#ecececff', }}>
  {/* 👍 */}
  <TouchableOpacity
    style={extraStyles.iconButtonRound}
    onPress={() => {
      if (!liked) {
        setLikes(likes + 1);
        setLiked(true);
        if (disliked) setDisliked(false);
      } else {
        setLikes(likes - 1);
        setLiked(false);
      }
    }}
  >
    <Ionicons
      name={liked ? "thumbs-up" : "thumbs-up-outline"}
      size={24}
      color={liked ? '#2ecc71' : '#555'}
    />
  </TouchableOpacity>

  {/* Número */}
  <Text style={[extraStyles.likeCount, { marginHorizontal: 8, fontWeight:'bold' }]}>{likes}</Text>

  {/* 👎 */}
  <TouchableOpacity
    style={extraStyles.iconButtonRound}
    onPress={() => {
      setDisliked(!disliked);
      if (liked) setLiked(false);
    }}
  >
    <Ionicons
      name={disliked ? "thumbs-down" : "thumbs-down-outline"}
      size={24}
      color={disliked ? '#ff2d2d' : '#555'}
    />
  </TouchableOpacity>
</View>
  
  <TouchableOpacity style={[extraStyles.iconButton, { marginLeft: 8,borderRadius: 25,
    borderWidth: 1,borderColor: '#ecececff',padding:8,paddingHorizontal:20 }]}>
    <Ionicons name="logo-whatsapp" size={25} color="#2ecc71" />
  </TouchableOpacity>
</View>


      {/* Texto informativo */}
      <Text style={extraStyles.infoText}>
        The price may vary depending on the store's availability.
      </Text>

      {/* Barra inferior de navegação */}
      <View style={extraStyles.tabBar}>
        <TouchableOpacity style={[extraStyles.tabItem, extraStyles.tabActive]}>
          <Ionicons name="information-circle-outline" size={18} color="#ff2d2d" />
          <Text style={[extraStyles.tabText, extraStyles.tabTextActive]}>About</Text>
        </TouchableOpacity>

        <TouchableOpacity style={extraStyles.tabItem}>
          <Ionicons name="stats-chart-outline" size={18} color="#999" />
          <Text style={extraStyles.tabText}>Statistics</Text>
        </TouchableOpacity>

        <TouchableOpacity style={extraStyles.tabItem}>
          <Ionicons name="paper-plane-outline" size={18} color="#999" />
          <Text style={extraStyles.tabText}>Related Offers</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

export default function Produto() {
  const route = useRoute();
  const navigation = useNavigation();
  const { produto } = route.params as any;

  const [currentIndex, setCurrentIndex] = React.useState(0);
  const [progress, setProgress] = React.useState(0.10); 
  const [favorito, setFavorito] = React.useState(false); 

  return (
    <View style={{ flex: 1, backgroundColor: '#fff', paddingTop: 35 }}>

      {/* 🔵 TOPO */}
      <View style={styles.topHeader}>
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

        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <Ionicons name="time-outline" size={18} color="#555" />
          <Text style={styles.timeText}> 4 min</Text>
        </View>
      </View>

      {/* 🔻 CARD PRINCIPAL */}
      <View style={styles.card}>

        <View style={styles.headerRow}>
          <View style={styles.headerInfo}>
            <Text style={styles.store}>Portable electrics</Text>
          </View>

          <Text style={styles.categoryRight}>
            <Ionicons name="trending-down-outline" size={18} color="#000000ff" />
            Lowest price
          </Text>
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

          {/* Botão de favoritar */}
          <TouchableOpacity
            style={[
              styles.heartBtn,
              favorito && { backgroundColor: '#ff2d2d', borderColor: '#ff2d2d' },
            ]}
            onPress={() => setFavorito(!favorito)}
          >
            <Ionicons
              name="heart"
              size={18}
              color={favorito ? "#fff" : "#999"}
            />
          </TouchableOpacity>

          <View style={styles.pageIndicator}>
            <Text style={styles.pageText}>{currentIndex + 1}/3</Text>
          </View>
        </View>

        <View style={styles.lowestRow}>
          <Ionicons name="trending-down-outline" size={18} color="#20c997" />
          <Text style={styles.lowestText}> Lowest price in the last 90 days!</Text>
        </View>

        <View style={styles.progressBarContainer}>
          <LinearGradient
            colors={['#ff6700', '#3b82f6', '#20c997']} 
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.progressFill}
          />

          <View style={[
            styles.progressThumb, 
            { left: `${progress * 100}%` } 
          ]} />
        </View>

        <Text style={styles.title}>{produto.title}</Text>

        <View style={styles.pricesRow}>
          <Text style={styles.price}>R$ {produto.price.toFixed(3)}</Text>

          {produto.oldPrice > 0 && (
            <Text style={styles.oldPrice}>R$ {produto.oldPrice.toFixed(3)}</Text>
          )}
        </View>

        <TouchableOpacity style={styles.btn}>
          <Text style={styles.btnText}>Get Promotion</Text>
        </TouchableOpacity>

        {/* INSERÇÃO DO COMPONENTE EXTRA */}
        <ProductExtraSection />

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

  store: { fontSize: 16, fontWeight: '600' },

  categoryRight: {
    marginLeft: 'auto',
    fontSize: 13,
    color: '#777',
  },

  /* 🎠 Carrossel */
  imageWrapper: {
    marginTop: 10,
    width: width,
    height: 260,
  },

  productImage: {
    width: width,
    height: "100%",
    resizeMode: "contain",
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

  heartBtn: {
    position: 'absolute',
    top: 15,
    right: 15,
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 6,
    borderWidth: 1,
    borderColor: '#ccc',
    justifyContent: 'center',
    alignItems: 'center',
  },

  progressBarContainer: {
    height: 10,
    width: '90%',
    backgroundColor: '#e2e8f0',
    borderRadius: 5,
    overflow: 'hidden',
    alignSelf: 'center',
    marginTop: 8,
    position: 'relative',
  },

  progressFill: {
    width: '100%',
    height: '100%',
    borderRadius: 5,
  },

  progressThumb: {
    position: 'absolute',
    top: -2,
    width: 13,
    height: 13,
    borderRadius: 8.5,
    backgroundColor: '#fff',
    borderWidth: 2,
    borderColor: '#ff2d2d',
    transform: [{ translateX: -8.5 }],
  },
});

const extraStyles = StyleSheet.create({
  container: {
    marginTop: 15,
    paddingHorizontal: 15,
  },

  likeDislikeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 12,
    paddingVertical: 6,
    paddingHorizontal: 15,
    marginBottom: 10,
  },

  iconButtonsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },

  iconButton: {
    padding: 6,
  },

  iconButtonRound: {
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 10,
  },

  likeCount: {
    fontSize: 16,
    fontWeight: '600',
    color: '#555',
  },

  infoText: {
    fontSize: 11,
    color: '#999',
    textAlign: 'center',
    marginBottom: 15,
    marginTop:20,
    
  },

  tabBar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: '#f9f9f9',
    borderRadius: 12,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: '#eee',
  },

  tabItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  tabText: {
    fontSize: 13,
    color: '#999',
    marginLeft: 5,
  },

  tabActive: {
    backgroundColor: '#fff0f0',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },

  tabTextActive: {
    color: '#ff2d2d',
    fontWeight: '700',
  },
});
