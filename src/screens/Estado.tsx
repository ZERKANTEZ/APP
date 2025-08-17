import React, { useState } from "react";
import { View, Button, StyleSheet } from "react-native";
import EstadoFill from "../components/EstadoFill";

export default function Estado() {
  const [estado, setEstado] = useState<number>(1); // 1=verde, 2=amarillo, 3=rojo (dato simulado)

  const enviarCorreo = () => {
    alert("📧 Correo enviado (simulación)");
  };

  return (
    <View style={styles.container}>
      <EstadoFill estado={estado} />
      <Button title="Enviar Alerta" onPress={enviarCorreo} color="tomato" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
  },
});
