import React, { useState, useEffect } from 'react';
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

  const [perfil, setPerfil] = useState({
    nome: 'Diogo dos Reis Calderaro',
    nascimento: '19/06/1999',
    telefone: '(92) 9 8584-1744',
    email: 'diogocalderaro@gmail.com',
    cidade: 'Manaus - Amazonas',
    endereco: 'Rua 21, 774 - Parque Dez de Novembro',
  });

  // 📸 Pedir permissão para acessar galeria
  useEffect(() => {
    (async () => {
      const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (status !== 'granted') {
        alert('Precisamos de permissão para acessar suas fotos!');
      }
    })();
  }, []);

  // 📸 Escolher imagem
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
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="chevron-back" size={24} color="#111" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Profile</Text>
        <View style={{ width: 24 }} />
      </View>

      {/* FOTO DE PERFIL */}
      <View style={styles.profileContainer}>
        <View style={styles.avatarWrapper}>
          {image ? (
            <Image source={{ uri: image }} style={styles.avatarImage} />
          ) : (
            <View style={styles.avatarPlaceholder}>
              <Ionicons name="person" size={50} color="#bbb" />
            </View>
          )}

          <TouchableOpacity style={styles.cameraButton} onPress={pickImage}>
            <Ionicons name="camera" size={18} color="#fff" />
          </TouchableOpacity>
        </View>
      </View>

      {/* CAMPOS */}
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
    width: 110,
    height: 110,
  },
  avatarPlaceholder: {
    width: 110,
    height: 110,
    borderRadius: 55,
    backgroundColor: '#e0e0e0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarImage: {
    width: 110,
    height: 110,
    borderRadius: 55,
  },
  cameraButton: {
    position: 'absolute',
    bottom: 2,
    right: 2,
    backgroundColor: '#E74C3C',
    borderRadius: 16,
    width: 32,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#fff',
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowOffset: { width: 1, height: 1 },
    shadowRadius: 3,
    elevation: 3,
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
