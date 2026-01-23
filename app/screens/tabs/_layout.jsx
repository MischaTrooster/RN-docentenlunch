import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarLabel: () => null,
        tabBarStyle: {
          height: 80,
          paddingBottom: 5,
          paddingTop: 10,
        },
      }}
    >

       <Tabs.Screen
        name="DayOrder"
        options={{
          title: 'DayOrder',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="restaurant-outline" size={24} color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="dashboard"
        options={{
          title: 'dashboard',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home" size={24} color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="order"
        options={{
          title: 'order',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="pizza-outline" size={24} color={color} />
          ),
        }}
      />

      
    </Tabs>
  );
}
