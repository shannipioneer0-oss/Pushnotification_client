"use client";

import DropdownWithMultiSelect2 from "@/components/ui_support/DropdownwithMultiSelect2";
import Loader from "@/components/ui_support/Loader";
import ErrorPopup from "@/components/uis/error_popup";
import { error_description, resetStateDashboard } from "@/store/dashboard";
import { fetchComunities, resetState } from "@/store/pushnotification";
import { failure_reason_list, failure_report, resetStateFailure } from "@/store/report";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";




export default function FailureReportPage() {


  const dispatch = useDispatch();
  const { list, loading, error , listfull , listcategory , listmembers} = useSelector((state) => state.pushnotification);

  const {  loading_message , error_message  , failure_report_data , failure_reason_listings} = useSelector((state) => state.report);

    const { loading_dashboard , error_description_list,
      dashboard_opened_list ,non_members_list } = useSelector((state) => state.dashboard);

  const [Communties, setCommunities] = useState([]);
  const [appId, setappId] = useState("");
  const [dcode, setDcode] = useState("");

        const[FailureReasonTitle , setFailureReasonTitle] = useState("");
  

  const [failureTitle, setFailureTitle] = useState("");

  const[startDate , setStartDate] = useState("");
  const[endDate , setEndDate] = useState("");

  const[startDate2 , setStartDate2] = useState("");
  const[endDate2 , setEndDate2] = useState("");

    const [search, setSearch] = useState("");


      const [paginatedData, setPaginatedData] = useState([]);
  
       const [total_pages, setTotalPages] = useState(1);
  
       const ITEMS_PER_PAGE = 10;
      
  
      
    const [currentPage, setCurrentPage] = useState(1);

  const[page , onPageChange] = useState(1);
  const [open, setOpen] = useState(false);
  const [open2, setOpen2] = useState(false);

  const [groupedReasons, setgroupedReasons] = useState([]);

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
    

    dispatch(resetStateFailure());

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
  

      useEffect(()=>{

        if(failure_reason_listings.length > 0){


const totalPages = Math.ceil(failure_reason_listings.length / ITEMS_PER_PAGE);

  const paginatedData = failure_reason_listings.filter(item => (item.Mobile.includes(search) || item.MemName.toLowerCase().includes(search.toLowerCase()) ))
  .slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  )


  if(search == ""){
     setTotalPages( totalPages);
  }else{
    setTotalPages(Math.ceil(paginatedData.length / ITEMS_PER_PAGE));
  }

      setPaginatedData(paginatedData);

     

}


      },[failure_reason_listings , currentPage , search]);
  

  useEffect(()=>{
    
            dispatch(failure_report({dcode:dcode , start_date:startDate2 ,end_date:endDate2 }));

        } ,
     [startDate2 , endDate2 , dcode ]);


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

  const getReasonsList = (dcode ,date ,failure_reason ,count) => {

   console.log(dcode+"---"+date+"----"+failure_reason);

   if(count <= 100){
    setCurrentPage(1);
   setFailureTitle(failure_reason+" ("+count+")");
   dispatch(failure_reason_list({dcode:dcode ,match_date:date , reason:failure_reason}));
   }else{

    downloadExcel(dcode ,date , failure_reason);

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




  const downloadExcel = async ( dcode ,match_date ,reason) => {
  const payload = {  dcode ,match_date ,reason};

  



  const res = await fetch("/api/failure", {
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
  a.download =  "message-report_failure_reasonwise"+"_"+dcode+".xlsx";
  a.click();
  window.URL.revokeObjectURL(url);

  
};




  function Stat({ label, value, color = "text-gray-800" }) {
  return (
    <div className="bg-gray-50 rounded-lg p-4">
      <p className="text-sm text-gray-500">{label}</p>
      <p className={`text-xl font-semibold ${color}`}>
        {value}
      </p>
    </div>
  );
}



 function FailureSummary({ data }) {
  return (
    <div className="p-6 bg-gray-100">
      <h2 className="text-2xl mb-2 font-semibold text-black">
        📊 Failure Summary
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {data.map((item, index) => (
          <div
            key={index}
            className="bg-white rounded-xl shadow-md p-6 space-y-4"
          >
            {/* Header */}
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-semibold text-black">
                📅 {item.sent_date}
              </h3>
              <span className="text-lg font-semibold text-black">
               <div className="group relative inline-block cursor-help hover:z-50 text-center">
    
    <span className="border-b border-dotted text-black text-center">{ "Community Code:" +item.Dcode}</span>

    <div className="invisible group-hover:visible opacity-0 group-hover:opacity-100 
                absolute bottom-full left-1/2 -translate-x-1/2 mb-3 
                whitespace-nowrap bg-gray-900 text-white text-xs px-3 py-1.5 rounded-md 
                shadow-xl transition-all duration-200 z-50 pointer-events-none">
      
      {listfull.find(item2 => item2.DCode == item.Dcode)["SmjName"]}
      
      <div className="absolute top-full left-1/2 -translate-x-1/2 
                  border-[6px] border-transparent border-t-gray-900"></div>
    </div>

</div>
              </span>
            </div>


            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 text-center">
              <Stat
                label="Total Messages"
                value={item.total_messages}
              />
              <Stat
                label="Failures"
                value={item.total_failures}
                color="text-red-600"
              />
              <Stat
                label="Failure %"
                value={`${item.failure_percentage}%`}
                color="text-red-600"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}


const setPage = (item) => {
   console.log(item);
   setCurrentPage(item)
  }


function FailureReasonReport({ data }) {
  // Group by sent_date
  const groupedData = data.reduce((acc, item) => {
    acc[item.sent_date] = acc[item.sent_date] || [];
    acc[item.sent_date].push(item);
    return acc;
  }, {});

  return (
    <div className="p-6 bg-gray-100 space-y-2">
      <div className="text-2xl font-semibold text-black">
        ❌ Failure Reason Report
      </div>

      {Object.entries(groupedData).map(([date, records]) => (
        <div
          key={date}
          className="bg-white rounded-xl shadow-md p-6"
        >
          {/* Header */}
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold text-black">
              📅 {date}
            </h3>
            <span className="text-lg font-semibold text-black">
             


              <div className="group relative inline-block cursor-help hover:z-50 text-center">
    
    <span className="border-b border-dotted text-black text-center">{ "Community Code:" +records[0].Dcode}</span>

    <div className="invisible group-hover:visible opacity-0 group-hover:opacity-100 
                absolute bottom-full left-1/2 -translate-x-1/2 mb-3 
                whitespace-nowrap bg-gray-900 text-white text-xs px-3 py-1.5 rounded-md 
                shadow-xl transition-all duration-200 z-50 pointer-events-none">
      
      {listfull.find(item => item.DCode == records[0].Dcode)["SmjName"]}
      
      <div className="absolute top-full left-1/2 -translate-x-1/2 
                  border-[6px] border-transparent border-t-gray-900"></div>
    </div>

  </div>

            </span>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-gray-100 text-gray-600">
                  <th className="text-left p-3 text-black">Failure Reason</th>
                  <th className="text-center p-3 text-black">Failures</th>
                  <th className="text-center p-3 text-black">Total</th>
                  <th className="text-center p-3 text-black">%</th>
                </tr>
              </thead>

              <tbody>
                {records.map((item, index) => (
                  <tr
                    key={index}
                    className="border-t hover:bg-gray-50"
                    onClick={()=> getReasonsList(records[0].Dcode , date , item.failure_reason , item.failure_count)}
                  >
                    <td className="p-3 max-w-xl text-black" onClick={() => error_description_click(item.failure_reason)}>
                      {item.failure_reason}
                    </td>

                    <td className="p-3 text-center font-semibold text-red-600">
                      {item.failure_count}
                    </td>

                    <td className="p-3 text-center text-black">
                      {item.total_messages}
                    </td>

                    <td className="p-3 text-center">
                      <FailureBadge value={item.failure_percentage} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ))}
    </div>
  );
}


function FailureBadge({ value }) {
  const percent = parseFloat(value);

  let color = "bg-green-100 text-green-700";
  if (percent > 50) color = "bg-red-100 text-red-700";
  else if (percent > 20) color = "bg-orange-100 text-orange-700";

  return (
    <span
      className={`px-3 py-1 rounded-full text-xs font-semibold ${color}`}>
      {value}%
    </span>
  );
}



function FailureTable({ rows }) {
  if (!rows.length) {
    return (
      <p className="text-sm text-gray-400">
        No failure reasons available
      </p>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full border border-gray-200 rounded-lg">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-3 text-left text-sm">Failure Reason</th>
            <th className="p-3 text-right text-sm">Count</th>
            <th className="p-3 text-right text-sm">%</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, idx) => (
            <tr
              key={idx}
              className="border-t hover:bg-gray-50"
            >
              <td className="p-3 text-sm">
                {row.failure_reason}
              </td>
              <td className="p-3 text-right">
                {row.failure_count}
              </td>
              <td className="p-3 text-right text-red-600">
                {row.failure_percentage}%
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}


const oncancelClick4 = () => {
    
    dispatch(resetStateDashboard());
  }

  const error_description_click = (failure_reason) => {

    setFailureReasonTitle(failure_reason);
    dispatch(error_description({error_desc: failure_reason}));

  }


 return (
                <>
                
                <Loader visible={loading} />
              {error_description_list.length > 0 && <ErrorPopup reasonTitle={FailureReasonTitle} error_meaning={error_description_list[0].error_msg_description} error_trouble_shoot={error_description_list[0].trouble_shoot}  open={false} onCloseError={oncancelClick4}/>}
                
              
    
                <div className="min-h-screen p-10 bg-gray-100 flex justify-center">
            
                  
                  <div className="w-full max-w-5xl bg-white shadow-2xl rounded-2xl p-10 border">
            
                    {/* PAGE TITLE */}
                    <h1 className="text-4xl font-bold text-blue-700 mb-12 text-center">
                      Failure Report Analysis
                    </h1>
        
                    <div className="flex gap-4">
        
                       <section>
                                   <label className="font-semibold mb-2 block text-gray-900 text-lg">
                                     Select App
                                   </label>
                                 { getCookie("logintype") == "pioneer"  && list.length > 0  ?     <DropdownWithMultiSelect2 options={list} placeholder="Select App" onSelect={handleSelectApp}/> : 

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


                    <div className="space-y-8 bg-gray-100 mt-10">
      

      { failure_report_data.length  > 0 ? <section className="mb-0">
      <FailureSummary data={failure_report_data[0] && failure_report_data[0]}/>
      </section> : ""
     }

       { failure_report_data.length > 0 ? <section className="mb-0">
      <FailureReasonReport data={failure_report_data[1] && failure_report_data[1]} />
      </section> : ""

     }

    
    </div>
    

      <div className="bg-white border rounded-lg mt-5 overflow-x-auto">


      <div className="flex justify-center items-center mt-5 mb-5">
  <h1 className="text-2xl font-semibold text-gray-800">
    {failureTitle}
  </h1>
</div>

<input
            type="text"
            placeholder="Search By MobileNumber , Name"
            className="border rounded-lg px-4 py-2 mx-10 mb-5 w-160 focus:outline-none focus:ring-2 focus:ring-blue-500 text-black"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
          />

  {paginatedData.length === 0 ? (
    <p className="p-4 text-center text-gray-500">No data found</p>
  ) : (
    <table className="min-w-full border-collapse">
      <thead className="bg-gray-100">
        <tr>
          <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 border-b">
            Name
          </th>
          <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 border-b">
            Mobile
          </th>
          <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 border-b">
             {  "Sent Date & Time"}
          </th>
        </tr>
      </thead>

      <tbody>
        {paginatedData.map((item) => (
          <tr
            key={item.Id}
            className="hover:bg-gray-50 transition"
          >
            <td className="px-4 py-3 text-sm text-gray-800 border-b">
              {item.MemName}
            </td>

            <td className="px-4 py-3 text-sm text-gray-800 border-b">
              {item.Mobile}
            </td>

            <td className="px-4 py-3 text-sm text-gray-800 border-b">
             
               <div>{item.sent_date+"\n"+item.sent_time}</div>
              
             

            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )}
</div>


      {/* PAGINATION */}
      <Pagination
        currentPage={currentPage}
        totalPages={total_pages}
        onPageChange={setPage}
      />

    </div>


  


    </div>
    </>

 );






 function Pagination( {currentPage, totalPages, onPageChange }) {
  if (totalPages <= 1) return null;

  console.log(onPageChange);

  return (
    <div className="flex justify-center gap-2 mt-4">
      <button
        disabled={currentPage === 1}
        onClick={() => onPageChange(currentPage - 1)}
        className="px-3 py-1 border rounded disabled:opacity-40 text-black"
      >
        Prev
      </button>

      {[...Array(total_pages)].map((_, i) => {
        const page = i + 1;
        return (
          <button
            key={page}
            onClick={() => onPageChange(page)}
            className={`px-3 py-1 border rounded ${
              currentPage === page ? "bg-blue-600 text-white text-black" : "text-black"
            }`}
          >
            {page}
          </button>
        );
      })}

      <button
        disabled={currentPage === total_pages}
        onClick={() => onPageChange(currentPage + 1)}
        className="px-3 py-1 border rounded disabled:opacity-40 text-black"
      >
        Next
      </button>
    </div>
  );
}



}