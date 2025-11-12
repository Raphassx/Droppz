import React, { useState, useRef } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

export default function LoginVerificarNumber() {
  const navigation = useNavigation();

  // Estado para cada dígito do código
  const [code, setCode] = useState(['', '', '', '']);
  const [error, setError] = useState(false); // controla se o código está incorreto

  // Código correto para teste
  const CORRECT_CODE = '1234';

  // Refs para focar automaticamente no próximo input
  const inputRefs = [
    useRef<TextInput>(null),
    useRef<TextInput>(null),
    useRef<TextInput>(null),
    useRef<TextInput>(null),
  ];

  const handleChange = (text: string, index: number) => {
    if (/^[0-9]?$/.test(text)) {
      const newCode = [...code];
      newCode[index] = text;
      setCode(newCode);
      setError(false); // remove erro quando o usuário altera o código
      // Foca no próximo input se houver
      if (text && index < inputRefs.length - 1) {
        inputRefs[index + 1].current?.focus();
      }
    }
  };

  const handleRegister = () => {
    const verificationCode = code.join('');
    console.log('Código digitado:', verificationCode);

    if (verificationCode === CORRECT_CODE) {
      Alert.alert('✅ Sucesso!', 'Código verificado com sucesso!');
      navigation.navigate('Inicio' as never); // ✅ Navega para a tela Inicio
    } else {
      setError(true);
    }
  };

  // Verifica se todos os campos estão preenchidos
  const isFilled = code.every((digit) => digit !== '');

  // Define cor do botão
  let buttonColor = '#afafaf'; // cinza padrão (incompleto)
  if (isFilled && error) buttonColor = '#d63031'; // vermelho (erro)
  else if (isFilled && !error) buttonColor = '#111'; // preto (pronto para enviar)

  return (
    <View style={styles.container}>
      {/* Botão voltar */}
      <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
        <Ionicons name="chevron-back" size={28} color="#111" />
      </TouchableOpacity>

      <Text style={styles.title}>Verification</Text>
      <Text style={styles.subtitle}>
        Enter the verification code we just sent to your phone number.
      </Text>

      {/* Campos de código */}
      <View style={styles.codeContainer}>
        {code.map((value, index) => (
          <TextInput
            key={index}
            ref={inputRefs[index]}
            style={[styles.codeInput, error && styles.codeInputError]}
            keyboardType="number-pad"
            maxLength={1}
            value={value}
            onChangeText={(text) => handleChange(text, index)}
          />
        ))}
      </View>

      {/* Botão Register */}
      <TouchableOpacity
        style={[styles.registerButton, { backgroundColor: buttonColor }]}
        onPress={handleRegister}
        disabled={!isFilled}
      >
        <Text style={styles.registerButtonText}>Register</Text>
      </TouchableOpacity>

      {/* Mensagem de erro */}
      {error && <Text style={styles.errorText}>Código incorreto. Tente novamente.</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 30, backgroundColor: '#fff' },
  backButton: { marginBottom: 20 },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 10, color: '#111' },
  subtitle: { fontSize: 16, color: '#555', marginBottom: 40 },
  codeContainer: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 40 },
  codeInput: {
    width: 60,
    height: 60,
    borderWidth: 1,
    borderColor: '#eee',
    borderRadius: 10,
    textAlign: 'center',
    fontSize: 24,
  },
  codeInputError: {
    borderColor: '#d63031',
  },
  registerButton: {
    paddingVertical: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  registerButtonText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  errorText: {
    color: '#d63031',
    textAlign: 'center',
    fontSize: 16,
    marginTop: 10,
  },
});
