import React, { useState } from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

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
    title: "Extra Product Example 5",
    price: "R$ 999",
    oldPrice: "R$ 1.500",
  },
];

export default function RelatedMenu() {
  const [showAll, setShowAll] = useState(false);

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

      {productsList.length > 4 && (
        <TouchableOpacity
          style={styles.loadMoreBtn}
          onPress={() => setShowAll(!showAll)}
        >
          <Text style={styles.loadMoreText}>
            {showAll ? 'see less' : 'see more'}{' '}
            <Ionicons
              name={showAll ? 'chevron-up' : 'chevron-down'}
              size={16}
              color="#ff2d2d"
            />
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  relatedBox: { marginTop: 10, backgroundColor: '#fff', borderRadius: 12, padding: 15, borderWidth: 1, borderColor: '#eee' },
  titleWithIcon: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  contentTitle: { fontSize: 16, fontWeight: '700', color: '#ff2d2d' },
  separator: { height: 1, backgroundColor: '#eee', width: '100%', marginBottom: 12, marginTop: 4 },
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
  loadMoreBtn: { marginTop: 10, paddingVertical: 10, borderRadius: 10, alignItems: "center" },
  loadMoreText: { fontSize: 16, color: "#ff2d2d", fontWeight: "700" },
});
