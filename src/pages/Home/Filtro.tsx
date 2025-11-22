// 📁 Filtro.tsx
import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Modal,
  TouchableOpacity,
  Switch,
  TextInput,
  Platform
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Slider from "@react-native-community/slider";
import DateTimePicker from "@react-native-community/datetimepicker";

interface Props {
  modalVisible: boolean;
  setModalVisible: (v: boolean) => void;

  priceRange: [number, number];
  setPriceRange: (v: [number, number]) => void;

  hideClosed: boolean;
  setHideClosed: (v: boolean) => void;

  viewMode: "list" | "grid";
  setViewMode: (v: "list" | "grid") => void;

  personalizeEnabled: boolean;
  setPersonalizeEnabled: (v: boolean) => void;

  produtoNome: string;
  setProdutoNome: (v: string) => void;

  produtoMarca: string;
  setProdutoMarca: (v: string) => void;

  produtoData: string;
  setProdutoData: (v: string) => void;

  showDatePicker: boolean;
  setShowDatePicker: (v: boolean) => void;

  dateTemp: Date;
  setDateTemp: (v: Date) => void;

  resetFilters: () => void;
}

export default function Filtro({
  modalVisible,
  setModalVisible,
  priceRange,
  setPriceRange,
  hideClosed,
  setHideClosed,
  viewMode,
  setViewMode,
  personalizeEnabled,
  setPersonalizeEnabled,
  produtoNome,
  setProdutoNome,
  produtoMarca,
  setProdutoMarca,
  produtoData,
  setProdutoData,
  showDatePicker,
  setShowDatePicker,
  dateTemp,
  setDateTemp,
  resetFilters,
}: Props) {
  
  const onChangeDate = (event: any, selectedDate?: Date) => {
    setShowDatePicker(Platform.OS === "ios");
    if (selectedDate) {
      setDateTemp(selectedDate);
      const formatted = selectedDate.toISOString().split("T")[0]; // yyyy-mm-dd
      setProdutoData(formatted);
    }
  };

  return (
    <Modal animationType="slide" transparent={true} visible={modalVisible}>
      <View style={styles.modalBackground}>
        <View style={styles.modalContainer}>
          
          {/* HEADER */}
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Filters</Text>
            <TouchableOpacity onPress={resetFilters}>
              <Text style={styles.clearText}>Clear</Text>
            </TouchableOpacity>
          </View>

          {/* CONTENT */}
          <ScrollView showsVerticalScrollIndicator={false}>
            
            {/* PRICE RANGE */}
            <Text style={styles.sectionTitle}>Price</Text>
            <View style={styles.priceLabels}>
              <Text>R$ 0</Text>
              <Text>R${priceRange[0]}</Text>
              <Text>R${priceRange[1]}</Text>
              <Text>R$ 4.000</Text>
            </View>

            <View style={{ marginHorizontal: 10 }}>
              <Slider
                minimumValue={0}
                maximumValue={4000}
                step={10}
                value={priceRange[0]}
                onValueChange={(val) => {
                  if (val <= priceRange[1]) setPriceRange([val, priceRange[1]]);
                }}
                minimumTrackTintColor="#E74C3C"
                maximumTrackTintColor="#ccc"
              />
              <Slider
                minimumValue={0}
                maximumValue={4000}
                step={10}
                value={priceRange[1]}
                onValueChange={(val) => {
                  if (val >= priceRange[0]) setPriceRange([priceRange[0], val]);
                }}
                minimumTrackTintColor="#E74C3C"
                maximumTrackTintColor="#ccc"
              />
            </View>

            {/* VIEW MODE */}
            <Text style={styles.sectionTitle}>Exhibition</Text>

            <View style={styles.viewModeRow}>
              <TouchableOpacity
                style={[styles.viewModeButton, viewMode === "list" && styles.viewModeActive]}
                onPress={() => setViewMode("list")}
              >
                <Ionicons
                  name="list"
                  size={24}
                  color={viewMode === "list" ? "#E74C3C" : "#888"}
                />
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.viewModeButton, viewMode === "grid" && styles.viewModeActive]}
                onPress={() => setViewMode("grid")}
              >
                <Ionicons
                  name="grid"
                  size={24}
                  color={viewMode === "grid" ? "#E74C3C" : "#888"}
                />
              </TouchableOpacity>
            </View>

            {/* HIDE CLOSED */}
            <View style={styles.switchRow}>
              <Text style={styles.switchLabel}>Hide closed</Text>
              <Switch
                value={hideClosed}
                onValueChange={setHideClosed}
                trackColor={{ false: "#ccc", true: "#E74C3C" }}
                thumbColor="#fff"
              />
            </View>

            {/* PERSONALIZE */}
            <View style={styles.switchRow}>
              <Text style={styles.switchLabel}>Personalize your experience</Text>
              <Switch
                value={personalizeEnabled}
                onValueChange={setPersonalizeEnabled}
                trackColor={{ false: "#ccc", true: "#E74C3C" }}
                thumbColor="#fff"
              />
            </View>

            {/* PERSONALIZED FIELDS */}
            {personalizeEnabled && (
              <View style={{ marginTop: 10 }}>
                <Text style={styles.sectionTitle}>Product Name</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Enter product name"
                  value={produtoNome}
                  onChangeText={setProdutoNome}
                />

                <Text style={styles.sectionTitle}>Brand</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Enter brand"
                  value={produtoMarca}
                  onChangeText={setProdutoMarca}
                />

                {/* DATE */}
                <Text style={styles.sectionTitle}>Date</Text>
                <View style={styles.dateRow}>
                  <TouchableOpacity
                    style={styles.calendarButton}
                    onPress={() => setShowDatePicker(true)}
                  >
                    <Ionicons name="calendar-outline" size={22} color="#E74C3C" />
                  </TouchableOpacity>

                  {produtoData ? (
                    <Text style={styles.dateText}>{produtoData}</Text>
                  ) : (
                    <Text style={styles.datePlaceholder}>Select a date</Text>
                  )}
                </View>

                {showDatePicker && (
                  <DateTimePicker
                    value={dateTemp}
                    mode="date"
                    display="default"
                    onChange={onChangeDate}
                    maximumDate={new Date(2030, 11, 31)}
                    minimumDate={new Date(2000, 0, 1)}
                  />
                )}
              </View>
            )}

          </ScrollView>

          {/* CLOSE BUTTON */}
          <TouchableOpacity style={styles.closeButton} onPress={() => setModalVisible(false)}>
            <Text style={styles.closeButtonText}>Close</Text>
          </TouchableOpacity>

        </View>
      </View>
    </Modal>
  );
}

// ⬇️ Estilos (copiados do original)
const styles = StyleSheet.create({
  modalBackground: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.3)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContainer: {
    width: "92%",
    height: "85%",
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 20,
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  modalTitle: { fontSize: 20, fontWeight: "700" },
  clearText: { color: "#E74C3C", fontWeight: "600" },
  sectionTitle: {
    fontWeight: "600",
    fontSize: 16,
    marginTop: 15,
    marginBottom: 5,
  },
  priceLabels: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 6,
  },
  viewModeRow: { flexDirection: "row", marginVertical: 8 },
  viewModeButton: {
    flex: 1,
    alignItems: "center",
    padding: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#ccc",
    marginHorizontal: 5,
  },
  viewModeActive: { borderColor: "#E74C3C", backgroundColor: "#fdecea" },
  switchRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginVertical: 12,
  },
  switchLabel: { fontSize: 15, color: "#333" },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 10,
    marginBottom: 12,
    color: "#333",
  },
  closeButton: {
    backgroundColor: "#E74C3C",
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: "center",
    marginTop: 10,
  },
  closeButtonText: { color: "#fff", fontSize: 16, fontWeight: "600" },
  dateRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  calendarButton: {
    backgroundColor: "#f9f9f9",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 10,
    marginRight: 10,
  },
  dateText: { fontSize: 14, color: "#333", fontWeight: "500" },
  datePlaceholder: { fontSize: 14, color: "#aaa", fontStyle: "italic" },
});
