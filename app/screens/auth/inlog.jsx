import { useState } from "react";
import { View, TextInput, Button, Text, StyleSheet } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";

export default function Login() {
  const router = useRouter();
  const [firstname, setFirstname] = useState("");

  const login = async () => {
    const savedFirstname = await AsyncStorage.getItem("voornaam");

    if (firstname === savedFirstname) {
      router.replace("/screens/tabs/order");
    } else {
      alert("Naam klopt niet");
    }
  };

  return (
    <View style={styles.container}>
      <Text>Log in met je voornaam:</Text>
      <TextInput
        style={styles.input}
        placeholder="Voornaam"
        value={firstname}
        onChangeText={setFirstname}
      />
      <Button title="Log in" onPress={login} />
      <Button title="Home" onPress={() => router.replace("/")} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 20 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    marginVertical: 10,
    borderRadius: 5,
  },
});
