import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ImageBackground,
  ScrollView,
  Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

// IMPORTANDO O MODAL
import ModalVerificacao from './verificacaosemLogin';

const { width } = Dimensions.get('window');

export default function Login() {
  const navigation = useNavigation<any>();
  const [activeBanner, setActiveBanner] = useState(0);

  // CONTROLAR VISIBILIDADE DO MODAL
  const [modalVisible, setModalVisible] = useState(false);

  const banners = [
    require('../assets/DroppzProdutosFlyer2.png'),
    require('../assets/DroppzProdutosFlyer2.png'),
  ];

  const handleScroll = (event: any) => {
    const slide = Math.ceil(
      event.nativeEvent.contentOffset.x / event.nativeEvent.layoutMeasurement.width
    );
    if (slide !== activeBanner) {
      setActiveBanner(slide);
    }
  };

  return (
    <ImageBackground
      source={require('../assets/DroppzFundoRoxo.png')}
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.container}>

        {/* Carrossel */}
        <View style={styles.bannerContainer}>
          <ScrollView
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onScroll={handleScroll}
            scrollEventThrottle={16}
          >
            {banners.map((img, index) => (
              <Image
                key={index}
                source={img}
                style={styles.banner}
                resizeMode="contain"
              />
            ))}
          </ScrollView>

          {/* Indicadores */}
          <View style={styles.dotContainer}>
            {banners.map((_, index) => (
              <Ionicons
                key={index}
                name={activeBanner === index ? 'ellipse' : 'ellipse-outline'}
                size={11}
                color="#00D8B6"
                style={{ marginHorizontal: 4, marginBottom: 10, paddingBottom: 10 }}
              />
            ))}
          </View>
        </View>

        {/* Botão Logar */}
        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate('LoginRegistrarnumber')}
        >
          <Text style={styles.buttonText}>Log in</Text>
        </TouchableOpacity>

        {/* Texto Register Later */}
        <TouchableOpacity
          style={styles.linkContainer}
          onPress={() => navigation.navigate('Inicio')}
        >
          <Text style={styles.linkText}> Register Later</Text>

          <View style={styles.iconCircle}>
            <Ionicons name="arrow-forward" size={20} color="#fff" />
          </View>
        </TouchableOpacity>

        {/* Seta roxa – ABRE O MODAL */}
        <TouchableOpacity
          style={styles.linkContainer}
          onPress={() => setModalVisible(true)}
        >
          <View style={styles.iconCircle2}>
            <Ionicons name="arrow-forward" size={20} color="#fff" />
          </View>
        </TouchableOpacity>

        {/* MODAL VERIFICAÇÃO */}
        <ModalVerificacao
          visible={modalVisible}
          onClose={() => setModalVisible(false)}
        />

      </View>
    </ImageBackground>
  );
}

/* ===========================================================
   ESTILOS
=========================================================== */

const styles = StyleSheet.create({
  background: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  container: {
    flex: 1,
    paddingHorizontal: 10,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(255, 255, 255, 0.0)',
  },
  bannerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  banner: {
    width: width,
    height: '93%',
    top: 45,
  },
  dotContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 10,
  },
  button: {
    width: '100%',
    backgroundColor: '#1e232c',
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
    marginBottom: 40,
  },
  linkText: {
    color: '#00D8B6',
    fontSize: 19,
    marginLeft: 10,
    padding: 4,
  },
  iconCircle2: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#4c0661ff',
    alignItems: 'center',
    justifyContent: 'center',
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
