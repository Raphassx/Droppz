// src/pages/Home/StoryHome.tsx
import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  TouchableOpacity,
  Modal,
  Dimensions,
  Animated,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const { width, height } = Dimensions.get('window');

export default function StoryHome() {
  type Story = {
    id: number;
    name: string;
    subtitle: string;
    image: any;
  };

  const [selectedStoryIndex, setSelectedStoryIndex] = useState<number | null>(null);
  const [activeMenu, setActiveMenu] = useState('hots');
  const [viewedStories, setViewedStories] = useState<number[]>([]);
  const progress = useRef(new Animated.Value(0)).current;

  const bemolIcon = require('../assets/bemol-icon.png');

  // 🔹 stories agrupados por categoria
  const storiesByCategory: Record<string, Story[]> = {
    hots: [
      { id: 1, name: 'Ofertas', subtitle: '🔥 Quentes', image: require('../assets/story.png') },
      { id: 2, name: 'Top Vendas', subtitle: 'Dia', image: require('../assets/bannerStory.png') },
    ],
    alerts: [
      { id: 3, name: 'Alertas', subtitle: 'Promoções', image: require('../assets/story.png') },
    ],
    news: [
      { id: 4, name: 'Novidades', subtitle: '2025', image: 'https://upload.wikimedia.org/wikipedia/commons/3/3a/Placeholder_view_vector.svg' },
    ],
    lowprice: [
      { id: 5, name: 'Descontos', subtitle: 'Menores preços', image: 'https://upload.wikimedia.org/wikipedia/commons/3/3a/Placeholder_view_vector.svg' },
    ],
    liked: [
      { id: 6, name: 'Mais curtidos', subtitle: 'Top Likes', image: 'https://upload.wikimedia.org/wikipedia/commons/3/3a/Placeholder_view_vector.svg' },
    ],
  };

  const stories = storiesByCategory[activeMenu] || [];
  const currentStory = selectedStoryIndex !== null ? stories[selectedStoryIndex] : null;

  // ⏱️ Controle automático com barra de progresso
  useEffect(() => {
    if (currentStory) {
      progress.setValue(0);
      Animated.timing(progress, {
        toValue: 1,
        duration: 5000,
        useNativeDriver: false,
      }).start(({ finished }) => {
        if (finished) handleNextStory();
      });
    }
  }, [currentStory]);

  const handleNextStory = () => {
    if (selectedStoryIndex === null) return;
    const nextIndex = selectedStoryIndex + 1;
    setViewedStories((prev) => [...prev, stories[selectedStoryIndex].id]);
    if (nextIndex < stories.length) {
      setSelectedStoryIndex(nextIndex);
    } else {
      setSelectedStoryIndex(null);
    }
  };

  const handleClose = () => setSelectedStoryIndex(null);

  return (
    <View>
      {/* -------------------- MENU -------------------- */}
      <View style={styles.menuRow}>
        {Object.keys(storiesByCategory).map((key) => {
          const labelMap: Record<string, string> = {
            alerts: 'My Alerts',
            hots: 'Hots',
            news: 'News',
            lowprice: 'Lowest Price',
            liked: 'Most Liked',
          };
          const iconMap: Record<string, keyof typeof Ionicons.glyphMap> = {
            alerts: 'flag',
            hots: 'flame',
            news: 'alert-circle',
            lowprice: 'pricetag-outline',
            liked: 'heart-outline',
          };

          return (
            <TouchableOpacity
              key={key}
              style={styles.menuItemRow}
              onPress={() => setActiveMenu(key)}
            >
              <Ionicons
                name={iconMap[key]}
                size={14}
                color={activeMenu === key ? 'red' : '#999'}
              />
              <Text
                style={[
                  styles.menuItem,
                  activeMenu === key ? styles.menuItemActive : styles.menuItemGray,
                ]}
              >
                {' '}{labelMap[key]}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* -------------------- STORIES -------------------- */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.storyScroll}>
        {stories.map((story, index) => {
          const alreadyViewed = viewedStories.includes(story.id);
          return (
            <TouchableOpacity
              key={story.id}
              style={styles.storyItem}
              onPress={() => setSelectedStoryIndex(index)}
            >
              <View
                style={[
                  styles.storyCircle,
                  alreadyViewed && styles.storyViewed,
                ]}
              >
                <Image
                  source={typeof story.image === 'string' ? { uri: story.image } : story.image}
                  style={styles.storyImage}
                />
              </View>
              <Text style={styles.storyText}>{story.name}</Text>
              <Text style={styles.storySubtitle}>{story.subtitle}</Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {/* -------------------- STORY MODAL -------------------- */}
      <Modal visible={currentStory !== null} transparent animationType="fade" onRequestClose={handleClose}>
        {currentStory && (
          <View style={styles.fullscreen}>
            {/* Barra de progresso */}
            <View style={styles.progressContainer}>
              {stories.map((_, i) => (
                <View key={i} style={styles.progressBarBackground}>
                  {i === selectedStoryIndex && (
                    <Animated.View
                      style={[
                        styles.progressBarFill,
                        {
                          width: progress.interpolate({
                            inputRange: [0, 1],
                            outputRange: ['0%', '100%'],
                          }),
                        },
                      ]}
                    />
                  )}
                  {i < (selectedStoryIndex ?? 0) && (
                    <View style={[styles.progressBarFill, { width: '100%' }]} />
                  )}
                </View>
              ))}
            </View>

            {/* Cabeçalho */}
            <View style={styles.storyHeader}>
              <View style={styles.headerLeft}>
                <Image source={bemolIcon} style={styles.profileIcon} />
                <Text style={styles.storyTitle}>Bemol</Text>
              </View>
              <TouchableOpacity onPress={handleClose}>
                <Ionicons name="close-circle" size={32} color="white" />
              </TouchableOpacity>
            </View>

            {/* Imagem principal */}
            <Image
              source={typeof currentStory.image === 'string' ? { uri: currentStory.image } : currentStory.image}
              style={styles.fullscreenImage}
              resizeMode="cover"
            />

            {/* Toques laterais (⬅️ voltar / ➡️ avançar) */}
            <View style={styles.touchZones}>
              {/* Esquerda - voltar */}
              <TouchableOpacity
                style={styles.touchLeft}
                activeOpacity={1}
                onPress={() => {
                  if (selectedStoryIndex! > 0) {
                    setSelectedStoryIndex(selectedStoryIndex! - 1);
                  }
                }}
              />
              {/* Direita - avançar */}
              <TouchableOpacity
                style={styles.touchRight}
                activeOpacity={1}
                onPress={handleNextStory}
              />
            </View>
          </View>
        )}
      </Modal>
    </View>
  );
}

// -------------------- ESTILOS --------------------
const styles = StyleSheet.create({
  menuRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 15,
    paddingHorizontal: 15,
  },
  menuItem: { fontSize: 13 },
  menuItemGray: { color: '#777' },
  menuItemActive: { color: 'red', fontWeight: '700' },
  menuItemRow: { flexDirection: 'row', alignItems: 'center' },

  storyScroll: { marginTop: 15, paddingLeft: 10 },
  storyItem: { alignItems: 'center', marginRight: 15 },
  storyCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 2,
    borderColor: 'red',
    justifyContent: 'center',
    alignItems: 'center',
  },
  storyViewed: { borderColor: '#aaa' },
  storyImage: { width: 54, height: 54, borderRadius: 27 },
  storyText: { fontSize: 12, color: '#333', marginTop: 4 },
  storySubtitle: { fontSize: 11, color: '#999' },

  fullscreen: {
    flex: 1,
    backgroundColor: 'black',
    width,
    height,
    justifyContent: 'center',
  },
  fullscreenImage: {
    position: 'absolute',
    width: '100%',
    height: '100%',
  },
  storyHeader: {
    position: 'absolute',
    top: 60,
    left: 15,
    right: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    zIndex: 10,
  },
  headerLeft: { flexDirection: 'row', alignItems: 'center' },
  profileIcon: { width: 36, height: 36, borderRadius: 18, marginRight: 8 },
  storyTitle: { color: 'white', fontSize: 16, fontWeight: 'bold' },

  progressContainer: {
    position: 'absolute',
    top: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '98%',
    alignSelf: 'center',
    zIndex: 20,
  },
  progressBarBackground: {
    flex: 1,
    height: 3,
    backgroundColor: 'rgba(255,255,255,0.3)',
    marginHorizontal: 2,
    borderRadius: 2,
    overflow: 'hidden',
    flexDirection: 'row',
    top:30,
  },
  progressBarFill: {
    backgroundColor: 'white',
    height: '100%',
    borderRadius: 2,
  },

  // 🔹 Toques laterais por cima da imagem
  touchZones: {
    ...StyleSheet.absoluteFillObject,
    flexDirection: 'row',
    zIndex: 30,
  },
  touchLeft: {
    flex: 1,
  },
  touchRight: {
    flex: 1,
  },
});
