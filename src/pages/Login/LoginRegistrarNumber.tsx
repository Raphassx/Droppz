import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

export default function LoginRegistrarnumber() {
  const [phone, setPhone] = useState('');
  const navigation = useNavigation();

  const handleSendCode = () => {
    console.log('Código enviado para:', phone);
    // Navega para a tela de verificação
    navigation.navigate('LoginVerificarNumber' as never);
  };

  // Formata telefone e limita 11 dígitos
  const handlePhoneChange = (text: string) => {
    let numericText = text.replace(/[^0-9]/g, '');
    if (numericText.length > 11) numericText = numericText.slice(0, 11);

    if (numericText.length <= 2) {
      numericText = `(${numericText}`;
    } else if (numericText.length <= 7) {
      numericText = `(${numericText.slice(0, 2)}) ${numericText.slice(2)}`;
    } else {
      numericText = `(${numericText.slice(0, 2)}) ${numericText.slice(2, 7)}-${numericText.slice(7)}`;
    }

    setPhone(numericText);
  };

  const isValidPhone = phone.replace(/[^0-9]/g, '').length === 11;

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
        <Ionicons name="chevron-back" size={28} color="#111" />
      </TouchableOpacity>

      <Text style={styles.title}>Register your phone</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter your phone"
        keyboardType="phone-pad"
        value={phone}
        onChangeText={handlePhoneChange}
        maxLength={15}
      />

      <TouchableOpacity
        style={[styles.sendButton, { backgroundColor: isValidPhone ? '#111' : '#afafafff' }]}
        onPress={handleSendCode}
        disabled={!isValidPhone}
      >
        <Text style={styles.sendButtonText}>Send Code</Text>
      </TouchableOpacity>

      <Text style={styles.orText}>Or log in with</Text>
{/* 
       <View style={styles.socialContainer}>
        <TouchableOpacity style={styles.socialButton}>
          <Image source={require('../../assets/Facebook.png')} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.socialButton}>
          <Image source={require('../../assets/Google.png')} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.socialButton}>
          <Image source={require('../../assets/Apple.png')} />
        </TouchableOpacity>
      </View>*/}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', paddingHorizontal: 30, paddingTop: 60 },
  backButton: { marginBottom: 20 },
  title: { fontSize: 32, fontWeight: 'bold', color: '#111', marginBottom: 40 },
  input: {
    borderWidth: 1,
    borderColor: '#eee',
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: 12,
    fontSize: 16,
    marginBottom: 20,
  },
  sendButton: {
    paddingVertical: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 20,
  },
  sendButtonText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  orText: { textAlign: 'center', fontSize: 16, color: '#555', marginBottom: 20 },
  socialContainer: { flexDirection: 'row', justifyContent: 'space-around' },
  socialButton: { width: 60, height: 60, alignItems: 'center', justifyContent: 'center' },
});
