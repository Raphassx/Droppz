import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function RelatedMenu() {
  const [showAll, setShowAll] = useState(false);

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
  ];

  return (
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
          <Text style={styles.loadMoreText}>
            see more <Ionicons
              name="chevron-down"
              size={16}
              color="#ff2d2d"
              style={{ marginLeft: 6 }}
            />
          </Text>
        </TouchableOpacity>
      )}

      {showAll && (
        <TouchableOpacity
          style={styles.loadMoreBtn}
          onPress={() => setShowAll(false)}
        >
          <Text style={styles.loadMoreText}>
            see less <Ionicons
              name="chevron-up"
              size={16}
              color="#ff2d2d"
              style={{ marginLeft: 8 }}
            />
          </Text>
        </TouchableOpacity>
      )}

    </View>
  );
}

const styles = StyleSheet.create({
  contentTitle: { fontSize: 16, fontWeight: '700', color: '#ff2d2d', marginBottom: 0 },
  separator: { height: 1, backgroundColor: '#eee', width: '100%', marginBottom: 12, marginTop: 4 },
  relatedBox: { marginTop: 10, backgroundColor: '#fff', borderRadius: 12, padding: 15, borderWidth: 1, borderColor: '#eee' },
  productCard: { flexDirection: 'row', backgroundColor: '#fff', borderRadius: 12, padding: 10, marginBottom: 12, borderWidth: 1, borderColor: '#fff', position: 'relative' },
  productImage: { width: 75, height: 75, borderRadius: 8, marginRight: 12 },
  productInfo: { flex: 1, justifyContent: 'center' },
  productTitle: { fontSize: 13, fontWeight: '600', color: '#444', marginBottom: 4 },
  productPrice: { fontSize: 16, fontWeight: '700', color: '#ff2d2d' },
  productOldPrice: { fontSize: 12, color: '#999', textDecorationLine: 'line-through' },
  likeBadge: { position: 'absolute', top: 8, right: 1, paddingHorizontal: 5, paddingVertical: 3, flexDirection: 'row', alignItems: 'center' },
  likeNumber: { color: '#000', marginLeft: 4, fontSize: 12, fontWeight: '600' },
  storeRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 4 },
  storeIcon: { width: 16, height: 16, marginRight: 6, borderRadius: 20 },
  storeName: { fontSize: 12, color: '#8a8a8a', fontWeight: '500' },
  titleWithIcon: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  loadMoreBtn: { marginTop: 10, paddingVertical: 10, borderRadius: 10, alignItems: "center" },
  loadMoreText: { fontSize: 16, color: "#ff2d2d", fontWeight: "700" },
});
