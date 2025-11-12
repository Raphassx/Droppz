// src/pages/Home/Inicio.tsx
import React from 'react';
import { View, StyleSheet, ScrollView, SafeAreaView } from 'react-native';
import StoryHome from './StoryHome';
import ProdutosRecentes from './ProdutosRecentes';
import MenuBottom from './MenuBottom';
import TopoHome from './TopoHome';
import BannerDestaques from './BannerDestaques';

export default function Inicio() {
  return (
    <SafeAreaView style={styles.safeArea}>
      {/* container principal */}
      <View style={styles.container}>
        {/* -------------------- TOPO (HEADER + SEARCH + MENU) -------------------- */}
        <TopoHome />

        {/* -------------------- CONTEÚDO SCROLLÁVEL -------------------- */}
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          <StoryHome />
          <BannerDestaques />
          <ProdutosRecentes />
        </ScrollView>

        {/* -------------------- MENU INFERIOR FIXO -------------------- */}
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
    position: 'relative', // 🔹 necessário para o menu absoluto funcionar corretamente
  },
  scrollContent: {
    paddingBottom: 100, // 🔹 dá espaço pro conteúdo não ficar escondido
  },
  menuContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
  },
});
