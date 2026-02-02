import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

// FETCH APPS LIST API CALL
export const GroupInsert = createAsyncThunk(
  "groupInsert",
  async ({ appId ,dcode ,groupName ,data }, thunkAPI) => {
    try {
      const res = await axios.post("https://cmmsg.pioerp.com/api/send_push/group_insert", 
        {"AppId":appId , "dcode":dcode , "groupName":groupName , "data":data});

        console.log(res.data);

      return res.data.data; // assume {token, user}
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response.data);
    }
  }
);


export const GroupSelect = createAsyncThunk(
  "groupSelect",
  async ({ appId ,dcode ,groupName ,data }, thunkAPI) => {
    try {
      const res = await axios.post("https://cmmsg.pioerp.com/api/send_push/select_group", 
        {"AppId":appId , "dcode":dcode });

        console.log(res.data);

      return res.data.data; // assume {token, user}
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response.data);
    }
  }
);



export const GroupSelectData = createAsyncThunk(
  "groupSelectData",
  async ({ groupId }, thunkAPI) => {
    try {
      const res = await axios.post("https://cmmsg.pioerp.com/api/send_push/select_groupdata", 
        {groupId: groupId});

        console.log(res.data);

      return res.data.data; // assume {token, user}
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response.data);
    }
  }
);



export const DeleteGroup = createAsyncThunk(
  "delete_group",
  async ({ groupId }, thunkAPI) => {
    try {
      const res = await axios.post("https://cmmsg.pioerp.com/api/send_push/delete_group", 
        {groupId: groupId});

        console.log(res.data);

      return res.data.data; // assume {token, user}
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response.data);
    }
  }
);


const appSlice = createSlice({
  name: "group",
  initialState: {
    groupInsert: [],
    groupSelect:[],
    groupSelectData:[],
    groupDelete:[],
    loadinggroup: false,
    errorgroup: null,
  },

  reducers: {

    resetStateGroup: (state) => {
      state.groupSelect = [];
      state.groupSelectData = [],
      state.error = null;
    },

  },

  extraReducers: (builder) => {

    // ----------------------------
    // FETCH COMMUNITIES
    // ----------------------------
    
      builder
      .addCase(GroupInsert.pending, (state) => {
        state.loadinggroup = true;
      })

      .addCase(GroupInsert.fulfilled, (state, action) => {
        state.loadinggroup = false;
        state.groupInsert = action.payload;
        state.error = null;
      })

      .addCase(GroupInsert.rejected, (state, action) => {
        state.loadinggroup = false;
        state.error = action.payload || "Failed to load category";
      });




      builder
      .addCase(GroupSelect.pending, (state) => {
        state.loadinggroup = true;
      })

      .addCase(GroupSelect.fulfilled, (state, action) => {
        state.loadinggroup = false;
        state.groupSelect = action.payload;
        state.error = null;
      })

      .addCase(GroupSelect.rejected, (state, action) => {
        state.loadinggroup = false;
        state.error = action.payload || "Failed to load category";
      });


       builder
      .addCase(GroupSelectData.pending, (state) => {
        state.loadinggroup = true;
      })

      .addCase(GroupSelectData.fulfilled, (state, action) => {
        state.loadinggroup = false;
        state.groupSelectData = action.payload;
        state.error = null;
      })

      .addCase(GroupSelectData.rejected, (state, action) => {
        state.loadinggroup = false;
        state.error = action.payload || "Failed to load category";
      });


      builder
      .addCase(DeleteGroup.pending, (state) => {
        state.loadinggroup = true;
      })

      .addCase(DeleteGroup.fulfilled, (state, action) => {
        state.loadinggroup = false;
        state.groupDelete = action.payload;
        state.error = null;
      })

      .addCase(DeleteGroup.rejected, (state, action) => {
        state.loadinggroup = false;
        state.error = action.payload || "Failed to load category";
      });



  },
});

export const { resetStateGroup } = appSlice.actions;
export default appSlice.reducer;