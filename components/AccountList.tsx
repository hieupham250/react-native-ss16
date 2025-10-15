import { useAppDispatch, useAppSelector } from "@/hooks/useRedux";
import {
  Account,
  selectAllAccounts,
  selectFavoriteAccounts,
} from "@/redux/slices/account.slice";
import { Ionicons } from "@expo/vector-icons";
import React, { useState } from "react";
import {
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import AccountCard from "./AccountCard";
import AccountForm from "./AccountForm";

const AccountList: React.FC = () => {
  const dispatch = useAppDispatch();
  const allAccounts = useAppSelector(selectAllAccounts);
  const favoriteAccounts = useAppSelector(selectFavoriteAccounts);

  const [searchQuery, setSearchQuery] = useState("");
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editingAccount, setEditingAccount] = useState<Account | null>(null);
  const [formMode, setFormMode] = useState<"add" | "edit">("add");

  const filteredAccounts = allAccounts.filter((account) => {
    const matchesSearch =
      account.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      account.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
      account.email.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesFilter = showFavoritesOnly ? account.isFavorite : true;

    return matchesSearch && matchesFilter;
  });

  const handleAddAccount = () => {
    setFormMode("add");
    setEditingAccount(null);
    setShowForm(true);
  };

  const handleEditAccount = (account: Account) => {
    setFormMode("edit");
    setEditingAccount(account);
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingAccount(null);
  };

  const toggleFavoritesFilter = () => {
    setShowFavoritesOnly(!showFavoritesOnly);
  };

  const renderAccountItem = ({ item }: { item: Account }) => (
    <AccountCard account={item} onEdit={handleEditAccount} />
  );

  const renderEmptyState = () => (
    <View style={styles.emptyState}>
      <Ionicons name="people-outline" size={64} color="#ccc" />
      <Text style={styles.emptyStateText}>
        {showFavoritesOnly
          ? "Chưa có tài khoản yêu thích nào"
          : "Chưa có tài khoản nào"}
      </Text>
      <Text style={styles.emptyStateSubtext}>
        {showFavoritesOnly
          ? "Hãy thêm một số tài khoản vào danh sách yêu thích"
          : "Hãy thêm tài khoản đầu tiên"}
      </Text>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Search và Filter */}
      <View style={styles.searchContainer}>
        <View style={styles.searchInputContainer}>
          <Ionicons
            name="search"
            size={20}
            color="#666"
            style={styles.searchIcon}
          />
          <TextInput
            style={styles.searchInput}
            placeholder="Tìm kiếm tài khoản..."
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
        <TouchableOpacity
          style={[
            styles.filterButton,
            showFavoritesOnly && styles.filterButtonActive,
          ]}
          onPress={toggleFavoritesFilter}
        >
          <Ionicons
            name={showFavoritesOnly ? "heart" : "heart-outline"}
            size={20}
            color={showFavoritesOnly ? "#fff" : "#ff4757"}
          />
        </TouchableOpacity>
        <TouchableOpacity style={styles.addButton} onPress={handleAddAccount}>
          <Ionicons name="add" size={20} color="#fff" />
        </TouchableOpacity>
      </View>

      {/* Stats */}
      <View style={styles.statsContainer}>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>{allAccounts.length}</Text>
          <Text style={styles.statLabel}>Tổng tài khoản</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>{favoriteAccounts.length}</Text>
          <Text style={styles.statLabel}>Yêu thích</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>{filteredAccounts.length}</Text>
          <Text style={styles.statLabel}>Hiển thị</Text>
        </View>
      </View>

      {/* Account List */}
      <FlatList
        data={filteredAccounts}
        renderItem={renderAccountItem}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={renderEmptyState}
        contentContainerStyle={styles.listContainer}
      />

      {/* Account Form Modal */}
      <AccountForm
        visible={showForm}
        onClose={handleCloseForm}
        account={editingAccount}
        mode={formMode}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  addButton: {
    backgroundColor: "#007AFF",
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  searchContainer: {
    flexDirection: "row",
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#e0e0e0",
    gap: 12,
    alignItems: "center",
  },
  searchInputContainer: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
    borderRadius: 8,
    paddingHorizontal: 12,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 12,
    fontSize: 16,
    color: "#333",
  },
  filterButton: {
    width: 48,
    height: 48,
    borderRadius: 8,
    backgroundColor: "#fff5f5",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ff4757",
  },
  filterButtonActive: {
    backgroundColor: "#ff4757",
  },
  statsContainer: {
    flexDirection: "row",
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#e0e0e0",
  },
  statItem: {
    flex: 1,
    alignItems: "center",
  },
  statNumber: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#007AFF",
  },
  statLabel: {
    fontSize: 12,
    color: "#666",
    marginTop: 4,
  },
  listContainer: {
    paddingBottom: 20,
  },
  emptyState: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 60,
  },
  emptyStateText: {
    fontSize: 18,
    fontWeight: "600",
    color: "#666",
    marginTop: 16,
    textAlign: "center",
  },
  emptyStateSubtext: {
    fontSize: 14,
    color: "#999",
    marginTop: 8,
    textAlign: "center",
    paddingHorizontal: 32,
  },
});

export default AccountList;
