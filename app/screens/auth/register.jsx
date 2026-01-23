import { useState, useEffect } from "react";
import { View, TextInput, Button, Text, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
export default function App() {
  const router = useRouter();
  const [firstname, setFirstname] = useState("");
  const [lastname, setLastname] = useState("");
 
  const saveData = async () => {
    try {
      await AsyncStorage.setItem("voornaam", firstname);
      await AsyncStorage.setItem("achternaam", lastname);

      alert("Naam opgeslagen!");
      router.push('/')
    } catch (error) {
      console.error("Fout bij opslaan", error);
    }
  };

  return (
    <View style={styles.container}>
      <Text>Voer je naam in:</Text>
      <TextInput
        style={styles.input}
        placeholder="Voornaam"
        value={firstname}
        onChangeText={setFirstname}
      />
      <TextInput
        style={styles.input}
        placeholder="Achternam"
        value={lastname}
        onChangeText={setLastname}
      />
      <Button title="Opslaan" onPress={saveData} />
      <Text>Opgeslagen naam: {firstname} {lastname}</Text>
      <Button title="Terug naar Home" onPress={() => router.replace("/")} />
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: "center",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    marginVertical: 10,
    borderRadius: 5,
  },
});
