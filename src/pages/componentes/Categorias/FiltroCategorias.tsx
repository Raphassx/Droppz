import React, { useState } from "react";
import {
  View,
  Text,
  Modal,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

type Props = {
  visible: boolean;
  onClose: () => void;
};

export default function FiltroCategorias({ visible, onClose }: Props) {
  const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

  const [showMore, setShowMore] = useState(false);

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent
      statusBarTranslucent
    >
      <View style={styles.overlay}>
        <View style={styles.modalBox}>

          {/* 🔵 Header */}
          <View style={styles.header}>
            <Text style={styles.title}>Filter</Text>

            <TouchableOpacity onPress={onClose}>
              <Ionicons name="close" size={26} color="#333" />
            </TouchableOpacity>
          </View>

          <ScrollView showsVerticalScrollIndicator={false}>

            {/* 🔵 A-Z FILTER */}
            <Text style={styles.sectionTitle}>All Categories from A to Z</Text>

            <View style={styles.alphabetContainer}>
              {alphabet.map((letter) => (
                <Text key={letter} style={styles.letter}>
                  {letter}
                </Text>
              ))}
            </View>

            {/* 🔵 CATEGORIAS */}
            <View style={styles.categoryBlock}>
              <Text style={styles.categoryTitle}>Air and Ventilation</Text>
              <Text style={styles.item}>Air conditioner</Text>
              <Text style={styles.item}>Fans and Circulators</Text>
              <Text style={styles.item}>Air coolers</Text>
              <Text style={styles.item}>Humidifiers</Text>

              {!showMore && (
                <TouchableOpacity
                  onPress={() => setShowMore(true)}
                  style={styles.moreBtn}
                >
                  <Text style={styles.moreBtnText}>
                    see more subcategories ▼
                  </Text>
                </TouchableOpacity>
              )}

              {showMore && (
                <View style={{ marginTop: 10 }}>
                  <Text style={styles.item}>Dehumidifiers</Text>
                  <Text style={styles.item}>Air Filters</Text>
                  <Text style={styles.item}>Ventilation Kits</Text>
                </View>
              )}
            </View>

            {/* 🔵 OUTRAS SEÇÕES */}
            <View style={styles.categoryBlock}>
              <Text style={styles.categoryTitle}>Automotive</Text>
              <Text style={styles.item}>Automotive Accessories</Text>
              <Text style={styles.item}>Motorcycles</Text>
            </View>

            <View style={styles.categoryBlock}>
              <Text style={styles.categoryTitle}>Drinks</Text>
              <Text style={styles.item}>Automotive Accessories</Text>
              <Text style={styles.item}>Motorcycles</Text>
            </View>

            <View style={{ height: 80 }} />
          </ScrollView>

          {/* 🔵 FOOTER BUTTONS */}
          <View style={styles.footer}>
            <TouchableOpacity style={styles.clearBtn}>
              <Text style={styles.clearText}>Clear</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.filterBtn}>
              <Text style={styles.filterText}>Filter</Text>
            </TouchableOpacity>
          </View>

        </View>
      </View>
    </Modal>
  );
}



const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.55)",
    justifyContent: "flex-end",
  },

  modalBox: {
    backgroundColor: "#fff",
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    paddingHorizontal: 20,
    paddingTop: 20,
    maxHeight: "90%",
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 15,
  },

  title: {
    fontSize: 22,
    fontWeight: "bold",
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: "bold",
    marginTop: 10,
    marginBottom: 10,
  },

  alphabetContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginBottom: 15,
  },

  letter: {
    fontSize: 15,
    width: 25,
    marginBottom: 5,
    color: "#333",
  },

  categoryBlock: {
    marginBottom: 25,
  },

  categoryTitle: {
    fontSize: 17,
    fontWeight: "bold",
    marginBottom: 10,
    color: "#000",
  },

  item: {
    fontSize: 15,
    color: "#444",
    marginBottom: 6,
    paddingLeft: 5,
  },

  moreBtn: {
    marginTop: 10,
  },

  moreBtnText: {
    color: "#d33",
    fontSize: 14,
    fontWeight: "600",
  },

  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 15,
    paddingBottom: 25,
  },

  clearBtn: {
    borderWidth: 2,
    borderColor: "#d33",
    paddingVertical: 12,
    paddingHorizontal: 28,
    borderRadius: 30,
  },

  clearText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#d33",
  },

  filterBtn: {
    backgroundColor: "#d33",
    paddingVertical: 12,
    paddingHorizontal: 32,
    borderRadius: 30,
  },

  filterText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#fff",
  },
});
