import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

// LOGIN API CALL
export const signup = createAsyncThunk(
  "signup",
  async ({ username , email ,mobile ,logintype, notification_status , status_user ,appId ,appName ,password  }, thunkAPI) => {
    try {
      const res = await axios.post("https://cmmsg.pioerp.com/api/signup/signup", {
        username , email ,mobile ,logintype, notification_status , status_user ,appId ,appName ,password
      });
      return res.data; // assume {token, user}
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response.data);
    }
  }
);

export const signup_update = createAsyncThunk(
  "signup_update",
  async ({ username , email ,mobile ,logintype, notification_status , status_user ,appId ,appName ,password ,Id  }, thunkAPI) => {
    try {
      const res = await axios.post("https://cmmsg.pioerp.com/api/signup/update_user", {
        username , email ,mobile ,logintype, notification_status , status_user ,appId ,appName ,password ,Id
      });
      return res.data; // assume {token, user}
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response.data);
    }
  }
);



export const signup_list = createAsyncThunk(
  "signup_list",
  async ({ search , status_user ,logintype ,notification_status, limit ,offset }, thunkAPI) => {
    try {
      const res = await axios.post("https://cmmsg.pioerp.com/api/signup/select_user", {
        search , status_user ,logintype ,notification_status, limit ,offset
      });


      console.log(res.data.data[1][0].total);

      return res.data.data; // assume {token, user}
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response.data);
    }
  }
);


const authSlice = createSlice({
  name: "auth",
  initialState: {
    user: null,
    user_update: null,
    user_list:[],
    loading_create: false,
    error_create: null,
  },
  reducers: {
    
  },
  extraReducers: (builder) => {
    builder
      .addCase(signup.pending, (state) => {
        state.loading_create = true;
      })
      .addCase(signup.fulfilled, (state, action) => {
        state.loading_create = false;
        state.user = action.payload;
        state.error_create = null;
      })
      .addCase(signup.rejected, (state, action) => {
        state.loading_create = false;
        state.error_create = action.payload?.message || "Login failed";
      });



      builder
      .addCase(signup_update.pending, (state) => {
        state.loading_create = true;
      })
      .addCase(signup_update.fulfilled, (state, action) => {
        state.loading_create = false;
        state.user_update = action.payload;
        state.error_create = null;
      })
      .addCase(signup_update.rejected, (state, action) => {
        state.loading_create = false;
        state.error_create = action.payload?.message || "Login failed";
      });



       builder
      .addCase(signup_list.pending, (state) => {
        state.loading_create = true;
      })
      .addCase(signup_list.fulfilled, (state, action) => {
        state.loading_create = false;
        state.user_list = action.payload;
        state.error_create = null;
      })
      .addCase(signup_list.rejected, (state, action) => {
        state.loading_create = false;
        state.error_create = action.payload?.message || "Login failed";
      });

  },
});


export default authSlice.reducer;
