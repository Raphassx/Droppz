// 📁 MenuProdutoInterno.tsx
import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function MenuProdutoInterno() {
  const [activeTab, setActiveTab] = useState('About');

  return (
    <View style={styles.container}>
      {/* Texto informativo */}
      <Text style={styles.infoText}>
        The price may vary depending on the store's availability.
      </Text>

      {/* Barra inferior de navegação */}
      <View style={styles.tabBar}>
        <TouchableOpacity
          style={[styles.tabItem, activeTab === 'About' && styles.tabActive]}
          onPress={() => setActiveTab('About')}
        >
          <Ionicons
            name="information-circle-outline"
            size={18}
            color={activeTab === 'About' ? '#ff2d2d' : '#999'}
          />
          <Text
            style={[
              styles.tabText,
              activeTab === 'About' && styles.tabTextActive,
            ]}
          >
            About
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tabItem, activeTab === 'Statistics' && styles.tabActive]}
          onPress={() => setActiveTab('Statistics')}
        >
          <Ionicons
            name="stats-chart-outline"
            size={18}
            color={activeTab === 'Statistics' ? '#ff2d2d' : '#999'}
          />
          <Text
            style={[
              styles.tabText,
              activeTab === 'Statistics' && styles.tabTextActive,
            ]}
          >
            Statistics
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tabItem, activeTab === 'Related' && styles.tabActive]}
          onPress={() => setActiveTab('Related')}
        >
          <Ionicons
            name="paper-plane-outline"
            size={18}
            color={activeTab === 'Related' ? '#ff2d2d' : '#999'}
          />
          <Text
            style={[
              styles.tabText,
              activeTab === 'Related' && styles.tabTextActive,
            ]}
          >
            Related Offers
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 15,
    paddingHorizontal: 15,
  },

  infoText: {
    fontSize: 11,
    color: '#999',
    textAlign: 'center',
    marginBottom: 15,
    marginTop: 20,
  },

  tabBar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: '#f9f9f9',
    borderRadius: 12,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: '#eee',
  },

  tabItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 5,
    paddingVertical: 6,
    borderRadius: 10,
  },

  tabText: {
    fontSize: 13,
    color: '#999',
    marginLeft: 5,
  },

  tabActive: {
    backgroundColor: '#fff0f0',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },

  tabTextActive: {
    color: '#ff2d2d',
    fontWeight: '700',
  },
});
