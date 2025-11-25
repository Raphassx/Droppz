// src/pages/Home/Notificacoes.tsx
import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  FlatList,
  TouchableOpacity,
  Modal,
  Animated,
  Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

const { width, height } = Dimensions.get('window');

export default function Notificacoes() {
  const navigation = useNavigation<any>();

  // -------------------- ESTADO DAS NOTIFICAÇÕES --------------------
  const [notificacoes, setNotificacoes] = useState([
    {
      id: 1,
      loja: 'Bemol Eletrônico',
      imagemLoja: require('../assets/bemol-icon.png'),
      storyImage: require('../assets/story.png'),
      titulo: 'Bemol Eletrônico 30%OFF',
      descricao:
        'Enjoy the best discounts in the market and promotions from the biggest stores in Brazil',
      tempo: '2 days ago',
      lida: false,
    },
    {
      id: 2,
      loja: 'Bemol Eletrônico',
      imagemLoja: require('../assets/bemol-icon.png'),
      storyImage: require('../assets/bannerStory.png'),
      titulo: 'Bemol Eletrônico 30%OFF',
      descricao:
        'Enjoy the best discounts in the market and promotions from the biggest stores in Brazil',
      tempo: '2 days ago',
      lida: false,
    },
    {
      id: 3,
      loja: 'Bemol Eletrônico',
      imagemLoja: require('../assets/bemol-icon.png'),
      storyImage: require('../assets/story.png'),
      titulo: 'Bemol Eletrônico 30%OFF',
      descricao:
        'Enjoy the best discounts in the market and promotions from the biggest stores in Brazil',
      tempo: '2 days ago',
      lida: true,
    },
  ]);

  // -------------------- ESTADO DO FILTRO --------------------
  const [filtro, setFiltro] = useState<'all' | 'read' | 'unread'>('all');

  const notificacoesFiltradas = notificacoes.filter((item) => {
    if (filtro === 'read') return item.lida;
    if (filtro === 'unread') return !item.lida;
    return true;
  });

  // -------------------- STORY --------------------
  const [selectedStoryIndex, setSelectedStoryIndex] = useState<number | null>(null);
  const [viewedStories, setViewedStories] = useState<number[]>([]);
  const progress = useRef(new Animated.Value(0)).current;

  const currentStory =
    selectedStoryIndex !== null ? notificacoes[selectedStoryIndex] : null;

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
    setViewedStories((prev) => [...prev, notificacoes[selectedStoryIndex].id]);
    if (nextIndex < notificacoes.length) {
      setSelectedStoryIndex(nextIndex);
    } else {
      setSelectedStoryIndex(null);
    }
  };

  const handleClose = () => setSelectedStoryIndex(null);

  const marcarComoLida = (id: number) => {
    setNotificacoes((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, lida: true } : item
      )
    );
  };

  return (
    <View style={styles.container}>

      {/* -------------------- HEADER -------------------- */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        >
          <Ionicons name="chevron-back" size={24} color="#111" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Notificações</Text>

        <View style={{ width: 24 }} />
      </View>

      {/* -------------------- CATEGORIAS (All / Read / Unread) -------------------- */}
      <View style={styles.filterRow}>
        {[
          { key: 'all', label: 'All' },
          { key: 'unread', label: 'Unread' },
          { key: 'read', label: 'Read' },
        ].map((f) => (
          <TouchableOpacity
            key={f.key}
            onPress={() => setFiltro(f.key as any)}
            style={[
              styles.filterButton,
              filtro === f.key && styles.filterButtonActive,
            ]}
          >
            <Text
              style={[
                styles.filterText,
                filtro === f.key && styles.filterTextActive,
              ]}
            >
              {f.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* -------------------- LISTA DE NOTIFICAÇÕES -------------------- */}
      <FlatList
        data={notificacoesFiltradas}
        keyExtractor={(item) => item.id.toString()}
        showsVerticalScrollIndicator={false}
        renderItem={({ item, index }) => {
          const originalIndex = notificacoes.findIndex((n) => n.id === item.id);
          const alreadyViewed = viewedStories.includes(item.id);

          return (
            <View
              style={[
                styles.notificacaoCard,
                { backgroundColor: item.lida ? '#fff' : '#f9f9f9' },
              ]}
            >
              <TouchableOpacity
                onPress={() => {
                  setSelectedStoryIndex(originalIndex);
                  marcarComoLida(item.id);
                }}
                activeOpacity={0.8}
              >
                <View
                  style={[
                    styles.storyCircle,
                    { borderColor: alreadyViewed || item.lida ? '#bbb' : '#E74C3C' },
                  ]}
                >
                  <Image source={item.imagemLoja} style={styles.storyImage} />
                </View>
              </TouchableOpacity>

              <TouchableOpacity
                style={{ flex: 1, flexDirection: 'row', alignItems: 'center' }}
                activeOpacity={0.7}
                onPress={() => marcarComoLida(item.id)}
              >
                <View style={styles.textContainer}>
                  <Text style={styles.titulo}>{item.titulo}</Text>
                  <Text style={styles.descricao}>{item.descricao}</Text>
                </View>
                <Text style={styles.tempo}>{item.tempo}</Text>
              </TouchableOpacity>
            </View>
          );
        }}
      />

      {/* -------------------- STORY MODAL -------------------- */}
      <Modal visible={currentStory !== null} transparent animationType="fade" onRequestClose={handleClose}>
        {currentStory && (
          <View style={styles.fullscreen}>

            <View style={styles.progressContainer}>
              {notificacoes.map((_, i) => (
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

            <View style={styles.storyHeader}>
              <View style={styles.headerLeft}>
                <Image source={currentStory.imagemLoja} style={styles.profileIcon} />
                <Text style={styles.storyTitle}>{currentStory.loja}</Text>
              </View>
              <TouchableOpacity onPress={handleClose}>
                <Ionicons name="close-circle" size={32} color="white" />
              </TouchableOpacity>
            </View>

            <Image
              source={currentStory.storyImage}
              style={styles.fullscreenImage}
              resizeMode="cover"
            />

            <View style={styles.touchZones}>
              <TouchableOpacity
                style={styles.touchLeft}
                activeOpacity={1}
                onPress={() => {
                  if (selectedStoryIndex! > 0) {
                    setSelectedStoryIndex(selectedStoryIndex! - 1);
                  }
                }}
              />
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

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: 45,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    marginBottom: 5,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111',
  },
  backButton: {
    borderRadius: 10,
    backgroundColor: '#fff',
    padding: 8,
    borderColor: '#eee',
    borderWidth: 1,
  },

  /* ---------------- FILTROS ---------------- */
  filterRow: {
    flexDirection: 'row',
    paddingHorizontal: 15,
    marginBottom: 10,
    padding:10,
  },
  filterButton: {
    paddingVertical: 6,
    paddingHorizontal: 25,
    borderRadius: 20,
    backgroundColor: '#fff',
    marginRight: 8,
    borderColor:'#ddddddff',
    borderWidth:1,

  },
  filterButtonActive: {
  borderColor:'#ddddddff',
    borderWidth:1,
    backgroundColor:'#bd0c0cff'
  
  },
  filterText: {
    fontSize: 15,
    color: '#777',
    fontWeight: '600',
  },
  filterTextActive: {
    color: '#ffffffff',
  },

  notificacaoCard: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },

  storyCircle: {
    width: 46,
    height: 46,
    borderRadius: 23,
    borderWidth: 2.5,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  storyImage: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },

  textContainer: {
    flex: 1,
  },
  titulo: {
    fontSize: 14,
    fontWeight: '700',
    color: '#111',
    marginBottom: 3,
  },
  descricao: {
    fontSize: 12,
    color: '#666',
  },
  tempo: {
    fontSize: 11,
    color: '#999',
    marginLeft: 8,
  },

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
    top: 30,
  },
  progressBarFill: {
    backgroundColor: 'white',
    height: '100%',
    borderRadius: 2,
  },

  touchZones: {
    ...StyleSheet.absoluteFillObject,
    flexDirection: 'row',
    zIndex: 30,
  },
  touchLeft: { flex: 1 },
  touchRight: { flex: 1 },
});
