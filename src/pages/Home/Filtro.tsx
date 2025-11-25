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
  Platform,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import MultiSlider from "@ptomasroos/react-native-multi-slider";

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
  const [likeState, setLikeState] = React.useState<"none" | "like" | "dislike">("none");
  const [heartState, setHeartState] = React.useState<"none" | "heart" | "broken">("none");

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

            <View style={{ marginHorizontal: 10, marginBottom: 15 }}>
              <MultiSlider
                values={[priceRange[0], priceRange[1]]}
                sliderLength={280}
                onValuesChange={(values) =>
                  setPriceRange([values[0] as number, values[1] as number])
                }
                min={0}
                max={4000}
                step={10}
                selectedStyle={{ backgroundColor: "#E74C3C" }}
                unselectedStyle={{ backgroundColor: "#ccc" }}
                markerStyle={{ backgroundColor: "#E74C3C" }}
                containerStyle={{ height: 40 }}
              />
            </View>

            {/* VIEW MODE */}
            <Text style={styles.sectionTitle}>Exhibition</Text>
            <View style={styles.viewModeRow}>
              <TouchableOpacity
                style={[
                  styles.viewModeButton,
                  viewMode === "list" && styles.viewModeActive,
                ]}
                onPress={() => setViewMode("list")}
              >
                <Ionicons
                  name="list"
                  size={24}
                  color={viewMode === "list" ? "#E74C3C" : "#888"}
                />
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.viewModeButton,
                  viewMode === "grid" && styles.viewModeActive,
                ]}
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
            </View>

            {/* ICONS WITH CHECK/X */}
            <View style={styles.iconPairsContainer}>
              {/* Like & Dislike */}
              <View style={styles.iconPair}>
                <View style={styles.iconWithIndicator}>
                  <TouchableOpacity
                    style={styles.iconCircle}
                    onPress={() =>
                      setLikeState(likeState === "like" ? "none" : "like")
                    }
                  >
                    <Ionicons
                      name="thumbs-up-outline"
                      size={24}
                      color={likeState === "like" ? "green" : "#000"}
                    />
                  </TouchableOpacity>
                  {likeState === "like" && (
                    <Ionicons
                      name="checkmark"
                      size={20}
                      color="green"
                      style={{ marginLeft: 4 }}
                    />
                  )}
                </View>

                <View style={styles.iconWithIndicator}>
                  <TouchableOpacity
                    style={styles.iconCircle}
                    onPress={() =>
                      setLikeState(likeState === "dislike" ? "none" : "dislike")
                    }
                  >
                    <Ionicons
                      name="thumbs-down-outline"
                      size={24}
                      color={likeState === "dislike" ? "red" : "#000"}
                    />
                  </TouchableOpacity>
                  {likeState === "dislike" && (
                    <Ionicons
                      name="close"
                      size={20}
                      color="red"
                      style={{ marginLeft: 4 }}
                    />
                  )}
                </View>
              </View>

              {/* Heart & Broken Heart */}
              <View style={styles.iconPair}>
                <View style={styles.iconWithIndicator}>
                  <TouchableOpacity
                    style={styles.iconCircle}
                    onPress={() =>
                      setHeartState(heartState === "heart" ? "none" : "heart")
                    }
                  >
                    <Ionicons
                      name={heartState === "heart" ? "heart" : "heart-outline"}
                      size={24}
                      color={heartState === "heart" ? "red" : "#000"}
                    />
                  </TouchableOpacity>
                  {heartState === "heart" && (
                    <Ionicons
                      name="checkmark"
                      size={20}
                      color="green"
                      style={{ marginLeft: 4 }}
                    />
                  )}
                </View>

                <View style={styles.iconWithIndicator}>
                  <TouchableOpacity
                    style={styles.iconCircle}
                    onPress={() =>
                      setHeartState(heartState === "broken" ? "none" : "broken")
                    }
                  >
                    <Ionicons
                      name={
                        heartState === "broken"
                          ? "heart-dislike"
                          : "heart-dislike-outline"
                      }
                      size={24}
                      color={heartState === "broken" ? "orange" : "#000"}
                    />
                  </TouchableOpacity>
                  {heartState === "broken" && (
                    <Ionicons
                      name="close"
                      size={20}
                      color="red"
                      style={{ marginLeft: 4 }}
                    />
                  )}
                </View>
              </View>
            </View>
          </ScrollView>

          {/* CLOSE BUTTON */}
          <TouchableOpacity
            style={styles.closeButton}
            onPress={() => setModalVisible(false)}
          >
            <Text style={styles.closeButtonText}>Close</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
modalBackground: {
  flex: 1,
  backgroundColor: "rgba(0,0,0,0.3)",
  justifyContent: "flex-end", // ⬅ empurra o modal para baixo
  alignItems: "center",
},

modalContainer: {
  width: "100%",         // ⬅ ocupa toda a largura
  height: "60%",         // ⬅ ajuste como quiser
  backgroundColor: "#fff",
  borderTopLeftRadius: 24,
  borderTopRightRadius: 24,
  padding: 20,
  
  // extra recomendado:
  borderBottomLeftRadius: 50,
  borderBottomRightRadius: 50,
},
 modalHeader: {
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "center", // centro geral
  position: "relative",     // permite posicionar o Clear
  paddingBottom: 10,
},
  modalTitle: { fontSize: 28, fontWeight: "700", },
  clearText: {
  color: "#ff4444",
  fontSize: 16,
  position: "absolute",
  left: 110,    // ⬅ fixa à direita
},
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
  closeButton: {
    backgroundColor: "#E74C3C",
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: "center",
    marginTop: 10,
  },
  closeButtonText: { color: "#fff", fontSize: 16, fontWeight: "600" },
  iconPairsContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: 10,
    marginBottom: 20,
   
  },
  
  iconPair: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: 130,
     borderColor:'#bdbdbdff',
    borderWidth:1,
    borderRadius:25,
    padding:5,
  },
  iconWithIndicator: {
    flexDirection: "row",
    alignItems: "center",
  },
  iconCircle: {
    alignItems: "center",
    justifyContent: "center",
    width: 30,
    height: 40,
  },
});
