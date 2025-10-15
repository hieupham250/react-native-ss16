import axiosInstance from "@/utils/axiosInstance";
import { createAsyncThunk } from "@reduxjs/toolkit";

export const getAllPosition = createAsyncThunk(
  "position/getAllPosition",
  async () => {
    const response = await axiosInstance.get("positions");
    return response.data;
  }
);
