import Random from "@/components/Random";
import React from "react";
import { StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.container}>
      {/* <Counter /> */}
      <Random />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f9fa",
  },
  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#2D3748",
    marginTop: 20,
  },
  subtitle: {
    fontSize: 18,
    color: "#4A5568",
    textAlign: "center",
    marginTop: 10,
  },
  instructions: {
    fontSize: 16,
    color: "#718096",
    textAlign: "center",
    marginTop: 40,
    fontStyle: "italic",
  },
});
