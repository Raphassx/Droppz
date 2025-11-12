import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TextInput,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import * as ImagePicker from 'expo-image-picker';

export default function Perfil() {
  const navigation = useNavigation<any>();
  const [image, setImage] = useState<string | null>(null);

  // Dados do perfil (poderia vir de uma API futuramente)
  const [perfil, setPerfil] = useState({
    nome: 'Diogo dos Reis Calderaro',
    nascimento: '19/06/1999',
    telefone: '(92) 9 8584-1744',
    email: 'diogocalderaro@gmail.com',
    cidade: 'Manaus - Amazonas',
    endereco: 'Rua 21, 774 - Parque Dez de Novembro',
  });

  // Função para abrir galeria e alterar foto
  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        >
          <Ionicons name="chevron-back" size={24} color="#111" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Profile</Text>
        <View style={{ width: 24 }} />
      </View>

      {/* FOTO DE PERFIL */}
      <View style={styles.profileContainer}>
        <View style={styles.avatarWrapper}>
          <Image
            source={
              image
                ? { uri: image }
                : require('../assets/profile-placeholder.png')
            }
            style={styles.avatar}
          />
          <TouchableOpacity style={styles.cameraButton} onPress={pickImage}>
            <Ionicons name="camera" size={18} color="#fff" />
          </TouchableOpacity>
        </View>
      </View>

      {/* CAMPOS DO PERFIL */}
      <View style={styles.formContainer}>
        <Text style={styles.label}>Name*</Text>
        <TextInput
          style={styles.input}
          value={perfil.nome}
          onChangeText={(text) => setPerfil({ ...perfil, nome: text })}
        />

        <Text style={styles.label}>Date of birth</Text>
        <TextInput
          style={styles.input}
          value={perfil.nascimento}
          onChangeText={(text) => setPerfil({ ...perfil, nascimento: text })}
        />

        <Text style={styles.label}>Phone*</Text>
        <TextInput
          style={styles.input}
          value={perfil.telefone}
          onChangeText={(text) => setPerfil({ ...perfil, telefone: text })}
        />

        <Text style={styles.label}>Email</Text>
        <TextInput
          style={styles.input}
          value={perfil.email}
          onChangeText={(text) => setPerfil({ ...perfil, email: text })}
        />

        <Text style={styles.label}>City/State</Text>
        <TextInput
          style={styles.input}
          value={perfil.cidade}
          onChangeText={(text) => setPerfil({ ...perfil, cidade: text })}
        />

        <Text style={styles.label}>Address</Text>
        <TextInput
          style={styles.input}
          value={perfil.endereco}
          onChangeText={(text) => setPerfil({ ...perfil, endereco: text })}
        />
      </View>

      {/* BOTÕES */}
      <View style={styles.buttonsContainer}>
        <TouchableOpacity style={styles.cancelButton}>
          <Text style={styles.cancelText}>Cancel</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.saveButton}>
          <Text style={styles.saveText}>Save</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: 45,
    paddingHorizontal: 20,
  },

  // HEADER
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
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

  // FOTO DE PERFIL
  profileContainer: {
    alignItems: 'center',
    marginBottom: 25,
  },
  avatarWrapper: {
    position: 'relative',
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#ddd',
  },
  cameraButton: {
    position: 'absolute',
    bottom: 4,
    right: 4,
    backgroundColor: '#E74C3C',
    borderRadius: 14,
    width: 28,
    height: 28,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#fff',
  },

  // CAMPOS
  formContainer: {
    marginBottom: 40,
  },
  label: {
    fontSize: 13,
    fontWeight: '500',
    color: '#333',
    marginBottom: 4,
  },
  input: {
    height: 42,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 10,
    marginBottom: 14,
    fontSize: 14,
    color: '#111',
    backgroundColor: '#fff',
  },

  // BOTÕES
  buttonsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 30,
  },
  cancelButton: {
    flex: 1,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 30,
    paddingVertical: 12,
    alignItems: 'center',
    marginRight: 10,
  },
  cancelText: {
    color: '#333',
    fontWeight: '600',
  },
  saveButton: {
    flex: 1,
    backgroundColor: '#E74C3C',
    borderRadius: 30,
    paddingVertical: 12,
    alignItems: 'center',
  },
  saveText: {
    color: '#fff',
    fontWeight: '600',
  },
});
