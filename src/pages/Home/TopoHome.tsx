// 📁 src/pages/Home/TopoHome.tsx
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

import MenuLateral from './menuLateral';
import Busca from '../componentes/Busca'; // 👈 importado

export default function TopoHome() {
  const [menuVisible, setMenuVisible] = useState(false);
  const navigation = useNavigation<any>();

  return (
    <>
      <MenuLateral visible={menuVisible} onClose={() => setMenuVisible(false)} />

      {/* -------------------- HEADER -------------------- */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => setMenuVisible(true)} style={styles.menuButton}>
          <Ionicons name="menu" size={26} color="#333" />
        </TouchableOpacity>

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

        {/* Ícones */}
        <View style={styles.iconsContainer}>
          <TouchableOpacity
            style={styles.iconCircle}
            onPress={() => navigation.navigate('Favoritos')}
          >
            <Ionicons name="heart-outline" size={20} color="#333" />
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.iconCircle, { position: 'relative' }]}
            onPress={() => navigation.navigate('Notificacoes')}
          >
            <Ionicons name="notifications-outline" size={20} color="#333" />
            <View style={styles.badge}>
              <Text style={styles.badgeText}>9</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.iconCircle}
            onPress={() => navigation.navigate('Perfil')}
          >
            <Ionicons name="person-outline" size={20} color="#333" />
          </TouchableOpacity>
        </View>
      </View>

      {/* 🔍 Barra de Busca agora vem do novo componente */}
      <Busca />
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

  iconsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  iconCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#f5f5f5',
    justifyContent: 'center',
    alignItems: 'center',
  },

  badge: {
    backgroundColor: 'red',
    width: 16,
    height: 16,
    borderRadius: 8,
    position: 'absolute',
    top: -3,
    right: -3,
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgeText: { color: '#fff', fontSize: 9, fontWeight: 'bold' },
});
