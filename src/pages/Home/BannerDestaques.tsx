import React, { useRef, useState, useEffect } from 'react';
import {
  View,
  Text,
  Image,
  FlatList,
  StyleSheet,
  Dimensions,
  Animated,
} from 'react-native';

const { width } = Dimensions.get('window');

const banners = [
  {
    id: '1',
    image: require('../assets/bannerSale.png'), // 📍 salve sua imagem aqui
  },
  {
    id: '2',
    title: 'New Arrivals',
    subtitle: 'Latest Trends',
    description: 'Shop Today',
    image: {
      uri: 'https://cdn.dribbble.com/users/1579322/screenshots/14956968/media/ee9dbb260ae2b80c0a48d02709a11ce3.png',
    },
    bgColor: '#A7F0BA',
  },
  {
    id: '3',
    title: 'Tech Week',
    subtitle: 'Smart Deals',
    description: 'Up to 70% off',
    image: {
      uri: 'https://cdn.dribbble.com/users/1787323/screenshots/16141632/media/b65c65361d92ed965e5f8f2418a08489.png',
    },
    bgColor: '#BDE0FE',
  },
];

export default function BannerDestaques() {
  const scrollX = useRef(new Animated.Value(0)).current;
  const [index, setIndex] = useState(0);
  const flatListRef = useRef<FlatList>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      const nextIndex = (index + 1) % banners.length;
      flatListRef.current?.scrollToIndex({ index: nextIndex, animated: true });
      setIndex(nextIndex);
    }, 4000);
    return () => clearInterval(timer);
  }, [index]);

  return (
    <View style={styles.container}>
      <Animated.FlatList
        ref={flatListRef}
        data={banners}
        keyExtractor={(item) => item.id}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { x: scrollX } } }],
          { useNativeDriver: false }
        )}
        onMomentumScrollEnd={(e) => {
          const newIndex = Math.round(e.nativeEvent.contentOffset.x / width);
          setIndex(newIndex);
        }}
        renderItem={({ item }) => (
          <View style={styles.banner}>
            {/* 👇 se tiver só imagem, mostra ela preenchendo */}
            {item.id === '1' ? (
              <Image source={item.image} style={styles.fullBannerImage} />
            ) : (
              <View
                style={[
                  styles.bannerContent,
                  { backgroundColor: item.bgColor || '#fff' },
                ]}
              >
                <View style={styles.textContainer}>
                  <Text style={styles.title}>{item.title}</Text>
                  <Text style={styles.subtitle}>{item.subtitle}</Text>
                  <Text style={styles.description}>{item.description}</Text>
                </View>
                <Image source={item.image} style={styles.image} />
              </View>
            )}
          </View>
        )}
      />

      {/* 🔹 Indicadores */}
      <View style={styles.dotsContainer}>
        {banners.map((_, i) => {
          const opacity = scrollX.interpolate({
            inputRange: [(i - 1) * width, i * width, (i + 1) * width],
            outputRange: [0.3, 1, 0.3],
            extrapolate: 'clamp',
          });
          return <Animated.View key={i} style={[styles.dot, { opacity }]} />;
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 20,
    alignItems: 'center',
  },
  banner: {
    width: width * 0.9,
    height: 150,
    borderRadius: 15,
    overflow: 'hidden',
    marginHorizontal: width * 0.05,
  },
  bannerContent: {
    flex: 1,
    flexDirection: 'row',
    padding: 20,
    justifyContent: 'space-between',
    alignItems: 'center',
    borderRadius: 15,
  },
  fullBannerImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  textContainer: {
    flex: 1,
    paddingRight: 10,
  },
  title: {
    fontSize: 20,
    fontWeight: '800',
    color: '#222',
  },
  subtitle: {
    fontSize: 16,
    color: '#444',
    marginTop: 4,
  },
  description: {
    fontSize: 13,
    color: '#666',
    marginTop: 2,
  },
  image: {
    width: 110,
    height: 110,
    resizeMode: 'contain',
  },
  dotsContainer: {
    flexDirection: 'row',
    marginTop: 10,
  },
  dot: {
    width: 10,
    height: 5,
    borderRadius: 3,
    backgroundColor: '#00C4B4',
    marginHorizontal: 3,
  },
});
