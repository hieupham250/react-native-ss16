import AccountList from "@/components/AccountList";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";

export default function AccountScreen() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <AccountList />
    </SafeAreaView>
  );
}
