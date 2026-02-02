import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

// LOGIN API CALL
export const report_list = createAsyncThunk(
  "report_list",
  async ({ dcode, start_date ,end_date , limit ,offset }, thunkAPI) => {
    try {
      const res = await axios.post("https://cmmsg.pioerp.com/api/send_push/message_results", {
        dcode,
        start_date,
        end_date,
        limit,
        offset
      });


      console.log(res.data.data);
      

      return res.data.data; // assume {token, user}
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response.data);
    }
  }
);




export const report_by_mobilenumber = createAsyncThunk(
  "report_by_mobilenumber",
  async ({ mobile_number, start_date ,end_date , limit ,offset }, thunkAPI) => {
    try {
      const res = await axios.post("https://cmmsg.pioerp.com/api/send_push/report_by_mobilenumber", {
        mobile_number,
        start_date,
        end_date,
        limit,
        offset
      });


      console.log(res.data.data[3][0]);
      

      return res.data.data; // assume {token, user}
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response.data);
    }
  }
);



export const delivery_report = createAsyncThunk(
  "delivery_report",
  async ({ Dcode, start_date ,end_date }, thunkAPI) => {
    try {
      const res = await axios.post("https://cmmsg.pioerp.com/api/send_push/delivery_performance", {
        Dcode,
        start_date,
        end_date,
      });


      console.log(res.data.data.kpis);
      

      return res.data.data; // assume {token, user}
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response.data);
    }
  }
);



export const failure_report = createAsyncThunk(
  "failure_report",
  async ({dcode ,start_date ,end_date}, thunkAPI) => {
    try {
      const res = await axios.post("https://cmmsg.pioerp.com/api/send_push/failure_reasons", {
        dcode ,start_date ,end_date
      });

      console.log(res.data.data);

      return res.data.data; // assume {token, user}
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response.data);
    }
  }
);


export const failure_reason_list = createAsyncThunk(
  "failure_reason_list",
  async ({dcode ,match_date , reason}, thunkAPI) => {
    try {
      const res = await axios.post("https://cmmsg.pioerp.com/api/send_push/failure_reason_list", {
        dcode ,match_date ,reason
      });

      console.log(res.data.data);

      return res.data.data; // assume {token, user}
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response.data);
    }
  }
);


export const delete_message = createAsyncThunk(
  "delete_message",
  async ({messageId}, thunkAPI) => {
    try {
      const res = await axios.post("https://cmmsg.pioerp.com/api/send_push/delete_message", {
        messageId
      });

      console.log(res.data.data);

      return res.data.data; // assume {token, user}
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response.data);
    }
  }
);


const authSlice = createSlice({
  name: "auth",
  initialState: {
    list_message: [],
    total:0,
    list_message_report:[],
    summary_report:[],
    failure_report:[],
    engage_report:[],
    message_wise_performance:[],
    total_report:0,
     delivery_report_data: {},
     failure_report_data:[],
     failure_reason_listings:[],
     delete_message_list:{},
    loading_message: true,
    error_message: null,
  },
  reducers: {
   
    resetStateFailure: (state) => {
       state.failure_report_data = [];
    },

  },
  extraReducers: (builder) => {

    builder
      .addCase(report_list.pending, (state) => {
         state.loading_message = [];
        state.loading_schedule = true;
      })
      .addCase(report_list.fulfilled, (state, action) => {
        state.loading_message = false;
        state.list_message = action.payload[0];
        state.total = action.payload[1][0]["total"];
        state.error_message = null;
      })
      .addCase(report_list.rejected, (state, action) => {
        state.loading_message = false;
        state.error_message = action.payload?.message ;
      });


     builder
      .addCase(report_by_mobilenumber.pending, (state) => {
         state.loading_message = [];
        state.loading_schedule = true;
      })
      .addCase(report_by_mobilenumber.fulfilled, (state, action) => {
        state.loading_message = false;
        state.list_message_report = action.payload[0];
        state.total_report = action.payload[1][0]["total"];
        state.summary_report = action.payload[2][0];
        state.failure_report = action.payload[3];
        state.engage_report = action.payload[4];
        state.message_wise_performance = action.payload[5];
        state.error_message = null;
      })
      .addCase(report_by_mobilenumber.rejected, (state, action) => {
        state.loading_message = false;
        state.error_message = action.payload?.message ;
      });


       builder
      .addCase(delivery_report.pending, (state) => {
         state.loading_message = [];
        state.loading_schedule = true;
      })
      .addCase(delivery_report.fulfilled, (state, action) => {
        state.loading_message = false;
        state.delivery_report_data = action.payload;
        state.error_message = null;
      })
      .addCase(delivery_report.rejected, (state, action) => {
        state.loading_message = false;
        state.error_message = action.payload?.message ;
      });


       builder
      .addCase(failure_report.pending, (state) => {
         state.loading_message = [];
        state.loading_schedule = true;
      })
      .addCase(failure_report.fulfilled, (state, action) => {
        state.loading_message = false;
        state.failure_report_data = action.payload;
        state.error_message = null;
      })
      .addCase(failure_report.rejected, (state, action) => {
        state.loading_message = false;
        state.error_message = action.payload?.message ;
      });



      builder
      .addCase(failure_reason_list.pending, (state) => {
         state.loading_message = [];
        state.loading_schedule = true;
      })
      .addCase(failure_reason_list.fulfilled, (state, action) => {
        state.loading_message = false;
        state.failure_reason_listings = action.payload;
        state.error_message = null;
      })
      .addCase(failure_reason_list.rejected, (state, action) => {
        state.loading_message = false;
        state.error_message = action.payload?.message ;
      });



      builder
      .addCase(delete_message.pending, (state) => {
         state.loading_message = [];
        state.loading_schedule = true;
      })
      .addCase(delete_message.fulfilled, (state, action) => {
        state.loading_message = false;
        state.delete_message_list = action.payload;
        state.error_message = null;
      })
      .addCase(delete_message.rejected, (state, action) => {
        state.loading_message = false;
        state.error_message = action.payload?.message ;
      });

  },
});


export const { resetStateFailure } = authSlice.actions;
export default authSlice.reducer;