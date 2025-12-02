// 📁 src/pages/Home/busca.tsx
import React from 'react';
import { View, TextInput, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function Busca() {
  return (
    <View style={styles.searchContainer}>
      <TextInput
        style={styles.searchInput}
        placeholder="What are you looking for?"
        placeholderTextColor="#999"
      />
      <Ionicons name="search" size={20} color="#555" style={styles.searchIcon} />
    </View>
  );
}

const styles = StyleSheet.create({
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
