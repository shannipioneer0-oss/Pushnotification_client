import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

// LOGIN API CALL


export const dashboard_count = createAsyncThunk(
  "dashboard_count",
  async ({ sent_date }, thunkAPI) => {
    try {
      const res = await axios.post("https://cmmsg.pioerp.com/api/send_push/dashboard_count", {
        sent_date
      });


      console.log(res.data.data);
      
      return res.data.data; // assume {token, user}
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response.data);
    }
  }
);


export const dashboard_community_list = createAsyncThunk(
  "dashboard_community_list" ,
  async ({ sent_date ,limit ,offset ,query }, thunkAPI) => {
    try {
      const res = await axios.post("https://cmmsg.pioerp.com/api/send_push/dashboard_community_list", {
        sent_date , limit ,offset ,query
      });

      
      return res.data.data; // assume {token, user}
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response.data);
    }
  }
);



export const dashboard_message_list_api = createAsyncThunk(
  "dashboard_message_list" ,
  async ({ sent_date , limit ,offset ,query }, thunkAPI) => {
    try {
      const res = await axios.post("https://cmmsg.pioerp.com/api/send_push/dashboard_message_list", {
        sent_date , limit ,offset ,query
      });

      
      return res.data.data; // assume {token, user}
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response.data);
    }
  }
);


export const dashboard_api_message = createAsyncThunk(
  "dashboard_api_message",
  async ({ dcode ,date , query}, thunkAPI) => {
    try {
      const res = await axios.post("https://cmmsg.pioerp.com/api/send_push/dashboard_api_message", {
        dcode ,date ,query
      });


       console.log(res.data.data+"=-=-=-");
      
      return res.data.data; // assume {token, user}
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response.data);
    }
  }
);

export const dashboard_api = createAsyncThunk(
  "dashboard_api",
  async ({ messageId ,device }, thunkAPI) => {
    try {
      const res = await axios.post("https://cmmsg.pioerp.com/api/send_push/dashboard_api", {
        messageId ,device
      });

      

      return res.data.data; // assume {token, user}
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response.data);
    }
  }
);



export const dashboard_success_log = createAsyncThunk(
  "dashboard_success_list",
  async ({ messageId }, thunkAPI) => {
    try {
      const res = await axios.post("https://cmmsg.pioerp.com/api/send_push/dashboard_success_log", {
        messageId
      });

      

      return res.data.data; // assume {token, user}
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response.data);
    }
  }
);





export const dashboard_failure_log = createAsyncThunk(
  "dashboard_failure_log",
  async ({ messageId }, thunkAPI) => {
    try {
      const res = await axios.post("https://cmmsg.pioerp.com/api/send_push/dashboard_failure_log", {
        messageId
      });

      

      return res.data.data; // assume {token, user}
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response.data);
    }
  }
);




export const dashboard_recieved_log = createAsyncThunk(
  "dashboard_recieved_log",
  async ({ messageId }, thunkAPI) => {
    try {
      const res = await axios.post("https://cmmsg.pioerp.com/api/send_push/dashboard_recieved_log", {
        messageId
      });

      

      return res.data.data; // assume {token, user}
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response.data);
    }
  }
);



export const dashboard_opened_log = createAsyncThunk(
  "dashboard_opened_log",
  async ({ messageId }, thunkAPI) => {
    try {
      const res = await axios.post("https://cmmsg.pioerp.com/api/send_push/dashboard_opened_log", {
        messageId
      });

    
      return res.data.data; // assume {token, user}
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response.data);
    }
  }
);




export const views_likes_count = createAsyncThunk(
  "views_likes_count",
  async ({ msgId }, thunkAPI) => {
    try {
      const res = await axios.post("https://cmmsg.pioerp.com/api/send_push/views_likes_count", {
        msgId
      });

    
      return res.data.data; // assume {token, user}
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response.data);
    }
  }
);




export const get_likes = createAsyncThunk(
  "get_likes",
  async ({ msgId }, thunkAPI) => {
    try {
      const res = await axios.post("https://cmmsg.pioerp.com/api/send_push/get_likes", {
        msgId
      });

    
      return res.data.data; // assume {token, user}
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response.data);
    }
  }
);



export const get_views = createAsyncThunk(
  "get_views",
  async ({ msgId }, thunkAPI) => {
    try {
      const res = await axios.post("https://cmmsg.pioerp.com/api/send_push/get_views", {
        msgId
      });

    
      return res.data.data; // assume {token, user}
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response.data);
    }
  }
);



export const non_members_list_api = createAsyncThunk(
  "non_members_list_api",
  async ({ messageId }, thunkAPI) => {
    try {
      const res = await axios.post("https://cmmsg.pioerp.com/api/send_push/non_members_list", {
        messageId
      });

      

      return res.data.data; // assume {token, user}
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response.data);
    }
  }
);



export const error_description = createAsyncThunk(
  "error_description",
  async ({ error_desc }, thunkAPI) => {
    try {
      const res = await axios.post("https://cmmsg.pioerp.com/api/send_push/error_description", {
        error_desc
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
    loading_dashboard: true,
    error_dashboard: null,
    dashboard_count_list:[],
    dashboard_community_listings:[],
    dashboard_message_listings:[],
    total_community_count:0,
    total_message_count:0,
    dashboard_list :[],
    dashboard_success_list:[],
    dashboard_message_list:[],
    dashboard_recieved_list:[],
    dashboard_failure_list:[],
    dashboard_opened_list:[],
    non_members_list:[],
    error_description_list:[],
    views_likes_count_list:[],
    msg_views_list:[],
    msg_likes_list:[]
  },
  reducers: {
   
    resetStateDashboard: (state) => {
      state.dashboard_list = [];
      state.dashboard_success_list = [];
      state.dashboard_opened_list = [];
      state.dashboard_recieved_list = [];
      state.dashboard_failure_list = [];
      state.dashboard_message_list =[];
      state.non_members_list = [];
      state.error_description_list = [];
    },

    resetStateErrorList: (state) => {

            state.error_description_list = [];


    }

  },
  extraReducers: (builder) => {


     builder
      .addCase(dashboard_count.pending, (state) => {
         state.dashboard_list = [];
        state.loading_dashboard = true;
      })
      .addCase(dashboard_count.fulfilled, (state, action) => {
        state.loading_dashboard = false;
        state.dashboard_count_list = action.payload;
        state.error_dashboard = null;
      })
      .addCase(dashboard_count.rejected, (state, action) => {
        state.loading_dashboard = false;
        state.error_dashboard = action.payload?.message ;
      });



      builder
      .addCase(dashboard_community_list.pending, (state) => {
         state.dashboard_list = [];
        state.loading_dashboard = true;
      })
      .addCase(dashboard_community_list.fulfilled, (state, action) => {
        state.loading_dashboard = false;
        state.dashboard_community_listings = action.payload[0];
        state.total_community_count  = action.payload[1][0]["total"]
        state.error_dashboard = null;
      })
      .addCase(dashboard_community_list.rejected, (state, action) => {
        state.loading_dashboard = false;
        state.error_dashboard = action.payload?.message ;
      });




      builder
      .addCase(dashboard_message_list_api.pending, (state) => {
         state.dashboard_list = [];
        state.loading_dashboard = true;
      })
      .addCase(dashboard_message_list_api.fulfilled, (state, action) => {
        state.loading_dashboard = false;
        state.dashboard_message_listings = action.payload[0];
        state.total_message_count  = action.payload[1][0]["total"]
        state.error_dashboard = null;
      })
      .addCase(dashboard_message_list_api.rejected, (state, action) => {
        state.loading_dashboard = false;
        state.error_dashboard = action.payload?.message ;
      });



    builder
      .addCase(dashboard_api_message.pending, (state) => {
         state.dashboard_list = [];
        state.loading_dashboard = true;
      })
      .addCase(dashboard_api_message.fulfilled, (state, action) => {
        state.loading_dashboard = false;
        state.dashboard_message_list = action.payload;
        state.error_dashboard = null;
      })
      .addCase(dashboard_api_message.rejected, (state, action) => {
        state.loading_dashboard = false;
        state.error_dashboard = action.payload?.message ;
      });


    builder
      .addCase(dashboard_api.pending, (state) => {
         state.dashboard_list = [];
        state.loading_dashboard = true;
      })
      .addCase(dashboard_api.fulfilled, (state, action) => {
        state.loading_dashboard = false;
        state.dashboard_list = action.payload;
        state.error_dashboard = null;
      })
      .addCase(dashboard_api.rejected, (state, action) => {
        state.loading_dashboard = false;
        state.error_dashboard = action.payload?.message ;
      });


    builder
      .addCase(dashboard_success_log.pending, (state) => {
         state.dashboard_success_list = [];
        state.loading_dashboard = true;
      })
      .addCase(dashboard_success_log.fulfilled, (state, action) => {
        state.loading_dashboard = false;
        state.dashboard_success_list = action.payload;
        state.dashboard_recieved_list = [];
        state.dashboard_failure_list = [];
        state.dashboard_opened_list  = [];
        state.error_dashboard = null;
      })
      .addCase(dashboard_success_log.rejected, (state, action) => {
        state.loading_dashboard = false;
        state.error_dashboard = action.payload?.message ;
      });

      

        builder
      .addCase(dashboard_recieved_log.pending, (state) => {
         state.dashboard_recieved_list = [];
        state.loading_dashboard = true;
      })
      .addCase(dashboard_recieved_log.fulfilled, (state, action) => {
        state.loading_dashboard = false;
        state.dashboard_recieved_list = action.payload;
        state.dashboard_success_list = [];
        state.dashboard_failure_list = [];
        state.dashboard_opened_list  = [];
        state.error_dashboard = null;
      })
      .addCase(dashboard_recieved_log.rejected, (state, action) => {
        state.loading_dashboard = false;
        state.error_dashboard = action.payload?.message ;
      });



         builder
      .addCase(dashboard_failure_log.pending, (state) => {
         state.dashboard_failure_list = [];
        state.loading_dashboard = true;
      })
      .addCase(dashboard_failure_log.fulfilled, (state, action) => {
        state.loading_dashboard = false;
        state.dashboard_failure_list = action.payload;
          state.dashboard_success_list = [];
        state.dashboard_recieved_list = [];
        state.dashboard_opened_list  = [];
        state.error_dashboard = null;
      })
      .addCase(dashboard_failure_log.rejected, (state, action) => {
        state.loading_dashboard = false;
        state.error_dashboard = action.payload?.message ;
      });



         builder
      .addCase(dashboard_opened_log.pending, (state) => {
         state.dashboard_opened_list = [];
        state.loading_dashboard = true;
      })
      .addCase(dashboard_opened_log.fulfilled, (state, action) => {
        state.loading_dashboard = false;
        state.dashboard_opened_list = action.payload;
         state.dashboard_success_list = [];
        state.dashboard_recieved_list = [];
        state.dashboard_failure_list  = [];
        state.error_dashboard = null;
      })
      .addCase(dashboard_opened_log.rejected, (state, action) => {
        state.loading_dashboard = false;
        state.error_dashboard = action.payload?.message ;
      });



      builder
      .addCase(non_members_list_api.pending, (state) => {
         state.non_members_list = [];
        state.loading_dashboard = true;
      })
      .addCase(non_members_list_api.fulfilled, (state, action) => {
        state.loading_dashboard = false;
        state.non_members_list = action.payload;
        state.error_dashboard = null;
      })
      .addCase(non_members_list_api.rejected, (state, action) => {
        state.loading_dashboard = false;
        state.error_dashboard = action.payload?.message ;
      });


       builder
      .addCase(error_description.pending, (state) => {
         state.non_members_list = [];
        state.loading_dashboard = true;
      })
      .addCase(error_description.fulfilled, (state, action) => {
        state.loading_dashboard = false;
        state.error_description_list = action.payload;
        state.error_dashboard = null;
      })
      .addCase(error_description.rejected, (state, action) => {
        state.loading_dashboard = false;
        state.error_dashboard = action.payload?.message ;
      });



       builder
      .addCase(views_likes_count.pending, (state) => {
         state.views_likes_count_list = [];
        state.loading_dashboard = true;
      })
      .addCase(views_likes_count.fulfilled, (state, action) => {
        state.loading_dashboard = false;
        state.views_likes_count_list = action.payload;
        state.error_dashboard = null;
      })
      .addCase(views_likes_count.rejected, (state, action) => {
        state.loading_dashboard = false;
        state.error_dashboard = action.payload?.message ;
      });



      builder
      .addCase(get_likes.pending, (state) => {
         state.msg_likes_list = [];
        state.loading_dashboard = true;
      })
      .addCase(get_likes.fulfilled, (state, action) => {
        state.loading_dashboard = false;
        state.msg_likes_list = action.payload;
        state.error_dashboard = null;
      })
      .addCase(get_likes.rejected, (state, action) => {
        state.loading_dashboard = false;
        state.error_dashboard = action.payload?.message ;
      });




       builder
      .addCase(get_views.pending, (state) => {
         state.msg_views_list = [];
        state.loading_dashboard = true;
      })
      .addCase(get_views.fulfilled, (state, action) => {
        state.loading_dashboard = false;
        state.msg_views_list = action.payload;
        state.error_dashboard = null;
      })
      .addCase(get_views.rejected, (state, action) => {
        state.loading_dashboard = false;
        state.error_dashboard = action.payload?.message ;
      });

  },
});


export const { resetStateDashboard , resetStateErrorList } = authSlice.actions;
export default authSlice.reducer;