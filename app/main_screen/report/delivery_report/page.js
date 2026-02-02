"use client";

import DropdownWithMultiSelect2 from "@/components/ui_support/DropdownwithMultiSelect2";
import Loader from "@/components/ui_support/Loader";
import { fetchComunities, resetState } from "@/store/pushnotification";
import { delivery_report } from "@/store/report";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line } from "recharts";



export default function DeliveryReportPage() {


const dispatch = useDispatch();
  const { list, loading, error , listfull , listcategory , listmembers} = useSelector((state) => state.pushnotification);

  const {  loading_message , error_message  , delivery_report_data} = useSelector((state) => state.report);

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
  

          dispatch(delivery_report({Dcode:dcode , start_date:startDate2 ,end_date:endDate2 }));
        } ,
   [startDate , endDate ,dcode  ]);



     return (
                <>
                
                <Loader visible={loading} />
              
    
                <div className="min-h-screen p-10 bg-gray-100 flex justify-center">
            
                  
                  <div className="w-full max-w-5xl bg-white shadow-2xl rounded-2xl p-10 border">
            
                    {/* PAGE TITLE */}
                    <h1 className="text-4xl font-bold text-blue-700 mb-12 text-center">
                      Message Delivery Report Analysis
                    </h1>
        
                    <div className="flex gap-4">
        
                       <section>
                                   <label className="font-semibold mb-2 block text-gray-900 text-lg">
                                     Select App
                                   </label>
                                  { getCookie("logintype") == "pioneer"  && list.length > 0  ?  <DropdownWithMultiSelect2 options={list} placeholder="Select App" onSelect={handleSelectApp}/> :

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




    <div className="p-6 space-y-6 bg-white rounded-xl border border-gray-200 shadow-sm p-6 mt-10">
<h1 className="text-2xl font-semibold text-black">Delivery & Performance Analysis</h1>


{/* KPI Cards */}
<div className="grid grid-cols-1 md:grid-cols-4 gap-4">
  <div className="bg-white rounded-xl border shadow-sm p-4 text-black">
    <p>Total Sent</p>
    <h2 className="text-2xl font-bold text-black">
      {delivery_report_data &&  (delivery_report_data?.kpis?.totalSent || 0 )}
    </h2>
  </div>

  <div className="bg-white rounded-xl border shadow-sm p-4 text-black">
    <p className="text-black">Delivery Rate</p>
    <h2 className="text-2xl font-bold text-black">
      {delivery_report_data && delivery_report_data?.kpis?.deliveryRate}%
    </h2>
  </div>

  <div className="bg-white rounded-xl border shadow-sm p-4 text-black">
    <p className="text-black">Open Rate</p>
    <h2 className="text-2xl font-bold text-black">
      {delivery_report_data && delivery_report_data?.kpis?.openRate}%
    </h2>
  </div>

  <div className="bg-white rounded-xl border shadow-sm p-4 text-black">
    <p className="text-black">Received vs Opened Gap</p>
    <h2 className="text-2xl font-bold text-black">
      {delivery_report_data && delivery_report_data?.kpis?.gap}%
    </h2>
  </div>
</div>

{/* Funnel */}
<div className="bg-white rounded-xl border shadow-sm p-4 mt-6">
  <h2 className="font-semibold mb-4 text-black">Message Funnel</h2>
  <div className="grid grid-cols-5 gap-4 text-center text-black">
    {delivery_report_data && delivery_report_data?.funnel?.map((f) => (
      <div
        key={f.name}
        className="bg-gray-100 rounded-lg p-3"
      >
        <p className="text-sm">{f.name}</p>
        <p className="text-xl font-bold">{f.value}</p>
      </div>
    ))}
  </div>
</div>

{/* Charts */}
<div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
  <div className="bg-white rounded-xl border shadow-sm p-4">
    <h2 className="font-semibold mb-4 text-black">
      Time Based Open Rate
    </h2>
    <ResponsiveContainer width="100%" height={250}>
      <BarChart data={delivery_report_data && (delivery_report_data?.timePerformance || [])}>
        <XAxis dataKey="time" />
        <YAxis />
        <Tooltip />
        <Bar dataKey="openRate" />
      </BarChart>
    </ResponsiveContainer>
  </div>

  <div className="bg-white rounded-xl border shadow-sm p-4">
    <h2 className="font-semibold mb-4 text-black">
      Delivery vs Open Trend
    </h2>
    <ResponsiveContainer width="100%" height={250}>
      <LineChart data={delivery_report_data && delivery_report_data.dailyTrend}>
        <XAxis dataKey="date" />
        <YAxis />
        <Tooltip />
        <Line dataKey="delivery" />
        <Line dataKey="opened" />
      </LineChart>
    </ResponsiveContainer>
  </div>
</div>


</div>

    
    </div>
    </div>
    </>
     );



}