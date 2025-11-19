import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function MenuProdutoInterno() {
  const [aboutOpen, setAboutOpen] = useState(false);
  const [statsOpen, setStatsOpen] = useState(false);
  const [relatedOpen, setRelatedOpen] = useState(false);

  const [seeMore, setSeeMore] = useState(false);
  const [showAll, setShowAll] = useState(false); // NOVO estado para controlar quantos produtos mostrar

  const aboutContent = [
    "Payment method: Cash",
    "Free Shipping Amazon Prime: 30 days FREE",
    "Paying with Subscription: R$ 18.33",
    "3 Units, priced at R$ 6.43 each",
    "Surprising flavor",
    "Natural whitening",
    "Protection against impurities",
    "Volume: 3 units, 90g",
  ];

  // Lista de produtos para Related Offers
  const productsList = [
    {
      img: require("../../assets/geladeiraDroppz.png"),
      title: "Freezer Industrial Horizontal 1 Porta Midea 100L - Cfa10b1",
      price: "R$ 1.142",
      oldPrice: "R$ 1.950",
    },
    {
      img: require("../../assets/geladeiraDroppz.png"),
      title: "Freezer Industrial Horizontal 1 Porta Midea 100L - Cfa10b1",
      price: "R$ 1.142",
      oldPrice: "R$ 1.950",
    },
    {
      img: require("../../assets/geladeiraDroppz.png"),
      title: "Freezer Industrial Horizontal 1 Porta Midea 100L - Cfa10b1",
      price: "R$ 1.142",
      oldPrice: "R$ 1.950",
    },
    {
      img: require("../../assets/geladeiraDroppz.png"),
      title: "Freezer Industrial Horizontal 1 Porta Midea 100L - Cfa10b1",
      price: "R$ 1.142",
      oldPrice: "R$ 1.950",
    },
    {
      img: require("../../assets/geladeiraDroppz.png"),
      title: "Freezer Industrial Horizontal 1 Porta Midea 100L - Cfa10b1",
      price: "R$ 1.142",
      oldPrice: "R$ 1.950",
    },
    {
      img: require("../../assets/geladeiraDroppz.png"),
      title: "Freezer Industrial Horizontal 1 Porta Midea 100L - Cfa10b1",
      price: "R$ 1.142",
      oldPrice: "R$ 1.950",
    },
    {
      img: require("../../assets/geladeiraDroppz.png"),
      title: "Freezer Industrial Horizontal 1 Porta Midea 100L - Cfa10b1",
      price: "R$ 1.142",
      oldPrice: "R$ 1.950",
    },
  ];

  return (
    <View style={styles.container}>

      <Text style={styles.infoText}>
        The price may vary depending on the store's availability.
      </Text>

      {/* MENU */}
      <View style={styles.tabBar}>

        {/* ABOUT */}
        <TouchableOpacity
          style={[styles.tabItem, aboutOpen && styles.tabActive]}
          onPress={() => {
            setAboutOpen(!aboutOpen);
            if (aboutOpen) setSeeMore(false);
          }}
        >
          <Ionicons
            name="information-circle-outline"
            size={18}
            color={aboutOpen ? '#ff2d2d' : '#999'}
          />
          <Text style={[styles.tabText, aboutOpen && styles.tabTextActive]}>
            About
          </Text>
        </TouchableOpacity>

        {/* STATISTICS */}
        <TouchableOpacity
          style={[styles.tabItem, statsOpen && styles.tabActive]}
          onPress={() => setStatsOpen(!statsOpen)}
        >
          <Ionicons
            name="stats-chart-outline"
            size={18}
            color={statsOpen ? '#ff2d2d' : '#999'}
          />
          <Text style={[styles.tabText, statsOpen && styles.tabTextActive]}>
            Statistics
          </Text>
        </TouchableOpacity>

        {/* RELATED OFFERS */}
        <TouchableOpacity
          style={[styles.tabItem, relatedOpen && styles.tabActive]}
          onPress={() => setRelatedOpen(!relatedOpen)}
        >
          <Ionicons
            name="paper-plane-outline"
            size={18}
            color={relatedOpen ? '#ff2d2d' : '#999'}
          />
          <Text style={[styles.tabText, relatedOpen && styles.tabTextActive]}>
            Related Offers
          </Text>
        </TouchableOpacity>

      </View>

      {/* ABOUT BOX */}
      {aboutOpen && (
        <View style={styles.aboutBox}>

          <Text style={styles.contentTitle}>About</Text>
          <View style={styles.separator} />

          {(seeMore ? aboutContent : aboutContent.slice(0, 4)).map((item, i) => (
            <Text key={i} style={styles.aboutText}>{item}</Text>
          ))}

          <TouchableOpacity
            onPress={() => setSeeMore(!seeMore)}
            style={styles.seeMoreBtn}
          >
            <Text style={styles.seeMoreText}>
              {seeMore ? "See less" : "See more"}
            </Text>
            <Ionicons
              name={seeMore ? "chevron-up" : "chevron-down"}
              size={14}
              color="#ff2d2d"
            />
          </TouchableOpacity>
        </View>
      )}

      {/* STATISTICS */}
      {statsOpen && (
        <View style={styles.statsBox}>

          <Text style={styles.contentTitle}>Statistics</Text>
          <View style={styles.separator} />

          <View style={styles.statsRow}>

            <View style={styles.statColumn}>
              <Text style={styles.statTitle}>Views</Text>
              <Text style={styles.statNumber}>32.4K</Text>
            </View>

            <View style={styles.statColumn}>
              <Text style={styles.statTitle}>Views</Text>
              <Text style={styles.statNumber}>32.4K</Text>
            </View>

            <View style={styles.statColumn}>
              <Text style={styles.statTitle}>Views</Text>
              <Text style={styles.statNumber}>32.4K</Text>
            </View>

            <View style={[styles.statColumn, { borderRightWidth: 0 }]}>
              <Text style={styles.statTitle}>Views</Text>
              <Text style={styles.statNumber}>32.4K</Text>
            </View>

          </View>
        </View>
      )}

      {/* RELATED OFFERS — AJUSTADO COM IMAGEM LOCAL + TAMANHO E BOTÃO VER MAIS */}
      {relatedOpen && (
        <View style={styles.relatedBox}>
          
          <View style={styles.titleWithIcon}>
            <Ionicons name="compass-outline" size={18} color="#ff2d2d" />
            <Text style={styles.contentTitle}>Explore + Related Offers</Text>
          </View>
          
          <View style={styles.separator} />

          {(showAll ? productsList : productsList.slice(0, 4)).map((item, i) => (
            <View key={i} style={styles.productCard}>
              <Image source={item.img} style={styles.productImage} />

              <View style={styles.productInfo}>

                {/* LOJA IGUAL À IMAGEM */}
                <View style={styles.storeRow}>
                  <Image
                    source={require("../../assets/bemol-icon.png")}
                    style={styles.storeIcon}
                  />
                  <Text style={styles.storeName}>Bemol Eletrônicos</Text>
                </View>

                <Text style={styles.productTitle}>{item.title}</Text>
                <Text style={styles.productPrice}>{item.price}</Text>
                <Text style={styles.productOldPrice}>{item.oldPrice}</Text>
              </View>

              <View style={styles.likeBadge}>
                <Ionicons name="thumbs-up" size={16} color="#ff2d2d" />
                <Text style={styles.likeNumber}>15</Text>
              </View>

            </View>
          ))}

         {!showAll && productsList.length > 4 && (
  <TouchableOpacity
    style={styles.loadMoreBtn}
    onPress={() => setShowAll(true)}
  >
    <Text style={styles.loadMoreText}>see more <Ionicons
      name="chevron-down"
      size={16}
      color="#ff2d2d"
      style={{ marginLeft: 6 }}
    /></Text>
    
  </TouchableOpacity>
)}


          {/* BOTÃO VOLTAR */}
          {showAll && (
            <TouchableOpacity
              style={styles.loadMoreBtn}
              onPress={() => setShowAll(false)}
            >
              <Text style={styles.loadMoreText}>see less 
                <Ionicons
      name="chevron-up"
      size={16}
      color="#ff2d2d"
      style={{ marginLeft: 8 }}
    />
              </Text>
            </TouchableOpacity>
          )}

        </View>
      )}

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    marginTop: 15,
    paddingHorizontal: 9,
  },

  infoText: {
    fontSize: 11,
    color: '#999',
    textAlign: 'center',
    marginBottom: 15,
    marginTop: 20,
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
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },

  tabText: {
    fontSize: 13,
    color: '#999',
    marginLeft: 5,
  },

  tabActive: {
    backgroundColor: '#ffe5e5',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#ffcccc',
  },

  tabTextActive: {
    color: '#ff2d2d',
    fontWeight: '700',
  },

  contentTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#ff2d2d',
    marginBottom: 0,
  },

  separator: {
    height: 1,
    backgroundColor: '#eee',
    width: '100%',
    marginBottom: 12,
    marginTop: 4,
  },

  /* ABOUT */
  aboutBox: {
    marginTop: 10,
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 15,
    borderWidth: 1,
    borderColor: '#eee',
  },

  aboutText: {
    fontSize: 13,
    marginBottom: 6,
    color: '#555',
  },

  seeMoreBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
    alignSelf: 'flex-start',
  },

  seeMoreText: {
    color: '#ff2d2d',
    fontWeight: '600',
    marginRight: 4,
  },

  /* STATISTICS */
  statsBox: {
    marginTop: 10,
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 15,
    borderWidth: 1,
    borderColor: '#eee',
  },

  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: 10,
  },

  statColumn: {
    flex: 1,
    alignItems: 'center',
    borderRightWidth: 1,
    borderRightColor: '#eee',
  },

  statTitle: {
    fontSize: 14,
    color: '#adadad',
    fontWeight: '400',
  },

  statNumber: {
    fontSize: 18,
    color: '#555',
    marginTop: 4,
    fontWeight: '700',
    paddingBottom: 4,
  },

  /* RELATED BOX */
  relatedBox: {
    marginTop: 10,
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 15,
    borderWidth: 1,
    borderColor: '#eee',
  },

  productCard: {
    flexDirection: 'row',
    backgroundColor: '#ffffffff',
    borderRadius: 12,
    padding: 10,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#ffffffff',
    position: 'relative',
  },

  productImage: {
    width: 75,
    height: 75,
    borderRadius: 8,
    marginRight: 12,
  },

  productInfo: {
    flex: 1,
    justifyContent: 'center',
  },

  productTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: '#444',
    marginBottom: 4,
  },

  productPrice: {
    fontSize: 16,
    fontWeight: '700',
    color: '#ff2d2d',
  },

  productOldPrice: {
    fontSize: 12,
    color: '#999',
    textDecorationLine: 'line-through',
  },

  /* LIKE */
  likeBadge: {
    position: 'absolute',
    top: 8,
    right: 1,
    paddingHorizontal: 5,
    paddingVertical: 3,
    flexDirection: 'row',
    alignItems: 'center',
  },

  likeNumber: {
    color: '#000',
    marginLeft: 4,
    fontSize: 12,
    fontWeight: '600',
  },

  /* STORE INFO (NOVO) */
  storeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },

  storeIcon: {
    width: 16,
    height: 16,
    marginRight: 6,
    borderRadius: 20,
  },

  storeName: {
    fontSize: 12,
    color: '#8a8a8a',
    fontWeight: '500',
  },

  titleWithIcon: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },

  /* BOTÕES VER MAIS / VOLTAR */
  loadMoreBtn: {
    marginTop: 10,
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: "center",
  },

  loadMoreText: {
    fontSize: 16,
    color: "#ff2d2d",
    fontWeight: "700",
  },
});
