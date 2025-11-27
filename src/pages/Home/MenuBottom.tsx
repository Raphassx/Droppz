// src/pages/Home/MenuBottom.tsx
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation, NavigationProp, useRoute } from '@react-navigation/native';
import { RootStackParamList } from "../../@types/navigation";

type MenuBottomProps = {
  forceActive?: string;
};

export default function MenuBottom({ forceActive }: MenuBottomProps) {
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();
  const route = useRoute();

  const currentRoute = forceActive || route.name;

  return (
    <View style={styles.wrapper}>
      <View style={styles.bottomNav}>

        {/* INICIO */}
        <TouchableOpacity
          style={styles.navItem}
          onPress={() => {
            if (currentRoute !== "Inicio") {
              navigation.navigate("Inicio");
            }
          }}
        >
          <Ionicons
            name="logo-usd"
            size={32}
            color={currentRoute === "Inicio" ? "#d60000" : "#888"}
          />

          <Text style={[
            styles.navText,
            currentRoute === "Inicio" && styles.navTextActive
          ]}>
            Droppz
          </Text>

          {currentRoute === "Inicio" && <View style={styles.activeBar} />}
        </TouchableOpacity>

        {/* CATEGORY */}
        <TouchableOpacity
          style={styles.navItem}
          onPress={() => navigation.navigate("Categorias")}
        >
          <Ionicons
            name="grid-outline"
            size={24}
            color={currentRoute === "Categorias" ? "#d60000" : "#888"}
          />

          <Text style={[
            styles.navText,
            currentRoute === "Categorias" && styles.navTextActive
          ]}>
            Category
          </Text>

          {currentRoute === "Categorias" && <View style={styles.activeBar} />}
        </TouchableOpacity>

        {/* STORES */}
        <TouchableOpacity
          style={styles.navItem}
          onPress={() => navigation.navigate("Marcas")}
        >
          <Ionicons
            name="storefront-outline"
            size={24}
            color={currentRoute === "Marcas" ? "#d60000" : "#888"}
          />

          <Text style={[
            styles.navText,
            currentRoute === "Marcas" && styles.navTextActive
          ]}>
            Stores
          </Text>

          {currentRoute === "Marcas" && <View style={styles.activeBar} />}
        </TouchableOpacity>

        {/* EXPLORE */}
<TouchableOpacity
  style={styles.navItem}
  onPress={() => navigation.navigate("Explorar")}
>
  <Ionicons
    name="compass-outline"
    size={24}
    color={currentRoute === "Explorar" ? "#d60000" : "#888"}
  />

  <Text
    style={[
      styles.navText,
      currentRoute === "Explorar" && styles.navTextActive
    ]}
  >
    Explore
  </Text>

  {currentRoute === "Explorar" && <View style={styles.activeBar} />}
</TouchableOpacity>


        {/* ALERTS */}
       
        <TouchableOpacity
  style={styles.navItem}
  onPress={() => navigation.navigate("Alerts")}
>
  <Ionicons
    name="flag-outline"
    size={24}
    color={currentRoute === "Alerts" ? "#d60000" : "#888"}
  />

  <Text
    style={[
      styles.navText,
      currentRoute === "Alerts" && styles.navTextActive
    ]}
  >
    Alerts
  </Text>

  {currentRoute === "Alerts" && <View style={styles.activeBar} />}
</TouchableOpacity>

      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    alignItems: 'center',
    backgroundColor: 'transparent',
  },

  bottomNav: {
    width: '95%',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 15,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: '#eee',
    top: 15,

    elevation: 10,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },

    marginBottom: Platform.OS === 'ios' ? 0 : 0,
  },

  navItem: {
    alignItems: 'center',
    justifyContent: 'center',
  },

  navText: {
    color: '#888',
    fontSize: 12,
    marginTop: 3,
  },

  navTextActive: {
    color: '#000',
    fontWeight: '700',
  },

  activeBar: {
    width: 40,
    height: 4,
    backgroundColor: '#d60000',
    marginTop: 4,
    borderRadius: 10,
  },
});
