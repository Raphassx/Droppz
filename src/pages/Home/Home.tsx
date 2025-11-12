import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated } from 'react-native';
import { useNavigation } from '@react-navigation/native';

export default function Home() {
  const navigation = useNavigation();

  const scale = useRef(new Animated.Value(0)).current; // começa pequena (0)
  
  useEffect(() => {
    // Animação de crescimento
    Animated.timing(scale, {
      toValue: 1,           // tamanho final
      duration: 1500,       // 1.5 segundos
      useNativeDriver: true,
    }).start();

    // Timer para navegar para Login
    const timer = setTimeout(() => {
      navigation.navigate('Login' as never);
    }, 3000); // 4 segundos até navegar

    return () => clearTimeout(timer);
  }, [navigation, scale]);

  return (
    <View style={styles.container}>
      <Animated.Image
        source={require('../assets/logoDroppz.png')}
        style={[
          styles.logo,
          {
            transform: [{ scale: scale }],
          },
        ]}
        resizeMode="contain"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logo: {
    width: 300,
    height: 300,
  },
});
