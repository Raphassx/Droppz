// src/pages/Home/MenuBottom.tsx
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Platform
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation, NavigationProp } from '@react-navigation/native';

// TIPAGEM DA NAVEGAÇÃO (impede erro do TypeScript)
type RootStackParamList = {
  Home: undefined;
  Categorias: undefined;
};

export default function MenuBottom() {
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();

  return (
    <View style={styles.wrapper}>
      <View style={styles.bottomNav}>

        {/* HOME */}
        <TouchableOpacity
          style={styles.navItem}
          onPress={() => navigation.navigate("Home")}
        >
          <Ionicons name="home" size={24} color="#00b3b3" />
          <Text style={styles.navTextActive}>Home</Text>
        </TouchableOpacity>

        {/* CATEGORY – FUNCIONANDO */}
        <TouchableOpacity
          style={styles.navItem}
          onPress={() => navigation.navigate("Categorias")}
        >
          <Ionicons name="grid-outline" size={24} color="#888" />
          <Text style={styles.navText}>Category</Text>
        </TouchableOpacity>

        {/* STORES */}
        <TouchableOpacity style={styles.navItem}>
          <Ionicons name="storefront-outline" size={24} color="#888" />
          <Text style={styles.navText}>Stores</Text>
        </TouchableOpacity>

        {/* EXPLORE */}
        <TouchableOpacity style={styles.navItem}>
          <Ionicons name="compass-outline" size={24} color="#888" />
          <Text style={styles.navText}>Explore</Text>
        </TouchableOpacity>

        {/* FAVORITES */}
        <TouchableOpacity style={styles.navItem}>
          <Ionicons name="heart-outline" size={24} color="#888" />
          <Text style={styles.navText}>Favorites</Text>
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
    paddingVertical: 15,
    borderTopWidth: 1,
    borderTopColor: '#eee',
    top: 15,

    // Sombras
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
  },
  navTextActive: {
    color: '#00b3b3',
    fontSize: 12,
    fontWeight: 'bold',
  },
});
