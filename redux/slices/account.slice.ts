import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface Account {
  id: string;
  username: string;
  email: string;
  fullName: string;
  avatar?: string;
  isFavorite: boolean;
  createdAt: string;
}
interface AccountState {
  accounts: Account[];
  loading: boolean;
  error: string | null;
}

const initialState: AccountState = {
  accounts: [
    {
      id: "1",
      username: "nguyen_van_nam",
      email: "nguyen.nam@example.com",
      fullName: "Nguyễn Văn Nam",
      avatar: "https://via.placeholder.com/50",
      isFavorite: false,
      createdAt: "2024-01-15",
    },
    {
      id: "2",
      username: "le_thi_hoa",
      email: "le.hoa@example.com",
      fullName: "Lê Thị Hoa",
      avatar: "https://via.placeholder.com/50",
      isFavorite: true,
      createdAt: "2024-01-20",
    },
    {
      id: "3",
      username: "tran_van_binh",
      email: "tran.binh@example.com",
      fullName: "Trần Văn Bình",
      avatar: "https://via.placeholder.com/50",
      isFavorite: false,
      createdAt: "2024-02-01",
    },
    {
      id: "4",
      username: "pham_thi_lan",
      email: "pham.lan@example.com",
      fullName: "Phạm Thị Lan",
      avatar: "https://via.placeholder.com/50",
      isFavorite: true,
      createdAt: "2024-02-10",
    },
    {
      id: "5",
      username: "do_van_hieu",
      email: "do.hieu@example.com",
      fullName: "Đỗ Văn Hiếu",
      avatar: "https://via.placeholder.com/50",
      isFavorite: false,
      createdAt: "2024-02-15",
    },
  ],
  loading: false,
  error: null,
};

const accountSlice = createSlice({
  name: "account",
  initialState,
  reducers: {
    addAccount: (
      state,
      action: PayloadAction<Omit<Account, "id" | "createdAt">>
    ) => {
      const newAccount: Account = {
        ...action.payload,
        id: Date.now().toString(),
        createdAt: new Date().toISOString().split("T")[0],
      };
      state.accounts.push(newAccount);
    },

    updateAccount: (state, action: PayloadAction<Account>) => {
      const index = state.accounts.findIndex(
        (account) => account.id === action.payload.id
      );
      if (index !== -1) {
        state.accounts[index] = action.payload;
      }
    },

    deleteAccount: (state, action: PayloadAction<string>) => {
      state.accounts = state.accounts.filter(
        (account) => account.id !== action.payload
      );
    },

    toggleFavorite: (state, action: PayloadAction<string>) => {
      const account = state.accounts.find(
        (account) => account.id === action.payload
      );
      if (account) {
        account.isFavorite = !account.isFavorite;
      }
    },

    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },

    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },

    refreshAccounts: (state) => {
      state.loading = true;
      state.error = null;
    },
  },
  extraReducers(builder) {
    // Có thể thêm các async thunk ở đây nếu cần
  },
});

export default accountSlice.reducer;

export const {
  addAccount,
  updateAccount,
  deleteAccount,
  toggleFavorite,
  setLoading,
  setError,
  refreshAccounts,
} = accountSlice.actions;

export const selectAllAccounts = (state: { account: AccountState }) =>
  state.account.accounts;
export const selectFavoriteAccounts = (state: { account: AccountState }) =>
  state.account.accounts.filter((account) => account.isFavorite);
export const selectAccountById = (
  state: { account: AccountState },
  id: string
) => state.account.accounts.find((account) => account.id === id);
export const selectAccountLoading = (state: { account: AccountState }) =>
  state.account.loading;
export const selectAccountError = (state: { account: AccountState }) =>
  state.account.error;
