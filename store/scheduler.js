import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

// LOGIN API CALL
export const scheduler_list = createAsyncThunk(
  "scheduler_list",
  async ({ dcode, start_date ,end_date , limit ,offset }, thunkAPI) => {
    try {
      const res = await axios.post("https://cmmsg.pioerp.com/api/send_push/list_schedule", {
        dcode,
        start_date,
        end_date,
        limit,
        offset
      });

      

      return res.data.data; // assume {token, user}
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response.data);
    }
  }
);




export const delete_schedule = createAsyncThunk(
  "delete_schedule",
  async ({ jobId , schedule_type }, thunkAPI) => {

    
    try {
      const res = await axios.post("https://cmmsg.pioerp.com/api/send_push/cancel_cron_task", {
        jobId , schedule_type});

      return res.data; // assume {token, user}
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response.data);
    }
  }
);


export const update_schedule = createAsyncThunk(
  "update_schedule",
  async ({ jobId , datetime ,cron }, thunkAPI) => {

     let schedule_type = "0" , date = "0" ,month = "0" ,year ="0" ,hour = "0" ,minute = "0",second = "0";
     let cronexpr = "0";
    
     if(cron == "0"){


      console.log(datetime+"----"+cron)
     

     schedule_type = "once"; 
     date = datetime.split("-")[0].split("/")[0];
     month = datetime.split("-")[0].split("/")[1];
     year = datetime.split("-")[0].split("/")[2];

     console.log(date+"---"+date+"--"+month);

     hour = datetime.split("-")[1].split(":")[0];
     minute = datetime.split("-")[1].split(":")[1];
     second = datetime.split("-")[1].split(":")[2];


     console.log(hour+"---"+minute+"--"+second+"--"+date+"---"+month+"---"+year);
     cronexpr = datetime;

     console.log(datetime);

    

   


  }else{

     schedule_type = "cycle"; 
     cronexpr = cron;

  }


  console.log(cronexpr);

    try {
      const res = await axios.post("https://cmmsg.pioerp.com/api/send_push/update_cron_task", {
        jobId ,schedule_type ,date , month ,year ,hour ,minute ,second ,cronexpr
      });

      console.log(res.data);

      return res.data; // assume {token, user}
    } catch (err) {

      console.log(err);
      return thunkAPI.rejectWithValue(err.response.data);
    }
  }
);


export const delete_schedule_custom = createAsyncThunk(
  "delete_schedule_custom",
  async ({ jobId , schedule_type }, thunkAPI) => {

    
    try {
      const res = await axios.post("https://cmmsg.pioerp.com/api/send_push/cancel_cron_task_custom", {
        jobId , schedule_type});

      return res.data.data; // assume {token, user}
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response.data);
    }
  }
);



export const update_schedule_custom = createAsyncThunk(
  "update_schedule_custom",
  async ({ jobId , datetime ,cron }, thunkAPI) => {

     let schedule_type = "0" , date = "0" ,month = "0" ,year ="0" ,hour = "0" ,minute = "0",second = "0";
     let cronexpr = "0";
    
     if(cron == "0"){


      console.log(datetime+"----"+cron)
     

     schedule_type = "once"; 
     date = datetime.split("-")[0].split("/")[0];
     month = datetime.split("-")[0].split("/")[1];
     year = datetime.split("-")[0].split("/")[2];

     console.log(date+"---"+date+"--"+month);

     hour = datetime.split("-")[1].split(":")[0];
     minute = datetime.split("-")[1].split(":")[1];
     second = datetime.split("-")[1].split(":")[2];


     console.log(hour+"---"+minute+"--"+second+"--"+date+"---"+month+"---"+year);
     cronexpr = datetime;

     console.log(datetime);

    

   


  }else{

     schedule_type = "cycle"; 
     cronexpr = cron;

  }


  console.log(cronexpr);

    try {
      const res = await axios.post("https://cmmsg.pioerp.com/api/send_push/update_cron_task_custom", {
        jobId ,schedule_type ,date , month ,year ,hour ,minute ,second ,cronexpr
      });

      console.log(res.data);

      return res.data; // assume {token, user}
    } catch (err) {

      console.log(err);
      return thunkAPI.rejectWithValue(err.response.data);
    }
  }
);



const authSlice = createSlice({
  name: "auth",
  initialState: {
    list_schedule: [],
    total:0,
    delete_schedule_id:0,
    update_schedule_id:0,
    loading_schedule: true,
    error_schedule: null,
  },
  reducers: {
   
  },
  extraReducers: (builder) => {

    builder
      .addCase(scheduler_list.pending, (state) => {
         state.list_schedule = [];
        state.loading_schedule = true;
      })
      .addCase(scheduler_list.fulfilled, (state, action) => {
        state.loading_schedule = false;
        state.list_schedule = action.payload[0];
        state.total = action.payload[1][0]["total"];
        state.error_schedule = null;
      })
      .addCase(scheduler_list.rejected, (state, action) => {
        state.loading_schedule = false;
        state.error_schedule = action.payload?.message ;
      });


      builder
      .addCase(update_schedule.pending, (state) => {
         state.list_schedule = [];
        state.loading_schedule = true;
        state.update_schedule_id = 0;
      })
      .addCase(update_schedule.fulfilled, (state, action) => {
        state.loading_schedule = false;
        state.update_schedule_id = 1;
        state.error_schedule = null;
      })
      .addCase(update_schedule.rejected, (state, action) => {
        state.loading_schedule = false;
        state.update_schedule_id = 2;
        state.error_schedule = action.payload?.message ;
      });



      builder
      .addCase(delete_schedule.pending, (state) => {
         state.list_schedule = [];
        state.loading_schedule = true;
        state.delete_schedule_id = 0;
      })
      .addCase(delete_schedule.fulfilled, (state, action) => {
        state.loading_schedule = false;
        state.delete_schedule_id = 1;
        state.error_schedule = null;
      })
      .addCase(delete_schedule.rejected, (state, action) => {
        state.loading_schedule = false;
        state.delete_schedule_id = 2;
        state.error_schedule = action.payload?.message ;
      });


  },
});


export default authSlice.reducer;
