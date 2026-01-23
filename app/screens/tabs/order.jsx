import React, { useState } from "react";
import { Picker } from "@react-native-picker/picker";
import { useRouter } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  Button,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
  TextInput,
  Alert,
} from "react-native";

export default function Order() {
  const [products, setProducts] = useState([
    "Croissant",
    "Kipburger",
    "Banaan",
  ]);
  const [selectedValue, setSelectedValue] = useState("Croissant");
  const [newProduct, setNewProduct] = useState("");
  const router = useRouter();

  const isBeforeDeadline = () => {
    const now = new Date();
    const deadline = new Date();
    deadline.setHours(11, 30, 0, 0);
    return now < deadline;
  };

  const addProduct = () => {
    if (!isBeforeDeadline()) {
      Alert.alert(
        "Bestellingen voor vandaag kunnen niet meer geplaatst worden."
      );
      return;
    }

    if (newProduct.trim() === "") return;

    const updatedProducts = [...products, newProduct];
    setProducts(updatedProducts);
    setSelectedValue(newProduct);
    setNewProduct("");

    AsyncStorage.setItem("products", JSON.stringify(updatedProducts));
  };

  const saveSelectedProduct = async () => {
    if (!isBeforeDeadline()) {
      Alert.alert(
        "Bestellingen voor vandaag kunnen niet meer geplaatst worden."
      );
      return;
    }

    try {
      const stored = await AsyncStorage.getItem("chosenProducts");
      const chosen = stored ? JSON.parse(stored) : [];
      const updatedChosen = [...chosen, selectedValue];
      await AsyncStorage.setItem(
        "chosenProducts",
        JSON.stringify(updatedChosen)
      );
      Alert.alert("Opgeslagen", `Product ${selectedValue} opgeslagen!`);
    } catch (e) {
      console.log(e);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Text style={styles.label}>Veel gekozen producten:</Text>
        <Text style={styles.label}>
          Bestellingen voor 11.30 worden geweigerd.
        </Text>

        <Picker
          selectedValue={selectedValue}
          onValueChange={(itemValue) => setSelectedValue(itemValue)}
          style={styles.picker}
        >
          {products.map((product, i) => (
            <Picker.Item key={i} label={product} value={product} />
          ))}
        </Picker>

        <Text style={styles.chosenText}>Gekozen: {selectedValue}</Text>

        <TextInput
          style={styles.input}
          placeholder="Heb je liever iets anders? Typ het hier."
          value={newProduct}
          onChangeText={setNewProduct}
        />
        <Button title="Toevoegen" onPress={addProduct} />
        <Button title="Opslaan keuze" onPress={saveSelectedProduct} />

        <View style={styles.buttonContainer}>
          <Button title="Terug" onPress={() => router.back()} />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  container: { flex: 1, padding: 20, justifyContent: "flex-start" },
  label: { fontSize: 18, marginBottom: 10 },
  picker: { height: 150, width: "100%" },
  chosenText: { fontSize: 16, marginBottom: 20 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    marginBottom: 10,
    borderRadius: 5,
  },
  buttonContainer: { marginTop: 20 },
});
