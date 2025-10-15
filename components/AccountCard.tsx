import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Account } from '@/redux/slices/account.slice';
import { useAppDispatch } from '@/hooks/useRedux';
import { toggleFavorite, deleteAccount } from '@/redux/slices/account.slice';

interface AccountCardProps {
  account: Account;
  onEdit?: (account: Account) => void;
}

const AccountCard: React.FC<AccountCardProps> = ({ account, onEdit }) => {
  const dispatch = useAppDispatch();

  const handleToggleFavorite = () => {
    dispatch(toggleFavorite(account.id));
  };

  const handleDelete = () => {
    Alert.alert(
      'Xóa tài khoản',
      `Bạn có chắc chắn muốn xóa tài khoản "${account.fullName}"?`,
      [
        {
          text: 'Hủy',
          style: 'cancel',
        },
        {
          text: 'Xóa',
          style: 'destructive',
          onPress: () => dispatch(deleteAccount(account.id)),
        },
      ]
    );
  };

  return (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <Image source={{ uri: account.avatar }} style={styles.avatar} />
        <View style={styles.accountInfo}>
          <Text style={styles.fullName}>{account.fullName}</Text>
          <Text style={styles.username}>@{account.username}</Text>
          <Text style={styles.email}>{account.email}</Text>
        </View>
        <View style={styles.actions}>
          <TouchableOpacity
            style={styles.favoriteButton}
            onPress={handleToggleFavorite}
          >
            <Ionicons
              name={account.isFavorite ? 'heart' : 'heart-outline'}
              size={24}
              color={account.isFavorite ? '#ff4757' : '#666'}
            />
          </TouchableOpacity>
        </View>
      </View>
      
      <View style={styles.cardFooter}>
        <Text style={styles.createdAt}>
          Tạo ngày: {account.createdAt}
        </Text>
        <View style={styles.actionButtons}>
          {onEdit && (
            <TouchableOpacity
              style={styles.editButton}
              onPress={() => onEdit(account)}
            >
              <Ionicons name="pencil" size={16} color="#007AFF" />
              <Text style={styles.editButtonText}>Sửa</Text>
            </TouchableOpacity>
          )}
          <TouchableOpacity
            style={styles.deleteButton}
            onPress={handleDelete}
          >
            <Ionicons name="trash" size={16} color="#ff4757" />
            <Text style={styles.deleteButtonText}>Xóa</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginVertical: 8,
    marginHorizontal: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 12,
  },
  accountInfo: {
    flex: 1,
  },
  fullName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 2,
  },
  username: {
    fontSize: 14,
    color: '#666',
    marginBottom: 2,
  },
  email: {
    fontSize: 14,
    color: '#888',
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  favoriteButton: {
    padding: 8,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
    paddingTop: 12,
  },
  createdAt: {
    fontSize: 12,
    color: '#999',
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  editButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    backgroundColor: '#f0f8ff',
  },
  editButtonText: {
    fontSize: 12,
    color: '#007AFF',
    marginLeft: 4,
  },
  deleteButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    backgroundColor: '#fff5f5',
  },
  deleteButtonText: {
    fontSize: 12,
    color: '#ff4757',
    marginLeft: 4,
  },
});

export default AccountCard;
