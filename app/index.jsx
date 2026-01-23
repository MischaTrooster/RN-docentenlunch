import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { Button, ImageBackground, StyleSheet, Text, View } from "react-native";

export default function App() {
  const router = useRouter();
  const [name, setName] = useState("");
  useEffect(() => {
    getData();
  }, []);

  const getData = async () => {
    try {
      const storedName = await AsyncStorage.getItem("username");
      if (storedName) {
        setName(storedName);
      }
    } catch (error) {
      console.error("Fout bij ophalen", error);
    }
  };
  return (
    <ImageBackground
      source={require("../assets/images/Achtergrond1.jpg")}
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.container}>
        <Text style={styles.text}>Welkom bij de docentenlunch</Text>
        <Button
          title="Registreren"
          onPress={() => router.push("/screens/auth/register")}
        />
        <Button
          title="Login"
          onPress={() => router.push("/screens/auth/inlog")}
        />
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    width: "100%",
    height: "100%",
  },
  on: {
    padding: 12,
    backgroundColor: "lightblue",
    borderRadius: 6,
    marginVertical: 10,
    textAlign: "center",
  },
  text: {
    color: "white",
    marginTop: -350,
    fontSize: 60,
  },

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
