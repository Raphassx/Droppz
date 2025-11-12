// src/components/menuLateral.tsx
import React from 'react';
import { View, Text, TouchableOpacity, Modal, StyleSheet, ScrollView, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

type MenuLateralProps = {
  visible: boolean;
  onClose: () => void;
};

export default function MenuLateral({ visible, onClose }: MenuLateralProps) {
  return (
    <Modal transparent animationType="slide" visible={visible} onRequestClose={onClose}>
      {/* Fundo escuro ao abrir o menu */}
      <TouchableOpacity style={styles.overlay} onPress={onClose} />

      <View style={styles.menuContainer}>
        {/* -------------------- TOPO COM LOGO + X -------------------- */}
        <View style={styles.header}>
          <Image
            source={require('../assets/logoDroppzLogin.png')}
            style={styles.logo}
            resizeMode="contain"
          />
          <TouchableOpacity onPress={onClose}>
            <Ionicons name="close" size={27} color="#11dbdbff" />
          </TouchableOpacity>
        </View>

        {/* -------------------- ITENS ROLÁVEIS -------------------- */}
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <MenuItem icon="person-outline" label="Login or Register" />
          <MenuItem icon="compass-outline" label="Explore" />
          <MenuItem icon="grid-outline" label="Category" />
          <MenuItem icon="storefront-outline" label="Stores" />
          <MenuItem icon="chatbubble-ellipses-outline" label="Leave your feedback" />
        </ScrollView>

        {/* -------------------- DIVISOR -------------------- */}
        <View style={styles.divider} />

        {/* -------------------- FIXO NO FINAL -------------------- */}
        <View style={styles.footer}>
          <MenuItem icon="star-outline" label="Rate App" color="#666" />
          <MenuItem icon="lock-closed-outline" label="Privacy Policy" color="#666" />
          <MenuItem icon="document-text-outline" label="Terms of Use" color="#666" />
        </View>
      </View>
    </Modal>
  );
}

// -------------------- COMPONENTE DE ITEM --------------------
function MenuItem({
  icon,
  label,
  active = false,
  color = '#666',
}: {
  icon: string;
  label: string;
  active?: boolean;
  color?: string;
}) {
  return (
    <TouchableOpacity style={[styles.menuItem, active && styles.activeItem]}>
      <View style={styles.iconLabel}>
        <Ionicons name={icon as any} size={20} color={active ? '#06d6d6ff' : color} />
        <Text style={[styles.menuText, active && styles.activeText]}>{label}</Text>
      </View>
    </TouchableOpacity>
  );
}

// -------------------- ESTILOS --------------------
const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  menuContainer: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    width: '75%',
    backgroundColor: '#fff',
    paddingVertical: 20,
    paddingHorizontal: 18,
    elevation: 8,
    justifyContent: 'space-between', // garante que o footer fique no fim
  },
  scrollContent: {
    paddingBottom: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    marginTop: 10,
    borderBottomWidth:1,
     borderBottomColor: '#d8d8d8ff',
   
  },
  logo: {
    width: 110,
    height: 70,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderRadius: 8,
    paddingHorizontal: 8,
  },
  activeItem: {
    backgroundColor: '#E0F7F7',
  },
  iconLabel: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  menuText: {
    fontSize: 17,
    marginLeft: 12,
    color: '#333',
  },
  activeText: {
    color: '#06d6d6ff',
    fontWeight: '600',
  },
  divider: {
    height: 1,
    backgroundColor: '#eee',
    marginVertical: 10,
  },
  footer: {
    paddingTop: 8,
  },
});
