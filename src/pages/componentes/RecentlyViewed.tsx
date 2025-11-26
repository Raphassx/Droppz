// 📁 src/components/RecentlyViewed.tsx
import React from "react";
import { View, Text, ScrollView } from "react-native";
import VisitadoRecente from "../Home/visitadoRecente";

export default function RecentlyViewed() {
  return (
    <View style={{ marginTop: 10 }}>
      <Text
        style={{
          fontSize: 25,
          fontWeight: "bold",
          marginLeft: 15,
          color: "#000",
        }}
      >
        Recently viewed
      </Text>

      <Text
        style={{
          fontSize: 15,
          color: "#777",
          marginLeft: 15,
        }}
      >
        Your last views
      </Text>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingLeft: 15, paddingRight: 10 }}
      >
        <VisitadoRecente image={require("../assets/freezer.png")} />
        <VisitadoRecente image={require("../assets/freezer.png")} />
        <VisitadoRecente image={require("../assets/freezer.png")} />
        <VisitadoRecente image={require("../assets/freezer.png")} />
        <VisitadoRecente image={require("../assets/freezer.png")} />
      </ScrollView>
    </View>
  );
}
