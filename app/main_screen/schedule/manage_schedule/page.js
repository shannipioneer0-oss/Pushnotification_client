"use client";

import DropdownWithMultiSelect2 from "@/components/ui_support/DropdownwithMultiSelect2";
import Loader from "@/components/ui_support/Loader";
import { fetchComunities, resetState } from "@/store/pushnotification";
import { delete_schedule, scheduler_list, update_schedule } from "@/store/scheduler";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {DeleteIcon, Edit} from "lucide-react";
import DeleteButton from "@/components/ui_support/DeleteButton";
import EditButton from "@/components/ui_support/EditButton";




export default function ManageSchedulePage() {


  const dispatch = useDispatch();
  const { list, loading, error , listfull , listcategory , listmembers} = useSelector((state) => state.pushnotification);

  const {  loading_schedule , error_schedule , delete_schedule_id , update_schedule_id  , list_schedule , total} = useSelector((state) => state.schedule);

  const [Communties, setCommunities] = useState([]);
  const [appId, setappId] = useState("");
  const [dcode, setDcode] = useState("");

  const[startDate , setStartDate] = useState("");
  const[endDate , setEndDate] = useState("");

  const[startDate2 , setStartDate2] = useState("");
  const[endDate2 , setEndDate2] = useState("");

  const[page , onPageChange] = useState(1);
  const [open, setOpen] = useState(false);
  const [open2, setOpen2] = useState(false);

    const [Cron, setCron] = useState("");
   const [DateTime, setDateTime] = useState("");
    const [Scheduletype, setScheduleType] = useState("");




  const [jobId, setjobId] = useState("");

  let limit = 10 , offset = 0;


  function getCookie(name) {
  if (typeof document === "undefined") return null;

  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length === 2) {
    return decodeURIComponent(parts.pop().split(";").shift());
  }

  return null;
 }

 
  function formatDateTime(dateTimeStr) {
  const date = new Date(dateTimeStr);

  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = date.getFullYear();

  let hours = date.getHours();
  const minutes = String(date.getMinutes()).padStart(2, '0');
  const seconds = String(date.getSeconds()).padStart(2, '0');

  const ampm = hours >= 12 ? 'PM' : 'AM';
  hours = hours % 12 || 12; // 0 → 12

  hours = String(hours).padStart(2, '0');

  return `${day}/${month}/${year} ${hours}:${minutes}:${seconds} ${ampm}`;
}


// Example


useEffect(()=>{

const now = new Date();
  now.setHours(0, 0, 0, 0); // 23:59:00

  const yyyy = now.getFullYear();
  const mm = String(now.getMonth() + 1).padStart(2, "0");
  const dd = String(now.getDate()).padStart(2, "0");
  const hh = String(now.getHours()).padStart(2, "0");
  const mi = String(now.getMinutes()).padStart(2, "0");

  const now2 = new Date();
  now2.setHours(23, 59, 0, 0); // 23:59:00

  const yyyy2 = now2.getFullYear();
  const mm2 = String(now2.getMonth() + 1).padStart(2, "0");
  const dd2 = String(now2.getDate()).padStart(2, "0");
  const hh2 = String(now2.getHours()).padStart(2, "0");
  const mi2 = String(now2.getMinutes()).padStart(2, "0");

  setStartDate(`${yyyy}-${mm}-${dd}T${hh}:${mi}`);
  setEndDate(`${yyyy2}-${mm2}-${dd2}T${hh2}:${mi2}`);

  setStartDate2(`${yyyy}-${mm}-${dd}T${hh}:${mi}`);
  setEndDate2(`${yyyy2}-${mm2}-${dd2}T${hh2}:${mi2}`);


},[]);
// → "14/12/2025"


 useEffect(() => {

    dispatch(resetState());
    dispatch(fetchComunities());
  }, [dispatch]);


  useEffect(() => {
  
  
       setCommunities([
    {
      label: "All",
      value: ["0", "0", "0", "0", "0"],
    },
    ...listfull.filter(item =>  item.AppID == getCookie("appId")).map(item => ({
           label: item.SmjName,
           value: [item.SmjID ,item.SmjName , item.DCode , item.ServerType]
          }))]);
  
    
  
    } , [listfull]);


  const handleSelectApp = (app) => {

    

  if(app.length > 0){

    setappId(app[0].value[0]);

  if(app["0"].value[0] != "0"){

  setCommunities([
  {
    label: "All",
    value: ["0", "0", "0", "0", "0"],
  },
  ...listfull.filter(item => app.map( item2 => item2.value[0].toString()).join(",").includes(item.AppID) ).map(item => ({
         label: item.SmjName,
         value: [item.SmjID ,item.SmjName , item.DCode , item.ServerType]
        }))]);

      }else{

   setCommunities([
  {
    label: "All",
    value: ["0", "0", "0", "0", "0"],
  },
  ...listfull.map(item => ({
         label: item.SmjName,
         value: [item.SmjID ,item.SmjName , item.DCode , item.ServerType]
        }))]);

      }
    }

  }

  const handleCommunity = (community) => {

   if(community.length > 0){

      console.log(community);
     
         if(community[0].value[0] == "0"){
     
           setDcode(Communties.map(item => item.value[2]).join(","));
        
     
         }else{
     
           setDcode(community.map(item => item.value[2]).join(","));
        
         }
     
       }else{
     
         setDcode("");
     
       }

  }

     useEffect(()=>{

        dispatch(scheduler_list({dcode:dcode , start_date:startDate2 ,end_date:endDate2 , limit:limit ,offset: page == 1 ? 0 : (limit*(page-1)) }));
      }
     ,[startDate , endDate ,dcode ,page , delete_schedule_id , update_schedule_id]);



     const editclick = (jobId) => {

        setOpen2(true);
        setjobId(jobId);

     }

     const deleteclick = (jobId ,schedule_type) => {

        setOpen(true);
        setjobId(jobId);
        setScheduleType(schedule_type);

     }

     const onClose = () => {
        setOpen(false);
     }

     const onDelete = () => {
        dispatch(delete_schedule({jobId: jobId ,schedule_type:Scheduletype}));
     }


     const handleDateTime = (datetime) =>{

    console.log(datetime);

    setCron(datetime.split(",")[0]);
    setDateTime(datetime.split(",")[1]);

    }

    const onOk = () => {

        setOpen2(false);
        dispatch(update_schedule({cron:Cron , datetime:DateTime , jobId:jobId}));

   }


    useEffect(()=>{
      
      const now = new Date();
        now.setHours(0, 0, 0, 0); // 23:59:00
      
        const yyyy = now.getFullYear();
        const mm = String(now.getMonth() + 1).padStart(2, "0");
        const dd = String(now.getDate()).padStart(2, "0");
        const hh = String(now.getHours()).padStart(2, "0");
        const mi = String(now.getMinutes()).padStart(2, "0");
      
        const now2 = new Date();
        now2.setHours(23, 59, 0, 0); // 23:59:00
      
        const yyyy2 = now2.getFullYear();
        const mm2 = String(now2.getMonth() + 1).padStart(2, "0");
        const dd2 = String(now2.getDate()).padStart(2, "0");
        const hh2 = String(now2.getHours()).padStart(2, "0");
        const mi2 = String(now2.getMinutes()).padStart(2, "0");
      
        setStartDate(`${yyyy}-${mm}-${dd}T${hh}:${mi}`);
        setEndDate(`${yyyy2}-${mm2}-${dd2}T${hh2}:${mi2}`);
      
         setStartDate2(formatDateTime(`${yyyy}-${mm}-${dd}T${hh}:${mi}`));
     setEndDate2(formatDateTime(`${yyyy2}-${mm2}-${dd2}T${hh2}:${mi2}`));
      
      
      },[]);



     return (
            <>
            
            <Loader visible={loading} />
            <DeleteButton onDelete={onDelete} open={open} onClose={onClose} />
            <EditButton onCancel={()=> setOpen2(false) } onOk={onOk} open={open2} handle_date_time={handleDateTime}/>

            <div className="min-h-screen p-10 bg-gray-100 flex justify-center">
        
              
              <div className="w-full max-w-5xl bg-white shadow-2xl rounded-2xl p-10 border">
        
                {/* PAGE TITLE */}
                <h1 className="text-4xl font-bold text-blue-700 mb-12 text-center">
                  Manage Schedule
                </h1>
    
                <div className="flex gap-4">
    
                   <section>
                               <label className="font-semibold mb-2 block text-gray-900 text-lg">
                                 Select App
                               </label>
                              { getCookie("logintype") == "pioneer" && list.length > 0  ?  <DropdownWithMultiSelect2 options={list} placeholder="Select App" onSelect={handleSelectApp}/> :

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


<div className="flex gap-4 mt-5">
  
  <section>
 
  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 ">
    <div>
      <label className="text-sm text-gray-600 mb-1 block">
        Start Date
      </label>
      <input
        type="datetime-local"
        value={startDate}
        onChange={(e) => {

            console.log(e.target.value);
          setStartDate(e.target.value);
          setStartDate2(formatDateTime(e.target.value));
          setEndDate("");
        }}
        className="w-[440px] border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-black"
      />
    </div>

    <div>
      <label className="text-sm text-gray-600 mb-1 block">
        End Date
      </label>
      <input
        type="datetime-local"
        value={endDate}
        min={startDate}
        onChange={(e) => { setEndDate(e.target.value);  setEndDate2(formatDateTime(e.target.value));   }}
        className="w-[440px] border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-black"
      />
    </div>
  </div>
</section>

</div>




<div className="bg-white rounded-xl shadow mt-10">
      {/* TABLE */}
      <div className="overflow-x-auto">
        <table className="min-w-full border-collapse">
          <thead className="bg-gray-100 border-b">
            <tr>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Logo</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Title</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Category</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Send Type</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Cron Expression</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Schedule Type</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Update</th>
            </tr>
          </thead>

          <tbody>
            {list_schedule && list_schedule.length === 0 && (
              <tr>
                <td colSpan={6} className="text-center py-6 text-gray-500">
                  No schedules found
                </td>
              </tr>
            )}

            {list_schedule && list_schedule.map((row, index) => (
              <tr key={index} className="border-b hover:bg-gray-50 transition">
                <td className="px-4 py-3">
                  <img
                    src={row.community_logo}
                    alt="logo"
                    className="h-10 w-10 rounded-full object-cover border"
                  />
                </td>

                <td className="px-4 py-3 text-sm text-gray-800">{row.title}</td>
                <td className="px-4 py-3 text-sm text-gray-800">{row.category}</td>
                <td className="px-4 py-3 text-sm text-gray-800">{row.send_type}</td>
                <td className="px-4 py-3 text-sm font-mono text-blue-600">
                  {row.cronexpr}
                </td>
                <td className="px-4 py-3">
                  <span className="px-2 py-1 text-xs rounded-full bg-blue-100 text-blue-700">
                    {row.schedule_type}
                  </span>
                </td>
                <td> {row.schedule_type == "cycle" ? <Edit  color="black" onClick={() => editclick(row.Id)}/> : "" } <DeleteIcon color="black"  onClick={() => deleteclick(row.Id ,row.schedule_type)}/></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* PAGINATION */}
      <div className="flex items-center justify-between px-4 py-3 border-t bg-gray-50">
        <span className="text-sm text-gray-600">
          Page {page} of {Math.ceil(total / limit) || 1}
        </span>

        <div className="flex gap-2">
          <button
            onClick={() => onPageChange(page - 1)}
            disabled={page === 1}
            className="px-4 py-2 text-sm rounded-lg border disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-100 text-black"
          >
            Previous
          </button>

          <button
            onClick={() => onPageChange(page + 1)}
            disabled={page >= Math.ceil(total / limit)}
            className="px-4 py-2 text-sm rounded-lg border disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-100 text-black"
          >
            Next
          </button>
        </div>
      </div>
    </div>

    </div>
    </div>
  



                

            

                </>

     );
    


}