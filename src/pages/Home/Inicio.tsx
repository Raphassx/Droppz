import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, SafeAreaView, Animated, Text } from 'react-native';
import StoryHome from './StoryHome';
import ProdutosRecentes from './ProdutosRecentes';
import MenuBottom from './MenuBottom';
import TopoHome from './TopoHome';
import BannerDestaques from './BannerDestaques';
import { Ionicons } from '@expo/vector-icons';

export default function Inicio() {
  const [showMoreOffers, setShowMoreOffers] = useState(false);
  const scrollY = new Animated.Value(0);

  const handleScroll = (event: any) => {
    const offsetY = event.nativeEvent.contentOffset.y;
    setShowMoreOffers(offsetY > 600); // 🔹 mostra após rolar 600px (ajuste se quiser)
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <TopoHome />

        <Animated.ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
          onScroll={handleScroll}
          scrollEventThrottle={16}
        >
          <StoryHome />
          <BannerDestaques />
          <ProdutosRecentes />
        </Animated.ScrollView>

        {/* 🔹 Mensagem que aparece após rolar muito */}
        {showMoreOffers && (
          <View style={styles.moreOffersContainer}>
            <Ionicons name="arrow-down" size={16} color="#000" />
            <Text style={styles.moreOffersText}>Swipe to see more offers</Text>
            <Ionicons name="arrow-down" size={16} color="#000" />
          </View>
        )}

        <View style={styles.menuContainer}>
          <MenuBottom />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#fff',
  },
  container: {
    flex: 1,
    backgroundColor: '#fff',
    position: 'relative',
  },
  scrollContent: {
    paddingBottom: 120,
  },
  moreOffersContainer: {
    position: 'absolute',
    bottom: 80, // 🔹 acima do menu inferior
    left: '10%',
    right: '10%',
    backgroundColor: '#00D8B6',
    borderRadius: 50,
    paddingVertical: 6,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 3,
  },
  moreOffersText: {
    color: '#000',
    fontWeight: '600',
    marginHorizontal: 6,
  },
  menuContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
  },
});
