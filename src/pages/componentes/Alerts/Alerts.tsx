import React, { useState, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  Modal,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";

import MenuBottom from "../../Home/MenuBottom";

const screenWidth = Dimensions.get("window").width;

export default function Alerts() {
  const navigation = useNavigation();
  const scrollRef = useRef<ScrollView>(null);

  const [modalVisible, setModalVisible] = useState(false);
  const [deleteModalVisible, setDeleteModalVisible] = useState(false);

  const [selectedAlert, setSelectedAlert] = useState("");
  const [selectedToDelete, setSelectedToDelete] = useState("");

  const [myList, setMyList] = useState([
    "Shoes",
    "TV",
    "Eletronics",
    "Kitchen",
  ]);

  const suggestions = [
    { name: "Sneakers", img: require("../../assets/freezer.png") },
    { name: "Smartphone", img: require("../../assets/freezer.png") },
    { name: "Laptop", img: require("../../assets/freezer.png") },
    { name: "Watch", img: require("../../assets/freezer.png") },
    { name: "Air Fryer", img: require("../../assets/freezer.png") },
  ];

  return (
    <View style={styles.container}>
      {/* 🔵 HEADER */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        >
          <Ionicons name="chevron-back" size={24} color="#111" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>My Alerts</Text>
      </View>

      {/* 🔵 CONTEÚDO */}
      <ScrollView contentContainerStyle={{ padding: 20, backgroundColor: "#F1F5F8" }}>

        {/* 🔴 Título principal */}
        <Text style={{ fontSize: 26, fontWeight: "800", color: "#d60000" }}>
          <Ionicons name="flag-outline" size={22} color="#d60000" /> Craving
        </Text>
        <Text style={{ fontSize: 26, fontWeight: "800", marginTop: -5, left: 25 }}>
          alerts
        </Text>

        {/* 🔵 Alert Suggestions */}
        <Text style={{ fontSize: 18, fontWeight: "700", marginTop: 25, marginBottom: 10 }}>
          Alert suggestions
        </Text>

        {/* Cards horizontais */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {suggestions.map((item, index) => (
            <View
              key={index}
              style={styles.suggestionCard}
            >
              <Image
                source={item.img}
                style={{ width: 60, height: 60 }}
                resizeMode="contain"
              />
              <Text style={{ fontSize: 13, fontWeight: "600", marginTop: 8 }}>
                {item.name}
              </Text>

              <TouchableOpacity
                onPress={() => {
                  setSelectedAlert(item.name);
                  setModalVisible(true);
                }}
                style={styles.addButton}
              >
                <Ionicons name="add" size={20} color="#fff" />
              </TouchableOpacity>
            </View>
          ))}
        </ScrollView>

        {/* 🔵 My List */}
        <Text style={{ fontSize: 18, fontWeight: "700", marginTop: 30, marginBottom: 10 }}>
          ✔ My list
        </Text>

        {myList.map((item, index) => (
          <View key={index} style={styles.listItem}>
            <View style={{ flexDirection: "row", alignItems: "center" }}>
              <Ionicons name="flag" size={20} color="#00c853" style={{ marginRight: 10 }} />
              <Text style={{ fontSize: 16 }}>{item}</Text>
            </View>

            <TouchableOpacity
              onPress={() => {
                setSelectedToDelete(item);
                setDeleteModalVisible(true);
              }}
            >
              <Ionicons name="trash-outline" size={22} color="#444" />
            </TouchableOpacity>
          </View>
        ))}
      </ScrollView>

      {/* 🔵 MODAL DE ADIÇÃO */}
      <Modal transparent visible={modalVisible} animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <View style={styles.iconCircle}>
              <Ionicons name="flag" size={20} color="#fff" />
            </View>

            <Text style={styles.modalText}>
              Do you want to add this "
              <Text style={{ fontWeight: "bold" }}>{selectedAlert}</Text>
              " alert to your list?
            </Text>

            <TouchableOpacity
              onPress={() => setModalVisible(false)}
              style={styles.btnCancel}
            >
              <Text style={styles.btnCancelText}>Cancel</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => {
                setMyList((prev) => [...prev, selectedAlert]);
                setModalVisible(false);
              }}
              style={styles.btnSave}
            >
              <Text style={styles.btnSaveText}>Save</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* 🔵 MODAL DE REMOÇÃO */}
      <Modal transparent visible={deleteModalVisible} animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <View style={styles.iconCircle}>
              <Ionicons name="trash" size={20} color="#fff" />
            </View>

            <Text style={styles.modalText}>
              Do you want to remove this "
              <Text style={{ fontWeight: "bold" }}>{selectedToDelete}</Text>
              " alert from your list?
            </Text>

            <TouchableOpacity
              onPress={() => setDeleteModalVisible(false)}
              style={styles.btnCancel}
            >
              <Text style={styles.btnCancelText}>Cancel</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => {
                setMyList(prev => prev.filter(item => item !== selectedToDelete));
                setDeleteModalVisible(false);
              }}
              style={styles.btnSave}
            >
              <Text style={styles.btnSaveText}>Remove</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* 🔵 MENU FLUTUANTE */}
      <View style={styles.menuFloating}>
        <MenuBottom />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },

  header: {
    height: 120,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 15,
    backgroundColor: "#fff",
    elevation: 4,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 3,
    paddingTop: 10,
  },
  backButton: {
    position: "absolute",
    left: 15,
    borderRadius: 10,
    backgroundColor: "#fff",
    padding: 8,
    borderColor: "#eee",
    borderWidth: 1,
  },
  headerTitle: { fontSize: 18, fontWeight: "600" },

  suggestionCard: {
    backgroundColor: "#fff",
    borderRadius: 12,
    elevation: 3,
    width: 120,
    padding: 12,
    marginRight: 18,
    alignItems: "center",
  },
  addButton: {
    backgroundColor: "#04A251",
    width: 25,
    height: 25,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    left: 55,
    top: 12,
  },

  listItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 12,
    elevation: 2,
    marginBottom: 12,
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "flex-end",
  },
  modalBox: {
    backgroundColor: "#fff",
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    padding: 25,
    alignItems: "center",
  },

  iconCircle: {
    width: 40,
    height: 40,
    borderRadius: 30,
    backgroundColor: "#d60000",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 15,
  },

  modalText: {
    fontSize: 18,
    textAlign: "center",
    marginBottom: 25,
  },

  btnCancel: {
    backgroundColor: "#ffd6d6",
    paddingVertical: 14,
    width: "100%",
    borderRadius: 30,
    alignItems: "center",
    marginBottom: 10,
  },
  btnCancelText: {
    color: "#c30000",
    fontSize: 16,
    fontWeight: "600",
  },
  btnSave: {
    backgroundColor: "#d60000",
    paddingVertical: 14,
    width: "100%",
    borderRadius: 30,
    alignItems: "center",
  },
  btnSaveText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },

  menuFloating: {
    position: "absolute",
    bottom: 30,
    left: 3,
    right: 3,
    borderRadius: 20,
    elevation: 10,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
});
