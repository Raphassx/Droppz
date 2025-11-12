import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

export default function Login() {
  const navigation = useNavigation<any>();

  return (
    <View style={styles.container}>
      {/* Logo no canto superior esquerdo */}
      <View style={styles.logoContainer}>
        <Image
          source={require('../assets/logoDroppzLogin.png')}
          style={styles.logo}
          resizeMode="contain"
        />
      </View>

      {/* Imagem ilustrativa maior */}
      <Image
        source={require('../assets/ilustracaoLogin.png')}
        style={styles.illustration}
        resizeMode="contain"
      />

      {/* Título */}
      <Text style={styles.title}>Best Deals{'\n'}Near You</Text>

      {/* Descrição */}
      <Text style={styles.subtitle}>
        Discover amazing discounts from{'\n'}local stores.
      </Text>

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
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', paddingHorizontal: 30 },
  logoContainer: { position: 'absolute', top: 50, left: 30 },
  logo: { width: 160, height: 80 },
  illustration: { width: '100%', height: 300, marginTop: 140, marginBottom: 30 },
  title: { fontSize: 30, fontWeight: 'bold', textAlign: 'center', marginBottom: 10, color: '#000' },
  subtitle: { fontSize: 19, textAlign: 'center', marginBottom: 30, color: '#555' },
  button: { width: '100%', backgroundColor: '#111', paddingVertical: 18, borderRadius: 10, marginBottom: 15 },
  buttonText: { color: '#fff', textAlign: 'center', fontSize: 19, fontWeight: 'bold' },
  linkContainer: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginTop: 5 },
  linkText: { color: '#00D8B6', fontSize: 19, marginLeft: 10 },
  iconCircle: { width: 30, height: 30, borderRadius: 15, backgroundColor: '#00D8B6', alignItems: 'center', justifyContent: 'center' },
});
