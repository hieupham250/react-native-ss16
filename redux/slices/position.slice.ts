import { Position } from "@/types";
import { createSlice } from "@reduxjs/toolkit";

type InitialState = {
  data: Position[];
  status: "IDLE" | "PENDING" | "FULFILLED" | "FAILED";
  error: string | undefined;
};

const initialState: InitialState = {
  data: [
    {
      id: 1,
      positionName: "Lập trình viên Frontend",
      description: "Phát triển giao diện người dùng với React Native và React",
      positionStatus: "ACTIVE",
      createdAt: "2024-01-15T10:30:00Z"
    },
    {
      id: 2,
      positionName: "Lập trình viên Backend",
      description: "Phát triển API và hệ thống backend với Node.js",
      positionStatus: "ACTIVE",
      createdAt: "2024-01-20T14:15:00Z"
    },
    {
      id: 3,
      positionName: "UI/UX Designer",
      description: "Thiết kế giao diện và trải nghiệm người dùng",
      positionStatus: "INACTIVE",
      createdAt: "2024-02-01T09:45:00Z"
    },
    {
      id: 4,
      positionName: "DevOps Engineer",
      description: "Quản lý infrastructure và deployment",
      positionStatus: "ACTIVE",
      createdAt: "2024-02-10T16:20:00Z"
    },
    {
      id: 5,
      positionName: "QA Tester",
      description: "Kiểm thử chất lượng phần mềm",
      positionStatus: "INACTIVE",
      createdAt: "2024-02-15T11:10:00Z"
    }
  ],
  status: "FULFILLED",
  error: undefined,
};

const positionSlice = createSlice({
  name: "position",
  initialState,
  reducers: {
    addPosition: (state, action) => {
      const newPosition: Position = {
        ...action.payload,
        id: Date.now(),
        createdAt: new Date().toISOString(),
      };
      state.data.push(newPosition);
    },
    updatePosition: (state, action) => {
      const index = state.data.findIndex(pos => pos.id === action.payload.id);
      if (index !== -1) {
        state.data[index] = action.payload;
      }
    },
    deletePosition: (state, action) => {
      state.data = state.data.filter(pos => pos.id !== action.payload);
    },
    togglePositionStatus: (state, action) => {
      const position = state.data.find(pos => pos.id === action.payload);
      if (position) {
        position.positionStatus = position.positionStatus === "ACTIVE" ? "INACTIVE" : "ACTIVE";
      }
    },
  },
  extraReducers(builder) {
    // Có thể thêm async thunks ở đây nếu cần
  },
});

export default positionSlice.reducer;
export const { addPosition, updatePosition, deletePosition, togglePositionStatus } = positionSlice.actions;
