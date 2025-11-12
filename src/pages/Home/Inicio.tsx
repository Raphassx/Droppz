import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  Text,
  TouchableOpacity,
  NativeSyntheticEvent,
  NativeScrollEvent,
} from 'react-native';
import StoryHome from './StoryHome';
import ProdutosRecentes from './ProdutosRecentes';
import MenuBottom from './MenuBottom';
import TopoHome from './TopoHome';
import BannerDestaques from './BannerDestaques';
import { Ionicons } from '@expo/vector-icons';

export default function Inicio() {
  const [showMoreOffers, setShowMoreOffers] = useState(false);
  const scrollRef = useRef<ScrollView>(null);
  const scrollTimeout = useRef<NodeJS.Timeout | null>(null);

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const offsetY = event.nativeEvent.contentOffset.y;
    setShowMoreOffers(offsetY > 600);

    // 🔹 reseta o temporizador se o usuário ainda estiver rolando
    if (scrollTimeout.current) clearTimeout(scrollTimeout.current);

    // 🔹 inicia um novo temporizador após o usuário parar de rolar
    scrollTimeout.current = setTimeout(() => {
      if (offsetY > 600 && scrollRef.current) {
        scrollRef.current.scrollTo({
          y: offsetY + 300, // rola mais 300px
          animated: true,
        });
      }
    }, 4000); // ⏱️ tempo parado antes do auto-scroll (4s)
  };

  // 🔹 garante que o timeout seja limpo ao desmontar
  useEffect(() => {
    return () => {
      if (scrollTimeout.current) clearTimeout(scrollTimeout.current);
    };
  }, []);

  const handleMoreOffersPress = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        y: 1000,
        animated: true,
      });
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <TopoHome />

        <ScrollView
          ref={scrollRef}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
          onScroll={handleScroll}
          scrollEventThrottle={16}
        >
          <StoryHome />
          <BannerDestaques />
          <ProdutosRecentes />
        </ScrollView>

        {/* 🔹 Barra flutuante (fixa e clicável) */}
        {showMoreOffers && (
          <TouchableOpacity
            style={styles.moreOffersContainer}
            onPress={handleMoreOffersPress}
            activeOpacity={0.8}
          >
            <Ionicons name="arrow-down" size={16} color="#000" />
            <Text style={styles.moreOffersText}>Swipe to see more offers</Text>
            <Ionicons name="arrow-down" size={16} color="#000" />
          </TouchableOpacity>
        )}

        {/* 🔹 Menu inferior fixo */}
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
    bottom: 80,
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
