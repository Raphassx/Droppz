import React from "react";
import { View, Text, Image, StyleSheet, TouchableOpacity, ImageSourcePropType } from "react-native";

interface Props {
  image: ImageSourcePropType; 
}

export default function VisitadoRecente({ image }: Props) {
  return (
    <TouchableOpacity style={styles.card}>
      {/* IMAGEM LOCAL */}
      <Image source={image} style={styles.productImage} />

      {/* TEXTOS */}
      <View style={styles.infoArea}>
        <Text style={styles.productName} numberOfLines={2}>
          Freezer Industrial Horizontal 1 Porta Mid...
        </Text>

        <View style={styles.priceRow}>
          <Text style={styles.priceCurrent}>R$ 1.142</Text>
          <Text style={styles.priceOld}>R$ 1.950</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    backgroundColor: "#fff",
    padding: 10,
    borderRadius: 12,
    alignItems: "center",
    elevation: 3,
    shadowColor: "#000",
    marginVertical: 8,
    marginHorizontal: 10,
  },

  productImage: {
    width: 85,
    height: 85,
    borderRadius: 8,
    marginRight: 12,
    backgroundColor: "#f1f1f1",
  },

  infoArea: {
    flex: 1,
    justifyContent: "center",
  },

  productName: {
    fontSize: 15,
    fontWeight: "600",
    color: "#333",
    marginBottom: 6,
  },

  priceRow: {
    flexDirection: "row",
    alignItems: "center",
  },

  priceCurrent: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#D70000",
    marginRight: 8,
  },

  priceOld: {
    fontSize: 14,
    color: "#999",
    textDecorationLine: "line-through",
  },
});
