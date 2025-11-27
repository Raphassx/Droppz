// 📁 src/pages/Home/Inicio.tsx
import React, { useState, useRef } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  Text,
  TouchableOpacity,
} from 'react-native';
import StoryHome from './StoryHome';
import ProdutosRecentes from './ProdutosRecentes';
import ProdutosRecentes2 from './ProdutosRecentes2';
import MenuBottom from './MenuBottom';
import TopoHome from './TopoHome';
import BannerDestaques from './BannerDestaques';
import MenuProdutosPrincipal from './MenuProdutosPrincipal';
import { Ionicons } from '@expo/vector-icons';
import VisitadoRecente from './visitadoRecente';


export default function Inicio() {
  const [showMoreOffers, setShowMoreOffers] = useState(false);
  const [visibleCount, setVisibleCount] = useState(6);
  const scrollRef = useRef<ScrollView>(null);

  const [activeMenu, setActiveMenu] = useState('alerts');

  const handleScroll = (event: any) => {
    const offsetY = event.nativeEvent.contentOffset.y;
    setShowMoreOffers(offsetY > 600);
  };

  const handleMoreOffersPress = () => {
    if (visibleCount < 8) {
      setVisibleCount((prev) => prev + 6);
      scrollRef.current?.scrollToEnd({ animated: true });
    } else {
      scrollRef.current?.scrollTo({ y: 0, animated: true });
      setVisibleCount(6);
    }
  };

  const isAtEnd = visibleCount >= 8;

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
          <MenuProdutosPrincipal
            activeMenu={activeMenu}
            setActiveMenu={(menu) => {
              setActiveMenu(menu);
              scrollRef.current?.scrollTo({ y: 0, animated: true });
            }}
          />

          <StoryHome />
          <BannerDestaques />

    
<Text
  style={{
    fontSize: 25,
    fontWeight: 'bold',
    marginLeft: 15,
    marginTop: 10,
    color: '#000',
  }}
>
  Recently viewed
</Text>

<Text
  style={{
    fontSize: 15,
    color: '#777',
    marginLeft: 15,

  }}
>
  Your last views
</Text>

<ScrollView
  horizontal
  showsHorizontalScrollIndicator={false}
  contentContainerStyle={{ paddingLeft: 15, paddingRight: 10 }}
>
  <VisitadoRecente image={require('../assets/freezer.png')} />
  <VisitadoRecente image={require('../assets/freezer.png')} />
  <VisitadoRecente image={require('../assets/freezer.png')} />
  <VisitadoRecente image={require('../assets/freezer.png')} />
  <VisitadoRecente image={require('../assets/freezer.png')} />
</ScrollView>


          {/* 🔥 RENDERIZAÇÃO CONDICIONAL */}
          {activeMenu === 'alerts' && (
            <ProdutosRecentes visibleCount={visibleCount} />
          )}

          {activeMenu === 'hots' && (
            <ProdutosRecentes2 visibleCount={visibleCount} />
          )}

          {/* 🔹 Outros menus */}
          {activeMenu === 'news' && (
            <Text style={{ marginLeft: 15 }}>News section coming soon...</Text>
          )}

          {activeMenu === 'lowprice' && (
            <Text style={{ marginLeft: 15 }}>Lower prices coming soon...</Text>
          )}

          {activeMenu === 'liked' && (
            <Text style={{ marginLeft: 15 }}>Most liked items coming soon...</Text>
          )}
        </ScrollView>

        {showMoreOffers && (
          <TouchableOpacity
            style={styles.moreOffersContainer}
            onPress={handleMoreOffersPress}
            activeOpacity={0.85}
          >
            <Ionicons
              name={isAtEnd ? 'arrow-up' : 'arrow-down'}
              size={16}
              color="#000"
            />
            <Text style={styles.moreOffersText}>
              {isAtEnd ? 'Return to the beginning' : 'Swipe to see more offers'}
            </Text>
            <Ionicons
              name={isAtEnd ? 'arrow-up' : 'arrow-down'}
              size={16}
              color="#000"
            />
          </TouchableOpacity>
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
    borderRadius: 20,
    elevation: 10,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
});
