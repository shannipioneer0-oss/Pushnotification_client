import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

// LOGIN API CALL
export const loginUser = createAsyncThunk(
  "loginUser",
  async ({ query, password }, thunkAPI) => {
    try {
      const res = await axios.post("https://cmmsg.pioerp.com/api/signup/login", {
        query,
        password,
      });
      return res.data.data; // assume {token, user}
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response.data);
    }
  }
);

const authSlice = createSlice({
  name: "auth",
  initialState: {
    user: [],
    loading_login: false,
    error_login: null,
    login: false
  },
  reducers: {
    logout: (state) => {
      state.user = [];
      state.error_login = null;
      state.loading_login = false;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.loading_login = true;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading_login = false;
        state.user = action.payload;
        state.error_login = null;
        state.login = true
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading_login = false;
        state.error_login = action.payload?.message || "Login failed";
      });
  },
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;
