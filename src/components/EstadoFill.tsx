import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

type Props = {
  estado: number; // 1=verde, 2=amarillo, 3=rojo
};

export default function EstadoFill({ estado }: Props) {
  const getEstadoTexto = () => {
    switch (estado) {
      case 1: return "🟢 Verde - Espacio suficiente";
      case 2: return "🟡 Amarillo - Queda poco espacio";
      case 3: return "🔴 Rojo - Casi lleno";
      default: return "Desconocido";
    }
  };

  const getEstadoColor = () => {
    switch (estado) {
      case 1: return "green";
      case 2: return "orange";
      case 3: return "red";
      default: return "gray";
    }
  };

  return (
    <View style={styles.container}>
      <Ionicons name="trash-bin" size={80} color={getEstadoColor()} />
      <Text style={[styles.estadoTexto, { color: getEstadoColor() }]}>
        {getEstadoTexto()}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    marginBottom: 20,
  },
  estadoTexto: {
    fontSize: 18,
    fontWeight: "600",
    marginTop: 10,
  },
});
