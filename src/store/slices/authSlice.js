import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import Cookies from "js-cookie";
import api from "../../services/axios";

// Ação assíncrona para buscar os dados do usuário autenticado
export const fetchUserData = createAsyncThunk(
  "auth/fetchUserData",
  async (_, { getState, rejectWithValue }) => {
    const state = getState();
    const userId = state.auth.userId;

    if (!userId) return rejectWithValue("ID do usuário não encontrado.");

    const response = await api.get(`/users/${userId}`);
    return response.data;
  }
);


const initialState = {
  isAuthenticated: !!Cookies.get("token"),
  userId: null,
  role: null,
  token: Cookies.get("token") || null,
  user: null,
  status: "idle",
  error: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    login: (state, action) => {
      state.isAuthenticated = true;
      state.user = action.payload.user;
      state.userId = action.payload.userId;
      state.role = action.payload.role;
      state.token = action.payload.token;

      Cookies.set("token", action.payload.token, {
        expires: 1,
        sameSite: "strict",
        secure: true,
      });
    },
    logout: (state) => {
      state.isAuthenticated = false;
      state.userId = null;
      state.role = null;
      state.token = null;
      state.user = null;
      
      Cookies.remove("token");
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUserData.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchUserData.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.user = action.payload;
      })
      .addCase(fetchUserData.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
        Cookies.remove("token"); // Token inválido, remove do cookie
        state.token = null;
      });
  },
});

export const { login, logout } = authSlice.actions;
export default authSlice.reducer;
