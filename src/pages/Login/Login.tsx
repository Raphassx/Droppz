import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, ImageBackground } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

export default function Login() {
  const navigation = useNavigation<any>();

  return (
    <ImageBackground
      source={require('../assets/DroppzFundoRoxo.png')}
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.container}>

        {/* Banner central */}
        <View style={styles.bannerContainer}>
          <Image
            source={require('../assets/DroppzProdutosFlyer.png')}
            style={styles.banner}
            resizeMode="contain"
          />
        </View>

        {/* Botão Logar */}
        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate('LoginRegistrarnumber')}
        >
          <Text style={styles.buttonText}>Log in</Text>
        </TouchableOpacity>

        {/* Link Criar acesso com ícone circular */}
        <TouchableOpacity style={styles.linkContainer}>
          <Text style={styles.linkText}>Create access  </Text>
          <View style={styles.iconCircle}>
            <Ionicons name="arrow-forward" size={20} color="#fff" />
          </View>
        </TouchableOpacity>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  container: {
    flex: 1,
    paddingHorizontal: 30,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(255, 255, 255, 0.0)', // transparente para ver o fundo
  },
  bannerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  banner: {
    width: '100%',
    
  },
  button: {
    width: '100%',
    backgroundColor: '#111',
    paddingVertical: 18,
    borderRadius: 10,
    marginBottom: 15,
  },
  buttonText: {
    color: '#fff',
    textAlign: 'center',
    fontSize: 19,
    fontWeight: 'bold',
  },
  linkContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 40, // espaçamento da parte inferior
  },
  linkText: {
    color: '#00D8B6',
    fontSize: 19,
    marginLeft: 10,
  },
  iconCircle: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#00D8B6',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
