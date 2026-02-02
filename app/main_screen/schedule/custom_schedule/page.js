"use client";

import DeleteButton from "@/components/ui_support/DeleteButton";
import DropdownWithMultiSelect2 from "@/components/ui_support/DropdownwithMultiSelect2";
import DropdownWithSearch from "@/components/ui_support/DropdownwithSearch";
import EditButton from "@/components/ui_support/EditButton";
import Loader from "@/components/ui_support/Loader";
import CronScheduler from "@/components/uis/cron_ui";
import { resetStateDashboard } from "@/store/dashboard";
import { Custom_schedule_task, customschedule_task, fetchCategory, fetchComunities, MemberList, resetState } from "@/store/pushnotification";
import { delete_schedule, delete_schedule_custom, update_schedule, update_schedule_custom } from "@/store/scheduler";
import { DeleteIcon, Edit } from "lucide-react";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";


export default function CustomScheduleMainPage() {


    const dispatch = useDispatch();
    const { list, loading, error , listfull , listcategory , listmembers , list_customschedule_task ,customschedule_task_data} = useSelector((state) => state.pushnotification);
     
    const [Communties, setCommunities] = useState([]);

    const [appId, setappId] = useState("");
    const [dcode, setDcode] = useState("");

    const [CustomMessage, setCustomMessage] = useState("");
    const [CustomTitle, setCustomTitle] = useState("");
    const [body, setBody] = useState("");
    const [category, setCategory] = useState("");

     const [open, setOpen] = useState(false);
      const [open2, setOpen2] = useState(false);
      const [jobId, setjobId] = useState("");

    const [CommunityLogo, setCommunityLogo] = useState(null);
  const [CommunityName, setCommunityName] = useState(null);
  const [CommunityId, setCommunityId] = useState(null);
  const [AppName, setAppName] = useState(null);

    const [Cron, setCron] = useState("");
       const [DateTime, setDateTime] = useState("");
           const [Scheduletype, setScheduleType] = useState("");


function getCookie(name) {
  if (typeof document === "undefined") return null;

  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length === 2) {
    return decodeURIComponent(parts.pop().split(";").shift());
  }

  return null;
}


const handleDateTime = (datetime) =>{

    console.log(datetime);

    setCron(datetime.split(",")[0]);
    setDateTime(datetime.split(",")[1]);

    console.log(Cron+"---"+DateTime);

  }


  const create_custom_schedule = () => {

    dispatch(customschedule_task({dcode:dcode , custom_message:CustomMessage , custom_title:CustomTitle , custom_description:body , 
        community_logo:CommunityLogo , sender_type: getCookie("logintype") , sender_name:getCookie("username"), cron:Cron , datetime:DateTime ,
        msg_send_type : "custom_schedule" , group_id:"0" , smj_id:CommunityId , samaj_name:CommunityName ,app_name:AppName ,category : category
    }));

  }


  useEffect(()=>{

    if(dcode != "" || customschedule_task_data.affectedRows >= 1){
       dispatch(Custom_schedule_task({dcode:dcode}));
    }
    

  },[ dcode  , customschedule_task_data]);
  



   useEffect(() => {
    
        dispatch(resetStateDashboard());
        dispatch(resetState());
        dispatch(fetchComunities());
        dispatch(fetchCategory());
        
      }, [dispatch]);



      const handleSelectApp = (app) => {
          
              
          
            if(app.length > 0){
          
              setappId(app[0].value[0]);
              setAppName(app["0"].label);
      
          
            if(app["0"].value[0] != "0"){
          
            setCommunities([
            {
              label: "All",
              value: ["0", "0", "0", "0", "0"],
            },
            ...listfull.filter(item => app.map( item2 => item2.value[0].toString()).join(",").includes(item.AppID) ).map(item => ({
                   label: item.SmjName,
                   value: [item.SmjID ,item.SmjName , item.DCode , item.ServerType , item.SmjLogoUrl]
                  }))]);
          
                }else{
          
             setCommunities([
            {
              label: "All",
              value: ["0", "0", "0", "0", "0"],
            },
            ...listfull.map(item => ({
                   label: item.SmjName,
                   value: [item.SmjID ,item.SmjName , item.DCode , item.ServerType , item.SmjLogoUrl]
                  }))]);
          
                }
              }
          
            }
          
            const handleCommunity = (community) => {
    
              console.log(community);
    
             if(community.length > 0){
          
                console.log(community[0].value[4]);

      setCommunityLogo(community[0].value[4]);
      setCommunityId(community[0].value[0]);
      setCommunityName(community[0].value[1]);


                
                   if(community[0].value[0] == "0"){
               
                     setDcode(Communties.map(item => item.value[2]).join(","));
      
                     dispatch(MemberList({ dcode: Communties.map(item => item.value[2]).join(",") }));
                  
               
                   }else{
               
                     setDcode(community.map(item => item.value[2]).join(","));
                     dispatch(MemberList({ dcode: community.map(item => item.value[2]).join(",") }));
                  
                   }
               
                 }else{
               
                   setDcode("");
               
                 }
          
            }


               const editclick = (jobId) => {

        setOpen2(true);
        setjobId(jobId);

     }

     const deleteclick = (jobId , ScheduleType) => {

        setOpen(true);
        setjobId(jobId);
        setScheduleType(ScheduleType);

     }

     const onClose = () => {
             setOpen(false);
          }
     
          const onDelete = () => {
             dispatch(delete_schedule_custom({jobId: jobId , schedule_type: Scheduletype}));

              setTimeout(() => {
                       dispatch(Custom_schedule_task({dcode:dcode}));
                    }, 700);
                    
          }


          const onOk = () => {


              console.log(jobId);
          
                  setOpen2(false);
                  dispatch(update_schedule_custom({cron:Cron , datetime:DateTime , jobId:jobId}));

                  setTimeout(() => {
                       dispatch(Custom_schedule_task({dcode:dcode}));
                    }, 700);
          
             }
          

    return (
                    <>
                    
                    <Loader visible={loading} />
                        <DeleteButton onDelete={onDelete} open={open} onClose={onClose} />
                                <EditButton onCancel={()=> setOpen2(false) } onOk={onOk} open={open2} handle_date_time={handleDateTime}/>
                    
        
                    <div className="min-h-screen p-10 bg-gray-100 flex justify-center">
                
                      
                      <div className="w-full max-w-5xl bg-white shadow-2xl rounded-2xl p-10 border">
                
                        {/* PAGE TITLE */}
                        <h1 className="text-4xl font-bold text-blue-700 mb-12 text-center">
                          Custom Schedule Page
                        </h1>
            
                        <div className="flex gap-4">

                          
            
                           <section>
                                       <label className="font-semibold mb-2 block text-gray-900 text-lg">
                                         Select App
                                       </label>
                                   { getCookie("logintype") == "pioneer"  && list.length > 0 ?    <DropdownWithMultiSelect2 options={list} placeholder="Select App" onSelect={handleSelectApp}/> :
    
     <div className="w-110 bg-gray-800 text-white p-3 rounded-lg flex flex-wrap items-center gap-1 min-h-[48px] text-white">
                  { listfull && listfull.find(item => item.AppID === getCookie("appId"))?.AppName || ""}
                </div>
        }
                            </section>
                           
                                     <section>
                                       <label className="font-semibold mb-2 block text-gray-900 text-lg">
                                         Select Community
                                       </label>
                                       <DropdownWithMultiSelect2
                                         options={ Communties.length > 0 ? Communties : []}
                                         placeholder="Select Community"
                                         onSelect={handleCommunity}
                                       />
                                     </section>
        
        
                                    
            
                        </div>

                         <section className="mt-5">
                                      <label className="font-semibold mb-2 block text-gray-900 text-lg">
                                        Select Category
                                      </label>
                                      <DropdownWithSearch
                                        options={listcategory.length > 0 ? listcategory : []}
                                        placeholder="Select Category"
                                        value={category}
                                        onSelect={(e) => setCategory(e.label)}
                                      />
                                    </section>

                        <div className="mt-5 space-y-4">
          <section className="mr-10">
            <label className="font-semibold mb-2 block text-gray-900 text-lg">
             Custom Message Notification
            </label>
            <input
              type="text"
              className="w-full border p-3 rounded-lg text-gray-900 text-lg"
              placeholder="Enter Custom Message"
              value={CustomMessage}
               onChange={(e) => setCustomMessage(e.target.value)}
            />
          </section>


           <section className="mr-10">
            <label className="font-semibold mb-2 block text-gray-900 text-lg">
             Custom Message Title
            </label>
            <input
              type="text"
              className="w-full border p-3 rounded-lg text-gray-900 text-lg"
              placeholder="Enter message title"
              value={CustomTitle}
               onChange={(e) => setCustomTitle(e.target.value)}
            />
          </section>

          <section className="mr-10">
            <label className="font-semibold mb-2 block text-gray-900 text-lg">
             Custom Message Description
            </label>
            <textarea
              rows={4}
              className="w-full border p-3 rounded-lg text-gray-900 text-lg"
              placeholder="Enter message description"
              value={body}
              onChange={(e) => setBody(e.target.value)}
            />
          </section>

          <CronScheduler  handledatetime={handleDateTime}/>

          <div className="mt-16 flex justify-center">
          <button className="bg-blue-700 text-white px-10 py-3 rounded-xl text-xl font-bold shadow-lg hover:bg-blue-800" 
          onClick={create_custom_schedule}>
            Create Custom Schedule
          </button>
          </div>

          </div>





<div className="overflow-x-auto rounded-lg border border-gray-700 mt-10">
      <table className="min-w-full bg-gray-900 text-sm text-white">
        <thead className="bg-gray-800 text-gray-300">
          <tr>
            <th className="px-4 py-3 text-left">Title</th>
            <th className="px-4 py-3 text-left">Community Code</th>
            <th className="px-4 py-3 text-left">Message</th>
            <th className="px-4 py-3 text-left">Description</th>
            <th className="px-4 py-3 text-left">Logo</th>
            <th className="px-4 py-3 text-left">Schedule</th>
            <th className="px-4 py-3 text-left">Start</th>
            <th className="px-4 py-3 text-left">Update</th>
          </tr>
        </thead>

        <tbody>
          {list_customschedule_task.length > 0 ? list_customschedule_task.map((row, index) => (
            <tr
              key={index}
              className="border-t border-gray-700 hover:bg-gray-800 transition"
            >
              <td className="px-4 py-2 font-mono">{row.custom_title}</td>

              <td className="px-4 py-2 font-medium">
                {row.dcode}
              </td>

              <td className="px-4 py-2 max-w-xs truncate">
                {row.custom_message}
              </td>

              <td className="px-4 py-2 max-w-sm truncate text-gray-300">
                {row.custom_description}
              </td>

              <td className="px-4 py-2">
                {row.community_logo ? (
                  <img
                    src={row.community_logo}
                    alt="logo"
                    className="w-10 h-10 rounded object-cover border border-gray-600"
                  />
                ) : (
                  <span className="text-gray-500">—</span>
                )}
              </td>

              <td className="px-4 py-2">
                <div className="text-xs">
                  <div className="font-mono">{row.cronexpr}</div>
                  <div className="text-gray-400">{row.schedule_type}</div>
                </div>
              </td>

              <td className="px-4 py-2 text-xs">
                <div>{row.start_date}</div>
                <div className="text-gray-400">{row.cron_expr}</div>
              </td>

             <td className="text-center"> {row.schedule_type == "cycle" ? <Edit  color="white" onClick={() => editclick(row.Id)}/> : "" } <DeleteIcon color="white"  onClick={() => deleteclick(row.Id , row.schedule_type)}/></td>
              
            </tr>
          )) :  <tr><td> <div className="text-center text-gray-400 py-10">
        No scheduled messages found
      </div></td></tr>
      
      }
        </tbody>
      </table>
    </div>



                        </div>

                        </div>

                        </>

    );


}