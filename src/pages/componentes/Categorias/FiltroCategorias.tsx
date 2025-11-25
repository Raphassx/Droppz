// 📁 FiltroCategorias.tsx
import React from "react";
import { View, Text, Modal, StyleSheet, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";

type Props = {
  visible: boolean;
  onClose: () => void;
};

export default function FiltroCategorias({ visible, onClose }: Props) {
  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent
      statusBarTranslucent
    >
      {/* Fundo escurecido */}
      <View style={styles.overlay}>
        <View style={styles.modalBox}>

          {/* Cabeçalho */}
          <View style={styles.header}>
            <Text style={styles.title}>Filtros</Text>

            <TouchableOpacity onPress={onClose}>
              <Ionicons name="close" size={24} color="#333" />
            </TouchableOpacity>
          </View>

          {/* Conteúdo dos filtros (AQUI VOCÊ VAI COLOCAR SUAS OPÇÕES) */}
          <View style={styles.content}>
            <Text style={{ fontSize: 16 }}>Conteúdo dos filtros aqui...</Text>
          </View>

        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "flex-end",
  },
  modalBox: {
    backgroundColor: "#fff",
    padding: 20,
    borderTopRightRadius: 20,
    borderTopLeftRadius: 20,
    minHeight: "40%",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 15,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
  },
  content: {
    marginTop: 10,
  },
});
