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
import { delete_message, report_list } from "@/store/report";
import ValidationPopup from "@/components/ui_support/ValidationPopup";
import ValidationPopup2 from "@/components/ui_support/ValidationPopup2";




export default function ManageReportPage() {


  const dispatch = useDispatch();
  const { list, loading, error , listfull , listcategory , listmembers} = useSelector((state) => state.pushnotification);

  const {  loading_message , error_message  , list_message , total , delete_message_list} = useSelector((state) => state.report);

  const [Communties, setCommunities] = useState([]);
  const [appId, setappId] = useState("");
  const [dcode, setDcode] = useState("");

  const [community_name, setCommunityName] = useState("");

  const[startDate , setStartDate] = useState("");
  const[endDate , setEndDate] = useState("");

  const[startDate2 , setStartDate2] = useState("");
  const[endDate2 , setEndDate2] = useState("");

  const[page , onPageChange] = useState(1);
  const [open, setOpen] = useState(false);
  const [open2, setOpen2] = useState(false);
  const [open3, setOpen3] = useState(false);

  const [MessageId, setMessageId] = useState(false);

    const [Cron, setCron] = useState("");
   const [DateTime, setDateTime] = useState("");



  const [jobId, setjobId] = useState("");

  let limit = 10 , offset = 0;

 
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

  const [loadingRowId, setLoadingRowId] = useState(null);
  const [total_report , setTotal] =useState(null);



const downloadExcel = async (msgId , dcode) => {
  const payload = { msgId };

  setLoadingRowId(msgId); 



  const res = await fetch("/api/export", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });

  if (!res.ok) {
    alert("Export failed");
    return;
  }

  //const blob = await res.blob();


    const { excelBase64, totals } = await res.json();

    setTotal(totals);

    console.log("Totals from server:", totals); // You can display on UI

    // Convert Base64 to Blob
    const byteCharacters = atob(excelBase64);
    const byteNumbers = new Array(byteCharacters.length);
    for (let i = 0; i < byteCharacters.length; i++) {
      byteNumbers[i] = byteCharacters.charCodeAt(i);
    }
    const byteArray = new Uint8Array(byteNumbers);
    const blob = new Blob([byteArray], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    });

  const url = window.URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = "message-report_"+dcode+"_"+msgId+".xlsx";
  a.click();
  window.URL.revokeObjectURL(url);

  setLoadingRowId(null); 
};




 function getCookie(name) {
  if (typeof document === "undefined") return null;

  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length === 2) {
    return decodeURIComponent(parts.pop().split(";").shift());
  }

  return null;
}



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

// Example

// → "14/12/2025"


 useEffect(() => {

    dispatch(resetState());
    dispatch(fetchComunities());
  }, [dispatch]);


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

          console.log(Communties.map(item => item.label).join(","));
     
           setDcode(Communties.map(item => item.value[2]).join(","));
           setCommunityName(Communties.map(item => item.label).join(","));
        
     
         }else{

          console.log(community.map(item => item.label).join(","));
     
           setDcode(community.map(item => item.value[2]).join(","));
           setCommunityName(community.map(item => item.label).join(","))
        
         }
     
       }else{
     
         setDcode("");
     
       }

  }


     useEffect(()=>{

        console.log(dcode+"--"+startDate2+"---"+endDate2+"---"+page+"---"+limit);

        setTotal(null);
        dispatch(report_list({dcode:dcode , start_date:startDate2 ,end_date:endDate2 , limit:limit ,offset: page == 1 ? 0 : (limit*(page-1)) }));
      }
     ,[startDate , endDate ,dcode ,page ]);



     const editclick = (jobId) => {

        setOpen2(true);
        setjobId(jobId);

     }

     const deleteclick = (jobId) => {

        setOpen(true);
        setjobId(jobId);

     }

     const onClose = () => {
        setOpen(false);
     }

     const onDelete = () => {
        dispatch(delete_schedule({jobId: jobId}));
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


   const delete_messageitem = (messageId) => {

    setOpen3(true);
    setMessageId(messageId);

    

   }

   const handleConfirm2 = () => {


    setOpen3(false);
    dispatch(delete_message({messageId:MessageId}));

    setTimeout(() => {

       setTotal(null);
          dispatch(report_list({dcode:dcode , start_date:startDate2 ,end_date:endDate2 , limit:limit ,offset: page == 1 ? 0 : (limit*(page-1)) }));

    }, 1000);
   
   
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
                  Message Report
                </h1>
    
                <div className="flex gap-4">
    
                   <section>
                               <label className="font-semibold mb-2 block text-gray-900 text-lg">
                                 Select App
                               </label>
                              { getCookie("logintype") == "pioneer"  && list.length > 0  ?   <DropdownWithMultiSelect2 options={list} placeholder="Select App" onSelect={handleSelectApp}/> :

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


 
    <div>
      {/* Totals UI */}
      {total_report  != null ? (
        <div className="mb-6 rounded-xl border bg-white shadow-sm mt-10">
  <div className="border-b px-6 py-4">
    <h3 className="text-lg font-semibold text-gray-800">
      Message Delivery Summary
    </h3>
    <p className="text-sm text-gray-500">
      Aggregated status for selected messages
    </p>
  </div>

  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 px-6 py-6">
    
    {/* Success */}
    <div className="flex items-center gap-4 rounded-lg bg-green-50 p-4">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-100 text-green-600">
        ✓
      </div>
      <div>
        <p className="text-sm text-gray-500">Success</p>
        <p className="text-2xl font-bold text-gray-800">
          {total_report.success}
        </p>
      </div>
    </div>

    {/* Failure */}
    <div className="flex items-center gap-4 rounded-lg bg-red-50 p-4">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-100 text-red-600">
        ✕
      </div>
      <div>
        <p className="text-sm text-gray-500">Failure</p>
        <p className="text-2xl font-bold text-gray-800">
          {total_report.failure}
        </p>
      </div>
    </div>

    {/* Received */}
    <div className="flex items-center gap-4 rounded-lg bg-blue-50 p-4">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 text-blue-600">
        ↓
      </div>
      <div>
        <p className="text-sm text-gray-500">Received</p>
        <p className="text-2xl font-bold text-gray-800">
          {total_report.recieved}
        </p>
      </div>
    </div>

    {/* Opened */}
    <div className="flex items-center gap-4 rounded-lg bg-purple-50 p-4">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-purple-100 text-purple-600">
        👁
      </div>
      <div>
        <p className="text-sm text-gray-500">Opened</p>
        <p className="text-2xl font-bold text-gray-800">
          {total_report.opened}
        </p>
      </div>
    </div>

  </div>
</div>

      ) : ""}

      </div>

<div className="bg-white rounded-xl shadow mt-10">
      {/* TABLE */}
      <div className="overflow-x-auto">
        <table className="min-w-full border-collapse">
          <thead className="bg-gray-100 border-b">
            <tr>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Seq.</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Community Code</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Logo</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Title</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Category</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Description</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Files</th>
               <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Sent Date</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Download</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Delete</th>
            </tr>
          </thead>

          <tbody>
            {list_message && list_message.length === 0 && (
              <tr>
                <td colSpan={6} className="text-center py-6 text-gray-500">
                  No schedules found
                </td>
              </tr>
            )}

            {list_message && list_message.map((row, index) => (
              <tr key={index} className="border-b hover:bg-gray-50 transition">
                <td className="p-2 text-black">{(page - 1) * limit + (index + 1)}</td>
                 <td className="relative overflow-visible p-2 text-center">
  
  <div className="group relative inline-block cursor-help hover:z-50 text-center">
    
    <span className="border-b border-dotted text-black text-center">{row.dcode}</span>

    <div className="invisible group-hover:visible opacity-0 group-hover:opacity-100 
                absolute bottom-full left-1/2 -translate-x-1/2 mb-3 
                whitespace-nowrap bg-gray-900 text-white text-xs px-3 py-1.5 rounded-md 
                shadow-xl transition-all duration-200 z-50 pointer-events-none">
      
      {community_name}
      
      <div className="absolute top-full left-1/2 -translate-x-1/2 
                  border-[6px] border-transparent border-t-gray-900"></div>
    </div>

  </div>
</td>
                <td className="px-4 py-3">
                  <img
                    src={row.community_logo == "" ? null  : row.community_logo }
                    alt="logo"
                    className="h-10 w-10 rounded-full object-cover border"
                  />
                </td>

                <td className="px-4 py-3 text-sm text-gray-800">{row.title}</td>
                <td className="px-4 py-3 text-sm text-gray-800">{row.category}</td>
                <td className="px-4 py-3 text-sm text-gray-800">{row.description}</td>
                <td className="px-4 py-3 text-sm font-mono text-blue-600 flex gap-2">
  {row.files?.slice(0, -1)
    .split(",")
    .map((element, index) => (
      <img
        key={index}
        src={`https://cmmsg.pioerp.com/uploads/${element}`}
        alt={element}
        className="h-10 w-10 rounded-full object-cover border"
      />
    ))}
</td>
<td className="px-4 py-3 text-md text-black">{row.start_date+"\n"+row.start_time}</td>
                <td className="px-4 py-3">
                
                    <button
  onClick={() => downloadExcel(row.Id ,row.dcode)}
  disabled={loadingRowId === row.Id} // only disable this button
  className={`px-4 py-2 rounded text-white flex items-center gap-2
    ${loadingRowId === row.Id ? "bg-gray-400" : "bg-blue-600 hover:bg-blue-700"}
  `}
>
  {loadingRowId === row.Id && (
    <span className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
  )}
  {loadingRowId === row.Id ? "Exporting..." : "Export"}
</button>
                 
                </td>

                <td className="px-4 py-0 text-sm text-white">
                  
                  <button className="h-[50px] px-4 py-2 text-white rounded bg-blue-600 hover:bg-blue-700"  onClick={()=> delete_messageitem(row.Id)}>Delete</button>
                  
                </td>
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


    <ValidationPopup2
            open={open3}
            title="Validation Alert!"
            message= {"Are You sure you want to delete?"}
            onCancel={() => setOpen3(false)}
            onConfirm={handleConfirm2}
          />

    </div>
    </div>
  



                

            

                </>

     );
    


}