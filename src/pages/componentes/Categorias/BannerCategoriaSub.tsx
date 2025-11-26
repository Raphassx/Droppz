import React from "react";
import { View, ScrollView, Image, StyleSheet } from "react-native";

export default function BannerCategoriaSub() {
  return (
    <View style={{ marginBottom: 20 }}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
      >
        <Image
          source={require("../../assets/bannerCategorias.png")}
          style={styles.banner}
          resizeMode="cover"
        />

        <Image
          source={require("../../assets/bannerCategorias2.png")}
          style={[styles.banner, { marginLeft: 12 }]}
          resizeMode="cover"
        />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  banner: {
    width: 300,
    height: 140,
    borderRadius: 12,
  },
});
