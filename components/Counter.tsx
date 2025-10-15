import { useAppDispatch, useAppSelector } from "@/hooks/useRedux";
import { decrease, increase } from "@/redux/slices/counter.slice";
import React from "react";
import { Button, StyleSheet, Text, View } from "react-native";

export default function Counter() {
  const { value } = useAppSelector((state) => state.counter);
  const distpatch = useAppDispatch();

  const handleIncrease = () => {
    distpatch(increase());
  };

  const handleDecrease = () => {
    distpatch(decrease());
  };

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Counter: {value}</Text>
      <View
        style={{ display: "flex", flexDirection: "row", gap: 8, marginTop: 8 }}
      >
        <Button title="Increase" onPress={handleIncrease} />
        <Button title="Decrease" onPress={handleDecrease} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },

  text: {
    fontSize: 30,
    fontWeight: 700,
  },
});
