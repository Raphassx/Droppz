// src/pages/Home/TopoHome.tsx
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import MenuLateral from './menuLateral'; // 👈 importe seu menu

export default function TopoHome() {
  const [menuVisible, setMenuVisible] = useState(false); // controle do modal

  return (
    <>
      {/* -------------------- MENU LATERAL -------------------- */}
      <MenuLateral visible={menuVisible} onClose={() => setMenuVisible(false)} />

      {/* -------------------- HEADER -------------------- */}
      <View style={styles.header}>
        {/* Botão de Menu */}
        <TouchableOpacity onPress={() => setMenuVisible(true)} style={styles.menuButton}>
          <Ionicons name="menu" size={26} color="#333" />
        </TouchableOpacity>

        {/* Logo + texto */}
        <View style={styles.headerLeft}>
          <Image
            source={require('../assets/simboloDroppz.png')}
            style={styles.logo}
          />
          <View style={styles.textContainer}>
            <Text style={styles.hello}>Hello, Rafael Souza</Text>
            <Text style={styles.subtitle}>When the price drops, you win.</Text>
          </View>
        </View>

        {/* Notificação */}
        <View style={styles.headerRight}>
          <TouchableOpacity style={styles.notificationIcon}>
            <Ionicons name="notifications-outline" size={22} color="#333" />
            <View style={styles.badge}>
              <Text style={styles.badgeText}>9</Text>
            </View>
          </TouchableOpacity>
        </View>
      </View>

      {/* -------------------- SEARCH BAR -------------------- */}
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="What are you looking for?"
          placeholderTextColor="#999"
        />
        <Ionicons name="search" size={20} color="#555" style={styles.searchIcon} />
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    top: 6,
  },
  menuButton: {
    marginRight: 10,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  logo: {
    width: 35,
    height: 35,
    borderRadius: 8,
    marginRight: 8,
  },
  textContainer: { flexShrink: 1 },
  hello: { fontSize: 14, fontWeight: '600', color: '#111' },
  subtitle: { fontSize: 12, color: '#777' },
  headerRight: { flexDirection: 'row', alignItems: 'center' },
  notificationIcon: { marginRight: 12, position: 'relative' },
  badge: {
    backgroundColor: 'red',
    width: 15,
    height: 15,
    borderRadius: 8,
    position: 'absolute',
    top: -4,
    right: -4,
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgeText: { color: '#fff', fontSize: 9, fontWeight: 'bold' },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    borderRadius: 10,
    paddingHorizontal: 12,
    marginHorizontal: 15,
    marginTop: 12,
    height: 40,
  },
  searchInput: { flex: 1, fontSize: 14, color: '#333' },
  searchIcon: { marginLeft: 5 },
});
