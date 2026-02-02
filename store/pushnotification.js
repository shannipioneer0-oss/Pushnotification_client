import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

// FETCH APPS LIST API CALL
export const fetchComunities = createAsyncThunk(
  "push",
  async (_, thunkAPI) => {
    try {
      const res = await axios.get("https://app.communitymsg.com/api/Samaj/GetSamajList"); 
      // Expecting response structure:
      // { success:1, data:[{ SmjID, SmjName, ... }] }

      console.log(res.data.data.find(item => item.DCode == "BMCS"));
     

      return res.data.data; // return only array
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data || "Something went wrong");
    }
  }
);


export const fetchCategory = createAsyncThunk(
  "push2",
  async (_, thunkAPI) => {
    try {
      const res = await axios.get("https://app.communitymsg.com/api/Samaj/GetCategoryList"); 
     
      return res.data.data; // return only array
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data || "Something went wrong");
    }
  }
);



export const MemberListTotal = createAsyncThunk(
  "memberlist_total",
  async ({ dcode }, thunkAPI) => {
    try {
      const res = await axios.post("https://app.communitymsg.com/api/Samaj/MemberList", {"DCode":dcode});

      console.log(res.data.data)
      
      return res.data.data; // assume {token, user}
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response.data);
    }
  }
);


export const MemberList = createAsyncThunk(
  "push3",
  async ({ dcode }, thunkAPI) => {
    try {
      const res = await axios.post("https://app.communitymsg.com/api/Samaj/MemberList" , {"DCode":dcode});

      console.log(res.data.data);

      
      return res.data.data; // assume {token, user}
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response.data);
    }
  }
);



export const sendPush = createAsyncThunk(
  "push4",
  async ({ dcode , category , title ,body ,data , sender_type ,sender_name ,selected_files , community_logo , group_type  ,  
    group_id , community_id , app_name ,smj_name ,msgId ,nonmember} , thunkAPI) => {
    try {

      console.log(community_logo+"-----");
      console.log(JSON.stringify(data));

   const formData = new FormData();

   let file_name = "";
  // Append multiple files
  selected_files.forEach((file) => {
    formData.append("files", file.file);
  });

  formData.append("dcode" , dcode)
  formData.append("files_name" , file_name)

  

  formData.append("community_logo" , community_logo);

  if(community_logo){
  formData.append("community_logo_name" , community_logo);
  }

  // Append normal fields
  formData.append("category", category);
  formData.append("title", title);
  formData.append("body", body);

 
  formData.append("data", JSON.stringify(data));

  formData.append("sender_type", sender_type);
  formData.append("sender_name", sender_name);

  formData.append("group_type", group_type);
  formData.append("group_id", group_id);

  formData.append("community_id", community_id);
  formData.append("app_name", app_name);
  formData.append("smj_name", smj_name);
  formData.append("msgId", msgId);
  formData.append("nonmember", nonmember);



  


      const res = await axios.post("https://cmmsg.pioerp.com/api/send_push/send_fcm_notification", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

      return res.data; // assume {token, user}
    } catch (err) {

        console.log(err);
      return thunkAPI.rejectWithValue(err.response.data);
    }
  }
);



export const schedule_task = createAsyncThunk(
  "push5",
  async ({ dcode , category , title ,body ,data , sender_type ,sender_name ,selected_files , community_logo , cron ,datetime
     ,send_type ,group_type , group_id , smj_id , samaj_name , app_name  } , thunkAPI) => {
    try {

     

   const formData = new FormData();

   let file_name = "";
  // Append multiple files
  selected_files.forEach((file) => {
    formData.append("files", file.file);
  });

  formData.append("dcode" , dcode)
  formData.append("files_name" , file_name)

  console.log(community_logo);

  formData.append("community_logo" , community_logo);

  if(community_logo){
  formData.append("community_logo_name" , community_logo);
  }

  // Append normal fields
  formData.append("category", category);
  formData.append("title", title);
  formData.append("body", body);



  formData.append("sender_type", sender_type);
  formData.append("sender_name", sender_name);

  formData.append("send_type", send_type);
  formData.append("group_type", group_type);
  formData.append("group_id", group_id);

  formData.append("smj_id", smj_id);
  formData.append("app_name", app_name);
  formData.append("samaj_name", samaj_name);

  console.log(cron+"-=-=-=-=-=-=");

  let res = "";

  if(cron == "0"){

    formData.append("schedule_type", "once");
    formData.append("cronexpr" , datetime);

    let date = datetime.split("-")[0].split("/")[0];
    let month = datetime.split("-")[0].split("/")[1];
    let year = datetime.split("-")[0].split("/")[2];

    let hour = datetime.split("-")[1].split(":")[0];
    let minute = datetime.split("-")[1].split(":")[1];
    let second = datetime.split("-")[1].split(":")[2];

    formData.append("year" , year);
    formData.append("month" , month);
    formData.append("date" , date);

    formData.append("hour" , hour);
    formData.append("minute" , minute);
    formData.append("second" , second);

    formData.append("runatdate" , year+"-"+month+"-"+date+"T"+hour+":"+minute+":"+second)


     res = await axios.post("https://cmmsg.pioerp.com/api/scheduler/schedule_specific_datetime", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    

  }else{

    formData.append("schedule_type", "cycle");
    formData.append("cronexpr", cron);

     res = await axios.post("https://cmmsg.pioerp.com/api/scheduler/schedule_cronjobs", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

  }

     

    
      

    console.log(res.data.data);

      return res.data.data; // assume {token, user}
    } catch (err) {

        console.log(err);
      return thunkAPI.rejectWithValue(err.response.data);
    }
  }
);


export const customschedule_task = createAsyncThunk(
  "push6",
  async ({ dcode , custom_message , custom_title , custom_description , community_logo , sender_type ,sender_name ,  cron ,datetime ,
    msg_send_type , group_id , smj_id , samaj_name ,app_name , category
   } , thunkAPI) => {
    try {

    
  const formData = new FormData();

  formData.append("dcode" , dcode);
  formData.append("category" , category) 
  formData.append("custom_message" , custom_message);
  formData.append("community_logo" , community_logo);

  // Append normal fields
  formData.append("custom_title", custom_title);
  formData.append("custom_description", custom_description);

  formData.append("msg_send_type", msg_send_type);
  formData.append("group_id", group_id);
  formData.append("smj_id", smj_id);
  formData.append("samaj_name", samaj_name);
  formData.append("app_name", app_name);

  formData.append("sender_type", sender_type);
  formData.append("sender_name", sender_name);

  console.log(cron+"-=-=-=-=-=-=");

  if(cron == "0"){

    formData.append("schedule_type", "once");
    formData.append("cronexpr" , datetime);

    let date = datetime.split("-")[0].split("/")[0];
    let month = datetime.split("-")[0].split("/")[1];
    let year = datetime.split("-")[0].split("/")[2];

    let hour = datetime.split("-")[1].split(":")[0];
    let minute = datetime.split("-")[1].split(":")[1];
    let second = datetime.split("-")[1].split(":")[2];

    formData.append("year" , year);
    formData.append("month" , month);
    formData.append("date" , date);

    formData.append("hour" , hour);
    formData.append("minute" , minute);
    formData.append("second" , second);
    formData.append("runatdate" , year+"-"+month+"-"+date+"T"+hour+":"+minute+":"+second)


    const res = await axios.post("https://cmmsg.pioerp.com/api/scheduler/custom_schedule_specific_datetime", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    return res.data.data; 

  }else{

    formData.append("schedule_type", "cycle");
    formData.append("cronexpr", cron);

    const res = await axios.post("https://cmmsg.pioerp.com/api/scheduler/custom_schedule_cron_jobs", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    return res.data.data; 
  }

      

       console.log(res.data.data);

      // assume {token, user}
    } catch (err) {

        console.log(err);
      return thunkAPI.rejectWithValue(err.response.data);
    }
  }
);



export const SaveMessage = createAsyncThunk(
  "save_message",
  async ({ category ,
    message,
whatsappnumber,
datetime,
isadmin,
isactive,
reason,
reason_isread,
familyid,
familyhead,
membername,
memberid,
title,
mobile,
device_token,
communityId,
time,
selected_files
} , thunkAPI) => {
    try {

      
   const formData = new FormData();

   let file_name = "";
  // Append multiple files
  selected_files.forEach((file) => {
    formData.append("files", file.file);
  });

 const images = Array(10).fill("0");

  selected_files.slice(0, 10).forEach((item, index) => {

  if (item?.file) {
    images[index] = item.file.name;
  }
  
});


console.log(images[0]+"---"+images[1]+"---"+images[2]+"---"+images[3]);

formData.append("category", category);
formData.append("message", message);
formData.append("whatsappnumber", whatsappnumber);

console.log(images[0]+"---"+images[1]);

// images (dynamic – only if exists)
formData.append("image1", images[0] );
formData.append("image2", images[1]);
formData.append("image3", images[2]);
formData.append("image4", images[3]);
formData.append("image5", images[4]);
formData.append("image6", images[5]);
formData.append("image7", images[6]);
formData.append("image8", images[7]);
formData.append("image9", images[8]);
formData.append("image10", images[9]);

formData.append("datetime", datetime);
formData.append("isadmin", isadmin);
formData.append("isactive", isactive);
formData.append("reason", reason);
formData.append("reason_isread", reason_isread);
formData.append("familyid", familyid);
formData.append("familyhead", familyhead);
formData.append("membername", membername);
formData.append("memberid", memberid);
formData.append("title", title);
formData.append("mobile", mobile);
formData.append("device_token", device_token);
formData.append("communityId", communityId);
formData.append("time", time);
  


      const res = await axios.post("https://cmmsg.pioerp.com/api/send_push/insert_message", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    console.log(res.data+"-=-=-=-=-=-=");

      return res.data.data; // assume {token, user}
    } catch (err) {

        console.log(err);
      return thunkAPI.rejectWithValue(err.response.data);
    }
  }
);





export const Custom_schedule_task = createAsyncThunk(
  "push8",
  async ({ dcode }, thunkAPI) => {
    try {
      const res = await axios.post("https://cmmsg.pioerp.com/api/send_push/schedule_customtask_list", {"dcode":dcode});

      console.log(res.data.data);

      
      return res.data.data; // assume {token, user}
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response.data);
    }
  }
);



const appSlice = createSlice({
  name: "pushnotification",
  initialState: {
    list: [],
    listfull: [],
    listcategory: [],
    listmembers :[],
    listmembers_all_token:[],
    listmemberstotal:[],
    sendPushList:{},
    schedule_task_list:{},
    customschedule_task_data:{},
    list_customschedule_task:[],
    saveMessageObj:null,
    loading: false,
    error: null,
  },

  reducers: {

    resetState: (state) => {
      state.list = [];
      state.listfull = [];
      state.listcategory = [];
      state.listmembers = [];
      state.listmemberstotal = [];
      state.sendPushList = {};
      state.schedule_task_list = {};
      state.customschedule_task_data = {};
      state.list_customschedule_task=[];
      state.loading = false;
      state.error = null;
    },

  },

  extraReducers: (builder) => {

    // ----------------------------
    // FETCH COMMUNITIES
    // ----------------------------
    builder
      .addCase(fetchComunities.pending, (state) => {
        state.loading = true;
      })

      .addCase(fetchComunities.fulfilled, (state, action) => {
        const seen = new Set();

        state.loading = false;
        state.listfull = action.payload;

        state.list = [
  {
    label: "All",
    value: ["0", "0", "0", "0", "0"],
  }, ...action.payload
          .filter((item) => {
            if (seen.has(item.AppName)) return false;
            seen.add(item.AppName);
            return true;
          })
          .map((item) => ({
            label: item.AppName,
            value: [
              item.AppID,
              item.SmjID,
              item.SmjName,
              item.DCode,
              item.ServerType,
            ],
          }))];

        state.error = null;
      })

      .addCase(fetchComunities.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Failed to load communities";
      });

    // ----------------------------
    // FETCH CATEGORY
    // ----------------------------
    builder
      .addCase(fetchCategory.pending, (state) => {
        state.loading = true;
      })

      .addCase(fetchCategory.fulfilled, (state, action) => {
        state.loading = false;

        state.listcategory = 
        action.payload.map((item) => ({
          label: item.CatName,
          value: item.CatID,
        }));

        state.error = null;
      })

      .addCase(fetchCategory.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Failed to load category";
      });



      builder
      .addCase(MemberList.pending, (state) => {
        state.loading = true;
      })

      .addCase(MemberList.fulfilled, (state, action) => {
        state.loading = false;
        state.listmembers = action.payload.filter(item => item.TokenId != "");
        state.listmembers_all_token = action.payload;
        state.error = null;
      })

      .addCase(MemberList.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Failed to load category";
      });




        builder
      .addCase(MemberListTotal.pending, (state) => {
        state.loading = true;
      })

      .addCase(MemberListTotal.fulfilled, (state, action) => {
        state.loading = false;
        state.listmemberstotal = action.payload;
        state.error = null;
      })

      .addCase(MemberListTotal.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Failed to load category";
      });



      builder
      .addCase(sendPush.pending, (state) => {
        state.loading = true;
      })

      .addCase(sendPush.fulfilled, (state, action) => {
        state.loading = false;
        state.sendPushList = action.payload;
        state.error = null;
      })

      .addCase(sendPush.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Failed to load category";
      });



       builder
      .addCase(schedule_task.pending, (state) => {
        state.loading = true;
      })

      .addCase(schedule_task.fulfilled, (state, action) => {
        state.loading = false;
        state.schedule_task_list = action.payload;
        state.error = null;
      })

      .addCase(schedule_task.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Failed to load category";
      });



      builder
      .addCase(customschedule_task.pending, (state) => {
        state.loading = true;
      })

      .addCase(customschedule_task.fulfilled, (state, action) => {
        state.loading = false;
        state.customschedule_task_data = action.payload;
        state.error = null;
      })

      .addCase(customschedule_task.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Failed to load category";
      });



      builder
      .addCase(SaveMessage.pending, (state) => {
        state.loading = true;
      })

      .addCase(SaveMessage.fulfilled, (state, action) => {
        state.loading = false;
        state.saveMessageObj = action.payload;
        state.error = null;
      })

      .addCase(SaveMessage.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Failed to load category";
      });


      builder
      .addCase(Custom_schedule_task.pending, (state) => {
        state.loading = true;
      })

      .addCase(Custom_schedule_task.fulfilled, (state, action) => {
        state.loading = false;
        state.list_customschedule_task = action.payload;
        state.error = null;
      })

      .addCase(Custom_schedule_task.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Failed to load category";
      });

  },
});

export const { resetState } = appSlice.actions;
export default appSlice.reducer;