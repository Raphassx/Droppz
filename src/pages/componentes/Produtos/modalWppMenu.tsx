// modalWppMenu.tsx
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Modal, Dimensions, Linking } from 'react-native';

const { width, height } = Dimensions.get('window');

interface Props {
  modalVisible: boolean;
  setModalVisible: (visible: boolean) => void;
}

export default function ModalWppMenu({ modalVisible, setModalVisible }: Props) {
  // Número de exemplo (substitua pelo número real)
  const phoneNumber = '+5592992965208';

  // Função para abrir o WhatsApp
  const openWhatsApp = () => {
    const url = `https://wa.me/${phoneNumber}`;
    Linking.canOpenURL(url)
      .then((supported) => {
        if (supported) {
          Linking.openURL(url);
        } else {
          alert('WhatsApp não está instalado.');
        }
      })
      .catch((err) => console.error(err));
  };

  return (
    <Modal
      animationType="fade"
      transparent={true}
      visible={modalVisible}
      onRequestClose={() => setModalVisible(false)}
    >
      {/* Fundo escurecido */}
      <View style={styles.overlay}>
        {/* Modal centralizado */}
        <View style={styles.modalContainer}>
          <Text style={styles.modalTitle}>Do you want to send the product via WhatsApp?</Text>
          <Text style={styles.modalText}>
            Clicking will redirect you to WhatsApp with the link to the selected product.
          </Text>

          <View style={styles.buttonsRow}>
            {/* Cancelar */}
            <TouchableOpacity
              style={[styles.button, styles.cancelButton]}
              onPress={() => setModalVisible(false)}
            >
              <Text style={styles.cancelText}>Cancel</Text>
            </TouchableOpacity>

            {/* Confirmar */}
            <TouchableOpacity
              style={[styles.button, styles.confirmButton]}
              onPress={() => {
                setModalVisible(false);
                openWhatsApp();
              }}
            >
              <Text style={styles.confirmText}>Send</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

// === ESTILOS ===
const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    width: width * 0.8,
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    elevation: 5,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 10,
    textAlign: 'center',
  },
  modalText: {
    fontSize: 14,
    color: '#555',
    marginBottom: 20,
    textAlign: 'center',
  },
  buttonsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  button: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  cancelButton: {
    backgroundColor: '#e2e8f0',
    marginRight: 10,
  },
  confirmButton: {
    backgroundColor: '#25D366',
    marginLeft: 10,
  },
  cancelText: {
    fontWeight: '600',
    color: '#555',
  },
  confirmText: {
    fontWeight: '600',
    color: '#fff',
  },
});
