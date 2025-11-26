import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Dimensions,
  Modal
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRoute, useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import MenuProdutoInterno from './MenuProdutoInterno';
import ModalWppMenu from './modalWppMenu';

const { width } = Dimensions.get("window");

// =====================================================
// === MODAL DE CONFIRMAÇÃO DE DESATIVAÇÃO =============
// =====================================================

type ModalConfirmProps = {
  visible: boolean;
  onCancel: () => void;
  onConfirm: () => void;
};

function ModalConfirm({ visible, onCancel, onConfirm }: ModalConfirmProps) {
  return (
    <Modal transparent visible={visible} animationType="fade">
      <View style={flagModalStyles.overlay}>
        <View style={flagModalStyles.container}>

          <Text style={[flagModalStyles.title, { textAlign: "center" }]}>
            Deseja realmente desativar o alerta?
          </Text>

          <View style={[flagModalStyles.footer, { marginTop: 20 }]}>
            <TouchableOpacity style={flagModalStyles.cancelBtn} onPress={onCancel}>
              <Text style={flagModalStyles.cancelText}>Cancel</Text>
            </TouchableOpacity>

            <TouchableOpacity style={flagModalStyles.okBtn} onPress={onConfirm}>
              <Text style={flagModalStyles.okText}>Yes</Text>
            </TouchableOpacity>
          </View>

        </View>
      </View>
    </Modal>
  );
}

// =====================================================
// === MODAL PRINCIPAL DO ALERTA FLAG ==================
// =====================================================

type ModalFlagAlertProps = {
  visible: boolean;
  flagged: boolean;
  onClose: () => void;
  onActivate: () => void;
  onRequestDeactivate: () => void;
};

function ModalFlagAlert({
  visible,
  flagged,
  onClose,
  onActivate,
  onRequestDeactivate
}: ModalFlagAlertProps) {

  return (
    <Modal transparent visible={visible} animationType="fade">
      <View style={flagModalStyles.overlay}>
        <View style={flagModalStyles.container}>

          {/* HEADER */}
          <View style={flagModalStyles.header}>
            <View style={{ flexDirection: "row", alignItems: "center" }}>
              <Ionicons name="checkmark-circle-outline" size={20} color="#d00" />

              <Text style={flagModalStyles.title}>
                Ative o alerta de{"\n"}
                <Text style={{ fontWeight: "700", fontSize: 25 }}>Freezers</Text>
              </Text>
            </View>

            <TouchableOpacity onPress={onClose}>
              <Ionicons name="close" size={22} color="#333" />
            </TouchableOpacity>
          </View>

          {/* IMAGEM */}
          <Image
            source={require("../../assets/freezer.png")}
            style={flagModalStyles.image}
            resizeMode="contain"
          />

          {/* RODAPÉ COM BOTÕES */}
          <View style={flagModalStyles.footer}>

            <TouchableOpacity style={flagModalStyles.cancelBtn} onPress={onClose}>
              <Text style={flagModalStyles.cancelText}>Cancel</Text>
            </TouchableOpacity>

            {/* Se ainda não está ativado → Activate */}
            {!flagged ? (
              <TouchableOpacity style={flagModalStyles.okBtn} onPress={onActivate}>
                <Text style={flagModalStyles.okText}>Activate</Text>
              </TouchableOpacity>
            ) : (
              /* Se já está ativado → Deactivate */
              <TouchableOpacity style={flagModalStyles.okBtn} onPress={onRequestDeactivate}>
                <Text style={flagModalStyles.okText}>Deactivate</Text>
              </TouchableOpacity>
            )}

          </View>

        </View>
      </View>
    </Modal>
  );
}

// =====================================================
// === SEÇÃO EXTRA DO PRODUTO ==========================
// =====================================================

function ProductExtraSection() {
  const [likes, setLikes] = React.useState(2154);
  const [liked, setLiked] = React.useState(false);
  const [disliked, setDisliked] = React.useState(false);

  // controle do alerta flag
  const [flagged, setFlagged] = React.useState(false);

  // modais
  const [flagModal, setFlagModal] = React.useState(false);
  const [confirmDeactivate, setConfirmDeactivate] = React.useState(false);
  const [modalVisible, setModalVisible] = React.useState(false);

  return (
    <View style={extraStyles.container}>
      <View style={extraStyles.actionRow}>

        {/* FLAG */}
        <TouchableOpacity
          style={extraStyles.flagButton}
          onPress={() => setFlagModal(true)}
        >
          <Ionicons
            name={flagged ? "flag" : "flag-outline"}
            size={24}
            color={flagged ? "#FFD700" : "#555"}
          />
        </TouchableOpacity>

        {/* LIKE / DISLIKE */}
        <View style={extraStyles.likeDislikeContainer}>
          <TouchableOpacity
            style={extraStyles.iconButtonRound}
            onPress={() => {
              if (!liked) {
                setLikes(likes + 1);
                setLiked(true);
                if (disliked) setDisliked(false);
              } else {
                setLikes(likes - 1);
                setLiked(false);
              }
            }}
          >
            <Ionicons
              name={liked ? "thumbs-up" : "thumbs-up-outline"}
              size={24}
              color={liked ? '#2ecc71' : '#555'}
            />
          </TouchableOpacity>

          <Text style={extraStyles.likeCount}>{likes}</Text>

          <TouchableOpacity
            style={extraStyles.iconButtonRound}
            onPress={() => {
              setDisliked(!disliked);
              if (liked) setLiked(false);
            }}
          >
            <Ionicons
              name={disliked ? "thumbs-down" : "thumbs-down-outline"}
              size={24}
              color={disliked ? '#ff2d2d' : '#555'}
            />
          </TouchableOpacity>
        </View>

        {/* WHATSAPP */}
        <TouchableOpacity
          style={extraStyles.whatsappButton}
          onPress={() => setModalVisible(true)}
        >
          <Ionicons name="logo-whatsapp" size={25} color="#2ecc71" />
        </TouchableOpacity>
      </View>

      {/* MENU INTERNO */}
      <MenuProdutoInterno />

      {/* Modal WhatsApp */}
      {modalVisible && (
        <ModalWppMenu modalVisible={modalVisible} setModalVisible={setModalVisible} />
      )}

      {/* Modal principal do alerta */}
      <ModalFlagAlert
        visible={flagModal}
        flagged={flagged}
        onClose={() => setFlagModal(false)}
        onActivate={() => {
          setFlagged(true);
          setFlagModal(false);
        }}
        onRequestDeactivate={() => {
          setFlagModal(false);
          setConfirmDeactivate(true);
        }}
      />

      {/* Confirmação de desativar */}
      <ModalConfirm
        visible={confirmDeactivate}
        onCancel={() => setConfirmDeactivate(false)}
        onConfirm={() => {
          setFlagged(false);
          setConfirmDeactivate(false);
        }}
      />
    </View>
  );
}

// =====================================================
// === PÁGINA PRINCIPAL PRODUTO ========================
// =====================================================

export default function Produto() {
  const route = useRoute();
  const navigation = useNavigation();
  const { produto } = route.params as any;

  const [currentIndex, setCurrentIndex] = React.useState(0);
  const [progress] = React.useState(0.10);
  const [favorito, setFavorito] = React.useState(false);

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: '#fff', paddingTop: 35 }}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingBottom: 40 }}
    >
      {/* HEADER */}
      <View style={styles.topHeader}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="chevron-back" size={26} color="#222" />
        </TouchableOpacity>

        <View style={styles.headerCenter}>
          <Image source={require('../../assets/bemol-icon.png')} style={styles.storeLogo} />
          <View style={{ marginLeft: 8 }}>
            <Text style={styles.promoLabel}>Store promotion</Text>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Text style={styles.storeName}>{produto.store}</Text>
              <Ionicons name="checkmark-circle" size={14} color="#2ecc71" style={{ marginLeft: 4 }} />
            </View>
          </View>
        </View>

        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <Ionicons name="time-outline" size={18} color="#555" />
          <Text style={styles.timeText}> 4 min</Text>
        </View>
      </View>

      {/* CARD PRINCIPAL */}
      <View style={styles.card}>
        <View style={styles.headerRow}>
          <View style={styles.headerInfo}>
            <Text style={styles.store}>Portable electrics</Text>
          </View>
          <Text style={styles.categoryRight}>
            <Ionicons name="trending-down-outline" size={18} color="#000" /> Lowest price
          </Text>
        </View>

        {/* Carrossel */}
        <View style={styles.imageWrapper}>
          <ScrollView
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onScroll={(e) => {
              const index = Math.round(e.nativeEvent.contentOffset.x / width);
              setCurrentIndex(index);
            }}
            scrollEventThrottle={16}
          >
            <Image style={styles.productImage} source={require('../../assets/geladeiraDroppz.png')} />
            <Image style={styles.productImage} source={require('../../assets/geladeiraDroppzDentro.png')} />
            <Image style={styles.productImage} source={require('../../assets/geladeiraDroppzAtras.png')} />
          </ScrollView>

          <TouchableOpacity
            style={[styles.heartBtn, favorito && { backgroundColor: '#ff2d2d', borderColor: '#ff2d2d' }]}
            onPress={() => setFavorito(!favorito)}
          >
            <Ionicons name="heart" size={18} color={favorito ? "#fff" : "#999"} />
          </TouchableOpacity>

          <View style={styles.pageIndicator}>
            <Text style={styles.pageText}>{currentIndex + 1}/3</Text>
          </View>
        </View>

        <View style={styles.lowestRow}>
          <Ionicons name="trending-down-outline" size={18} color="#20c997" />
          <Text style={styles.lowestText}>Lowest price in the last 90 days!</Text>
        </View>

        <View style={styles.progressBarContainer}>
          <LinearGradient
            colors={['#ff6700', '#3b82f6', '#20c997']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.progressFill}
          />
          <View style={[styles.progressThumb, { left: `${progress * 100}%` }]} />
        </View>

        <Text style={styles.title}>{produto.title}</Text>

        <View style={styles.pricesRow}>
          <Text style={styles.price}>R$ {produto.price.toFixed(3)}</Text>
          {produto.oldPrice > 0 && (
            <Text style={styles.oldPrice}>R$ {produto.oldPrice.toFixed(3)}</Text>
          )}
        </View>

        <TouchableOpacity style={styles.btn}>
          <Text style={styles.btnText}>Get Promotion</Text>
        </TouchableOpacity>

        {/* Seção extra */}
        <ProductExtraSection />
      </View>
    </ScrollView>
  );
}

// =====================================================
// === ESTILOS ORIGINAIS ===============================
// =====================================================

const styles = StyleSheet.create({
  topHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 15, paddingVertical: 12, backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#eee', marginBottom: 5 },
  backButton: { borderRadius: 10, backgroundColor: '#fff', padding: 8, borderColor: '#eee', borderWidth: 1 },
  headerCenter: { flexDirection: 'row', alignItems: 'center' },
  storeLogo: { width: 32, height: 32, borderRadius: 16, resizeMode: 'contain' },
  promoLabel: { fontSize: 11, color: '#888' },
  storeName: { fontSize: 14, fontWeight: '600', color: '#222' },
  timeText: { fontSize: 13, color: '#555' },
  card: { backgroundColor: '#fff', paddingBottom: 20, borderRadius: 12, marginVertical: 15, overflow: 'hidden' },
  headerRow: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 15, paddingTop: 10 },
  headerInfo: { flexDirection: 'row', marginLeft: 5 },
  store: { fontSize: 16, fontWeight: '600' },
  categoryRight: { marginLeft: 'auto', fontSize: 13, color: '#777' },
  imageWrapper: { marginTop: 10, width: width, height: 260 },
  productImage: { width: width, height: "100%", resizeMode: "contain" },
  pageIndicator: { position: 'absolute', bottom: 10, right: 15, backgroundColor: 'rgba(0,0,0,0.2)', borderRadius: 10, paddingHorizontal: 8, paddingVertical: 2 },
  pageText: { color: '#fff', fontSize: 12 },
  lowestRow: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 15, marginTop: 10 },
  lowestText: { fontSize: 13, color: '#555' },
  title: { fontSize: 15, fontWeight: '600', paddingHorizontal: 15, marginTop: 10 },
  pricesRow: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 15, marginTop: 5 },
  price: { fontSize: 22, fontWeight: 'bold', color: 'red' },
  oldPrice: { marginLeft: 10, fontSize: 16, textDecorationLine: 'line-through', color: '#777' },
  btn: { backgroundColor: '#ff2d2d', width: '90%', alignSelf: 'center', paddingVertical: 12, borderRadius: 10, marginTop: 10 },
  btnText: { textAlign: 'center', color: '#fff', fontWeight: '700', fontSize: 16 },
  heartBtn: { position: 'absolute', top: 15, right: 15, backgroundColor: '#fff', borderRadius: 20, padding: 6, borderWidth: 1, borderColor: '#ccc', justifyContent: 'center', alignItems: 'center' },
  progressBarContainer: { height: 10, width: '90%', backgroundColor: '#e2e8f0', borderRadius: 5, overflow: 'hidden', alignSelf: 'center', marginTop: 8, position: 'relative' },
  progressFill: { width: '100%', height: '100%', borderRadius: 5 },
  progressThumb: { position: 'absolute', top: -2, width: 13, height: 13, borderRadius: 8.5, backgroundColor: '#fff', borderWidth: 2, borderColor: '#ff2d2d', transform: [{ translateX: -8.5 }] },
});

// =====================================================
// === ESTILOS DA SEÇÃO EXTRA ==========================
// =====================================================

const extraStyles = StyleSheet.create({
  container: { marginTop: 15, paddingHorizontal: 15 },
  actionRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  flagButton: { borderRadius: 25, borderWidth: 1, borderColor: '#ececec', padding: 8, justifyContent: 'center', alignItems: 'center' },
  likeDislikeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    borderRadius: 25,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: '#ececec'
  },
  iconButtonRound: { justifyContent: 'center', alignItems: 'center', marginHorizontal: 10 },
  likeCount: { fontSize: 16, fontWeight: '600', color: '#555', marginHorizontal: 8, alignSelf: 'center' },
  whatsappButton: { borderRadius: 25, borderWidth: 1, borderColor: '#ececec', padding: 8, justifyContent: 'center', alignItems: 'center' },
});

// =====================================================
// === ESTILOS DO MODAL FLAG ===========================
// =====================================================

const flagModalStyles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.45)",
    justifyContent: "center",
    alignItems: "center",
  },
  container: {
    width: "80%",
    backgroundColor: "#fff",
    borderRadius: 18,
    padding: 20,
    alignItems: "center",
  },
  header: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
    alignItems: "center",
  },
  title: { 
    fontSize: 16, 
    fontWeight: "600", 
    marginLeft: 6, 
    color: "#222" 
  },
  image: { width: 170, height: 140, marginVertical: 15 },
  footer: { flexDirection: "row", width: "100%", justifyContent: "space-between" },
  cancelBtn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 25,
    borderWidth: 1,
    borderColor: "#ccc",
    marginRight: 10,
    alignItems: "center",
  },
  okBtn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 25,
    backgroundColor: "#d00",
    marginLeft: 10,
    alignItems: "center",
  },
  cancelText: { color: "#333", fontSize: 16 },
  okText: { color: "#fff", fontSize: 16, fontWeight: "700" },
});
