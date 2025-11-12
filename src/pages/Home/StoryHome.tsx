// src/pages/Home/StoryHome.tsx
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  TouchableOpacity,
  Modal,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function StoryHome() {
  type Story = {
    id: number;
    name: string;
    subtitle: string;
    image: any;
  };

  const [selectedStory, setSelectedStory] = useState<Story | null>(null);
  const [activeMenu, setActiveMenu] = useState('hots');
  const [viewedStories, setViewedStories] = useState<number[]>([]); // 👈 armazena stories vistos

  // 🔹 stories agrupados por categoria
  const storiesByCategory: Record<string, Story[]> = {
    alerts: [
      {
        id: 1,
        name: 'Alertas',
        subtitle: 'Promoções',
        image: require('../assets/story.png'),
      },
      {
        id: 2,
        name: 'Avisos',
        subtitle: 'Lançamentos',
        image:
          'https://upload.wikimedia.org/wikipedia/commons/3/3a/Placeholder_view_vector.svg',
      },
    ],
    hots: [
      {
        id: 3,
        name: 'Ofertas',
        subtitle: '🔥 Quentes',
        image: require('../assets/story.png'),
      },
      {
        id: 4,
        name: 'Top Vendas',
        subtitle: 'Dia',
        image:
          'https://upload.wikimedia.org/wikipedia/commons/3/3a/Placeholder_view_vector.svg',
      },
    ],
    news: [
      {
        id: 5,
        name: 'Novidades',
        subtitle: '2025',
        image:
          'https://upload.wikimedia.org/wikipedia/commons/3/3a/Placeholder_view_vector.svg',
      },
    ],
    lowprice: [
      {
        id: 6,
        name: 'Descontos',
        subtitle: 'Menores preços',
        image:
          'https://upload.wikimedia.org/wikipedia/commons/3/3a/Placeholder_view_vector.svg',
      },
    ],
    liked: [
      {
        id: 7,
        name: 'Mais curtidos',
        subtitle: 'Top Likes',
        image:
          'https://upload.wikimedia.org/wikipedia/commons/3/3a/Placeholder_view_vector.svg',
      },
    ],
  };

  const stories = storiesByCategory[activeMenu] || [];

  // ⏱️ Fechar automaticamente o story após 9 segundos
  useEffect(() => {
    if (selectedStory) {
      const timer = setTimeout(() => {
        setViewedStories((prev) => [...prev, selectedStory.id]);
        setSelectedStory(null);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [selectedStory]);

  return (
    <View>
      {/* -------------------- MENU ROW -------------------- */}
      <View style={styles.menuRow}>
        <TouchableOpacity
          style={styles.menuItemRow}
          onPress={() => setActiveMenu('alerts')}
        >
          <Ionicons
            name="flag"
            size={14}
            color={activeMenu === 'alerts' ? 'red' : '#999'}
          />
          <Text
            style={[
              styles.menuItem,
              activeMenu === 'alerts'
                ? styles.menuItemActive
                : styles.menuItemGray,
            ]}
          >
            {' '}
            My Alerts
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.menuItemRow}
          onPress={() => setActiveMenu('hots')}
        >
          <Ionicons
            name="flame"
            size={14}
            color={activeMenu === 'hots' ? 'red' : '#999'}
          />
          <Text
            style={[
              styles.menuItem,
              activeMenu === 'hots'
                ? styles.menuItemActive
                : styles.menuItemGray,
            ]}
          >
            {' '}
            Hots
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.menuItemRow}
          onPress={() => setActiveMenu('news')}
        >
          <Ionicons
            name="alert-circle"
            size={14}
            color={activeMenu === 'news' ? 'red' : '#999'}
          />
          <Text
            style={[
              styles.menuItem,
              activeMenu === 'news'
                ? styles.menuItemActive
                : styles.menuItemGray,
            ]}
          >
            {' '}
            News
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.menuItemRow}
          onPress={() => setActiveMenu('lowprice')}
        >
          <Ionicons
            name="pricetag-outline"
            size={14}
            color={activeMenu === 'lowprice' ? 'red' : '#999'}
          />
          <Text
            style={[
              styles.menuItem,
              activeMenu === 'lowprice'
                ? styles.menuItemActive
                : styles.menuItemGray,
            ]}
          >
            {' '}
            lowest price
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.menuItemRow}
          onPress={() => setActiveMenu('liked')}
        >
          <Ionicons
            name="heart-outline"
            size={14}
            color={activeMenu === 'liked' ? 'red' : '#999'}
          />
          <Text
            style={[
              styles.menuItem,
              activeMenu === 'liked'
                ? styles.menuItemActive
                : styles.menuItemGray,
            ]}
          >
            {' '}
            Most liked
          </Text>
        </TouchableOpacity>
      </View>

      {/* -------------------- STORIES -------------------- */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.storyScroll}
      >
        {stories.map((story) => {
          const alreadyViewed = viewedStories.includes(story.id);
          return (
            <TouchableOpacity
              key={story.id}
              style={styles.storyItem}
              onPress={() => setSelectedStory(story)}
            >
              <View
                style={[
                  styles.storyCircle,
                  alreadyViewed && styles.storyViewed, // 👈 deixa cinza se já foi visto
                ]}
              >
                <Image
                  source={
                    typeof story.image === 'string'
                      ? { uri: story.image }
                      : story.image
                  }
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
      <Modal
        visible={selectedStory !== null}
        transparent
        animationType="fade"
        onRequestClose={() => setSelectedStory(null)}
      >
        <View style={styles.modalContainer}>
          {selectedStory && (
            <>
              <Image
                source={
                  typeof selectedStory.image === 'string'
                    ? { uri: selectedStory.image }
                    : selectedStory.image
                }
                style={styles.fullImage}
                resizeMode="cover"
              />
              <View style={styles.storyHeader}>
                <Text style={styles.storyTitle}>{selectedStory.name}</Text>
                <TouchableOpacity onPress={() => setSelectedStory(null)}>
                  <Ionicons name="close-circle" size={32} color="white" />
                </TouchableOpacity>
              </View>
            </>
          )}
        </View>
      </Modal>
    </View>
  );
}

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
  storyViewed: {
    borderColor: '#aaa', // 👈 borda cinza quando visto
  },
  storyImage: { width: 54, height: 54, borderRadius: 27 },
  storyText: { fontSize: 12, color: '#333', marginTop: 4 },
  storySubtitle: { fontSize: 11, color: '#999' },

  modalContainer: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.95)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  fullImage: {
    width: '90%',
    height: '70%',
    borderRadius: 12,
  },
  storyHeader: {
    position: 'absolute',
    top: 40,
    left: 20,
    right: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  storyTitle: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
