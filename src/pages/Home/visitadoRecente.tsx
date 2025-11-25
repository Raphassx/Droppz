import React from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  ImageSourcePropType,
  Dimensions,
} from "react-native";

interface Props {
  image: ImageSourcePropType;
}

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export default function VisitadoRecente({ image }: Props) {
  return (
    <View style={styles.containervisitado}>
      <TouchableOpacity style={styles.card} activeOpacity={0.9}>
        {/* IMAGEM LOCAL */}
        <Image source={image} style={styles.productImage} resizeMode="cover" />

        {/* TEXTOS */}
        <View style={styles.infoArea}>
          <Text
            style={styles.productName}
            numberOfLines={2}
            ellipsizeMode="tail"
          >
            Freezer Industrial Horizontal 1 Porta Mid...
          </Text>

          <View style={styles.priceRow}>
            <Text style={styles.priceCurrent}>R$ 1.142</Text>
            <Text style={styles.priceOld}>R$ 1.950</Text>
          </View>
        </View>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  containervisitado: {
    padding: 5,
    top: 10,
  },

  card: {
    flexDirection: "row",
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 18,
    alignItems: "center",
    elevation: 3,
    shadowColor: "#000",
    marginVertical: 5,
    marginHorizontal: 2,
    borderColor: "#eee",
    borderWidth: 1,
    // largura para mostrar 1 card + pedaço do próximo; ajustar conforme necessidade
    maxWidth: Math.round(SCREEN_WIDTH * 0.78),
    marginRight: 14,
  },

  productImage: {
    width: 90,
    height: 90,
    borderRadius: 8,
    marginRight: 12,
    backgroundColor: "#f1f1f1",
    flexShrink: 0, // imagem não encolhe
  },

  infoArea: {
    flex: 1,
    justifyContent: "center",
    // ESSENCIAL: permite que o conteúdo dentro encolha corretamente
    minWidth: 0,
  },

  productName: {
    fontSize: 15,
    fontWeight: "600",
    color: "#333",
    marginBottom: 6,
    // permite quebrar linhas e encolher quando necessário
    flexShrink: 1,
    flexWrap: "wrap",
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
