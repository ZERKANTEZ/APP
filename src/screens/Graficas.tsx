import React, { useState, useEffect } from "react";
import { View, Text, StyleSheet, Dimensions, Button } from "react-native";
import { LineChart } from "react-native-chart-kit";

const API_URL = "http://82.197.82.8:5000"; // reemplázalo con tu IP o dominio

export default function Graficas() {
  const [periodo, setPeriodo] = useState<"diario" | "semanal" | "mensual">("diario");
  const [data, setData] = useState<number[]>([]);
  const [labels, setLabels] = useState<string[]>([]);

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch(`${API_URL}/datos/${periodo}`);
        const json = await res.json();

        console.log("📥 Datos recibidos:", json);

        const valores = json
          .map((d: any) => Number(d.valor)) // convierte a número
          .filter((v: number) => !isNaN(v)); // elimina NaN

        const etiquetas = json.map((d: any) => d.fecha || d.hora || "");

        setData(valores);
        setLabels(etiquetas);
      } catch (error) {
        console.error("❌ Error al obtener datos:", error);
      }
    })();
  }, [periodo]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📊 Gráfica {periodo}</Text>

      {data.length > 0 ? (
        <LineChart
          data={{
            labels,
            datasets: [{ data }],
          }}
          width={Dimensions.get("window").width - 30}
          height={220}
          chartConfig={{
            backgroundColor: "#fff",
            backgroundGradientFrom: "#f5f5f5",
            backgroundGradientTo: "#f5f5f5",
            decimalPlaces: 2,
            color: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
            labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
          }}
          style={styles.chart}
        />
      ) : (
        <Text style={{ textAlign: "center", marginTop: 50 }}>
          No hay datos disponibles 📉
        </Text>
      )}

      <View style={styles.buttons}>
        <Button title="Diario" onPress={() => setPeriodo("diario")} />
        <Button title="Semanal" onPress={() => setPeriodo("semanal")} />
        <Button title="Mensual" onPress={() => setPeriodo("mensual")} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", padding: 15 },
  title: { fontSize: 20, fontWeight: "bold", marginBottom: 15, textAlign: "center" },
  chart: { borderRadius: 12 },
  buttons: { flexDirection: "row", justifyContent: "space-around", marginTop: 20 },
});
