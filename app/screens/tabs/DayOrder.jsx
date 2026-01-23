import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

//hier worden gekozen producten opgeslagen die de gebruiker eerder heeft geselecteerd
export default function DayOrder() {
  const [chosenProducts, setChosenProducts] = useState([]);

  //
  useEffect(() => {
    const loadChosenProducts = async () => {
      const stored = await AsyncStorage.getItem('chosenProducts');
      if (stored) setChosenProducts(JSON.parse(stored));
    };
    loadChosenProducts();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Gekozen producten</Text>

      {chosenProducts.length === 0 ? (
        <Text style={styles.emptyText}>Geen producten gekozen</Text>
      ) : (
        <ScrollView contentContainerStyle={styles.listContainer}>
          {chosenProducts.map((product, index) => (
            <View key={index} style={styles.productCard}>
              <Text style={styles.productText}>{product}</Text>
            </View>
          ))}
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center', 
    alignItems: 'center',    
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    color: '#333',
  },
  emptyText: {
    fontSize: 16,
    color: '#999',
    textAlign: 'center',
  },
  listContainer: {
    width: '100%',
    alignItems: 'center',
  },
  productCard: {
    width: '80%',
    backgroundColor: '#fff',
    padding: 15,
    marginVertical: 8,
    borderRadius: 10,
    elevation: 3, // voor schaduw op Android
    shadowColor: '#000', // voor schaduw op iOS
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    alignItems: 'center',
  },
  productText: {
    fontSize: 18,
    color: '#333',
  },
});
