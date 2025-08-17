import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";
import Estado from "./src/screens/Estado";
import Graficas from "./src/screens/Graficas";

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarIcon: ({ color, size }) => {
            if (route.name === "Gráficas") return <Ionicons name="stats-chart" size={size} color={color} />;
            else if (route.name === "Estado") return <Ionicons name="trash-bin" size={size} color={color} />;
          },
          tabBarActiveTintColor: "tomato",
          tabBarInactiveTintColor: "gray",
        })}
      >
        <Tab.Screen name="Gráficas" component={Graficas} />
        <Tab.Screen name="Estado" component={Estado} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
