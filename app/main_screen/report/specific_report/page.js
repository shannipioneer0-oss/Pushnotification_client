"use client";

import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import Loader from "@/components/ui_support/Loader";
import { report_by_mobilenumber } from "@/store/report";
import { fetchComunities } from "@/store/pushnotification";
import { error_description, resetStateDashboard } from "@/store/dashboard";
import ErrorPopup from "@/components/uis/error_popup";



export default function ManageReportPage() {


  const dispatch = useDispatch();
  const { list, loading , error , listfull , listcategory , listmembers} = useSelector((state) => state.pushnotification);

  const {  loading_message , error_message  , list_message_report , total_report ,summary_report , 
    failure_report , engage_report , message_wise_performance} = useSelector((state) => state.report);

    const { loading_dashboard, error_dashboard , dashboard_count_list , dashboard_list ,
          dashboard_success_list , dashboard_message_list , dashboard_recieved_list,
        dashboard_failure_list, error_description_list,
        dashboard_opened_list ,non_members_list } = useSelector((state) => state.dashboard);

  const [Communties, setCommunities] = useState([]);
    const [appId, setappId] = useState("");
    const [dcode, setDcode] = useState("");

          const[FailureReasonTitle , setFailureReasonTitle] = useState("");


      const[startDate , setStartDate] = useState("");
  const[endDate , setEndDate] = useState("");

   const[MobileNumber , setMobileNumber] = useState("");

  const[startDate2 , setStartDate2] = useState("");
  const[endDate2 , setEndDate2] = useState("");
  const[page , onPageChange] = useState(1);

  let limit = 10 , offset = 0;

  const [mounted, setMounted] = useState(false);

useEffect(() => {
  dispatch(fetchComunities());
  setMounted(true);
}, []);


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

  

    const generate_report = () => {

        onPageChange(1);
        dispatch(report_by_mobilenumber({mobile_number:MobileNumber ,start_date:startDate2 ,end_date:endDate2 ,limit:limit , offset:page == 1 ? 0 : (limit*(page-1))}));

    }

    useEffect(()=>{

         dispatch(report_by_mobilenumber({mobile_number:MobileNumber ,start_date:startDate2 ,end_date:endDate2 ,limit:limit , offset:page == 1 ? 0 : (limit*(page-1))}));

    },[page]);

     const oncancelClick4 = () => {
        dispatch(resetStateDashboard());
      }
    
      const error_description_click = (failure_reason) => {
    
        setFailureReasonTitle(failure_reason);
        dispatch(error_description({error_desc: failure_reason}));
    
      }


   return (
            <>
            
            {mounted && <Loader visible={loading_message} />}
            {error_description_list.length > 0 && <ErrorPopup reasonTitle={FailureReasonTitle} error_meaning={error_description_list[0].error_msg_description} error_trouble_shoot={error_description_list[0].trouble_shoot}  open={false} onCloseError={oncancelClick4}/>}
            
            
            <div className="min-h-screen p-10 bg-gray-100 flex justify-center">
        
              
              <div className="w-full max-w-5xl bg-white shadow-2xl rounded-2xl p-10 border">
        
                {/* PAGE TITLE */}
                <h1 className="text-4xl font-bold text-blue-700 mb-12 text-center">
                 Report By Mobile Number
                </h1>
    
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


  <div className="bg-white p-5 mr-12 rounded-lg shadow mb-6 mt-5">
  <label className="block text-sm font-medium text-gray-700 mb-2">
    Search by Mobile Number
  </label>

  <div className="flex gap-3">
    <input
      type="text"
      placeholder="e.g. 9876543210"
      value={MobileNumber}
       onChange={(e) =>  setMobileNumber(e.target.value)}
      className="flex-1 px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none text-black"
    />

    <button
      className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
      onClick={generate_report}
    >
      Generate Report
    </button>
  </div>

  <p className="text-xs text-gray-500 mt-2">
    Enter a registered mobile number to view message delivery report
  </p>
</div>




<div className="bg-white rounded-lg shadow mb-6">
  <div className="px-6 py-4 border-b">
    <h2 className="text-lg font-semibold text-gray-800 md:text-xl">
      Message Delivery Report
    </h2>
    <p className="text-sm text-gray-500">
      Detailed message-level delivery & engagement status
    </p>
  </div>

  <div className="overflow-x-auto">
    <table className="min-w-full text-sm">
      <thead className="bg-gray-50 text-gray-600 uppercase text-xs">
        <tr>
          <th className="px-4 py-3">Message</th>
          <th className="px-4 py-3">Sender</th>
          <th className="px-4 py-3">Mobile</th>
          <th className="px-4 py-3">Community Code</th>
          <th className="px-4 py-3 text-center">Status</th>
          <th className="px-4 py-3">Failure Reason</th>
          <th className="px-4 py-3">Sent At</th>
        </tr>
      </thead>

      <tbody className="divide-y">
        {list_message_report && list_message_report.map((row, idx) => (
          <tr key={idx} className="hover:bg-gray-50">
            <td className="px-4 py-3">
              <div className="font-medium text-black">{row.title}</div>
              <div className="text-xs text-gray-500 truncate max-w-xs text-black">
                {row.description}
              </div>
            </td>

            <td className="px-4 py-3">
              <div className="text-black">{row.sender_name}</div>
              <div className="text-xs text-black">{row.sender_type}</div>
            </td>

            <td className="px-4 py-3 font-mono text-black">{row.Mobile}</td>
            <td className="relative overflow-visible p-2 text-center">
  
  <div className="group relative inline-block cursor-help hover:z-50 text-center">
    
    <span className="border-b border-dotted text-black text-center">{row.Dcode}</span>

    <div className="invisible group-hover:visible opacity-0 group-hover:opacity-100 
                absolute bottom-full left-1/2 -translate-x-1/2 mb-3 
                whitespace-nowrap bg-gray-900 text-white text-xs px-3 py-1.5 rounded-md 
                shadow-xl transition-all duration-200 z-50 pointer-events-none">
      
      {listfull.find(item => item.DCode == row.Dcode)["SmjName"]}
      
      <div className="absolute top-full left-1/2 -translate-x-1/2 
                  border-[6px] border-transparent border-t-gray-900"></div>
    </div>

  </div>
</td>

            <td className="px-4 py-3 text-center">
              {row.success == 1 && (
                <span className="px-2 py-1 text-xs rounded bg-green-100 text-green-700">
                  Success
                </span>
              )}
              {row.failure == 1 && (
                <span className="px-2 py-1 text-xs rounded bg-red-100 text-red-700">
                  Failed
                </span>
              )}
            </td>

            <td className="px-4 py-3 text-red-600 text-xs" onClick={() => error_description_click(row.failure_reason)}>
              {row.failure_reason || "-"}
            </td>

            <td className="px-4 py-3 text-xs text-black">
              {row.sent_date} <br />
              <span className="text-gray-500">{row.sent_time}</span>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>

  <div className="flex items-center justify-between px-4 py-3 border-t bg-gray-50">
        <span className="text-sm text-gray-600">
          Page {page} of {Math.ceil(total_report / limit) || 1}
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
            disabled={page >= Math.ceil(total_report / limit)}
            className="px-4 py-2 text-sm rounded-lg border disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-100 text-black"
          >
            Next
          </button>
        </div>
      </div>

  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6 mt-5 p-5">
  { summary_report && [
    { label: "Total Messages", value: summary_report.total_messages },
    { label: "Success", value: summary_report.total_success, color: "green" },
    { label: "Failures", value: summary_report.total_failure, color: "red" },
    { label: "Total Recieved", value: `${summary_report.total_recieved}`, color: "orange" },
     { label: "Total Opened", value: `${summary_report.total_opened}`, color: "orange" },
      { label: "Open Rate", value: `${summary_report.open_rate}%`, color: "orange" },
       { label: "Failure Rate", value: `${summary_report.failure_rate}%`, color: "orange" },
  ].map((item, i) => (
    <div key={i} className="bg-white p-4 rounded shadow">
      <p className="text-sm text-black">{item.label}</p>
      <p className={`text-2xl font-bold text-black`}>
        {item.value}
      </p>
    </div>
  ))}
</div>



<div className="bg-white rounded-lg shadow p-5 m-5">
  <div className="px-1 border-b">
    <h2 className="font-semibold text-black lg:text-xl mb-3">Failure Reasons</h2>
  </div>

  <table className="min-w-full text-sm">
    <thead className="bg-gray-50">
      <tr className="px-4 py-3 border border-gray-300">
        <th className="px-4 py-2 text-left text-black">Reason</th>
        <th className="px-4 py-2 text-left text-black">Community Code</th>
        <th className="px-4 py-2 text-right text-black">Count</th>
      </tr>
    </thead>
    <tbody>
      {failure_report &&failure_report.map((r, i) => ( 
        <tr key={i}  className="px-4 py-3 border border-gray-300">
          <td className="px-4 py-2 text-black">{r.failure_reason}</td>
          <td className="relative overflow-visible p-2 text-center">
  
  <div className="group relative inline-block cursor-help hover:z-50 text-center">
    
    <span className="border-b border-dotted text-black text-center">{r.Dcode}</span>

    <div className="invisible group-hover:visible opacity-0 group-hover:opacity-100 
                absolute bottom-full left-1/2 -translate-x-1/2 mb-3 
                whitespace-nowrap bg-gray-900 text-white text-xs px-3 py-1.5 rounded-md 
                shadow-xl transition-all duration-200 z-50 pointer-events-none">
      
      {listfull.find(item => item.DCode == r.Dcode)["SmjName"]}
      
      <div className="absolute top-full left-1/2 -translate-x-1/2 
                  border-[6px] border-transparent border-t-gray-900"></div>
    </div>

  </div>
</td>
          <td className="px-4 py-2 text-right font-semibold text-black">
            {r.failure_count}
          </td>
        </tr>
      ))}
    </tbody>
  </table>
</div>

<div className="bg-white rounded-lg shadow p-5 m-5">
  <div className="px-0 border-b">
    <h2 className="font-semibold text-black md:text-xl mb-3">Day-wise Engagement</h2>
  </div>

  <table className="min-w-full text-sm text-black">
    <thead className="bg-gray-50">
      <tr className="px-4 py-3 border border-gray-300">
        <th className="px-4 py-2 text-black">Date</th>
        <th className="px-4 py-2 text-center text-black">Messages</th>
        <th className="px-4 py-2 text-center text-black">Opened</th>
        <th className="px-4 py-2 text-center text-black">Open Rate</th>
      </tr>
    </thead>
    <tbody>
      {engage_report  && engage_report.map((d, i) => (
        <tr key={i} className="border-t px-4 py-3 border border-gray-300">
          <td className="px-4 py-2 text-black">{d.sent_date}</td>
          <td className="px-4 py-2 text-center text-black">{d.total_messages}</td>
          <td className="px-4 py-2 text-center text-black">{d.opened_count}</td>
          <td className="px-4 py-2 text-center text-black">{d.open_rate}%</td>
        </tr>
      ))}
    </tbody>
  </table>
</div>



<div className="bg-white rounded-lg shadow p-5 m-5">
  <div className="px-0 border-b">
    <h2 className="font-semibold text-black md:text-xl mb-3">Message Performance</h2>
  </div>

  <div className="overflow-x-auto">
    <table className="min-w-full text-sm">
      <thead className="bg-gray-50">
        <tr className="px-4 py-3 border border-gray-300">
          <th className="px-4 py-2 text-center text-black">Title</th>
          <th className="px-4 py-2 text-center text-black">Community Code</th>
          <th className="px-4 py-2 text-center text-black">Sent</th>
          <th className="px-4 py-2 text-center text-black">Opened</th>
        </tr>
      </thead>
      <tbody>
        {message_wise_performance && message_wise_performance.map((m, i) => (
          <tr key={i} className="border-t px-4 py-3 border border-gray-300">
            <td className="px-4 py-2 md text-center text-black">{m.title}</td>
            <td className="relative overflow-visible p-2 text-center">
  
  <div className="group relative inline-block cursor-help hover:z-50 text-center">
    
    <span className="border-b border-dotted text-black text-center">{m.dcode}</span>

    <div className="invisible group-hover:visible opacity-0 group-hover:opacity-100 
                absolute bottom-full left-1/2 -translate-x-1/2 mb-3 
                whitespace-nowrap bg-gray-900 text-white text-xs px-3 py-1.5 rounded-md 
                shadow-xl transition-all duration-200 z-50 pointer-events-none">
      
      {listfull.find(item => item.DCode == m.dcode)  == undefined ? [] : listfull.find(item => item.DCode == m.dcode)["SmjName"]}
      
      <div className="absolute top-full left-1/2 -translate-x-1/2 
                  border-[6px] border-transparent border-t-gray-900"></div>
    </div>

  </div>
</td>
            <td className="px-4 py-2 md text-center text-black">{m.sent_count}</td>
            <td className="px-4 py-2 md text-center text-black">{m.opened_count}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
</div>




</div>



                </div>

                </div>

                </>
    );


}