"use client";

import DropdownWithMultiSelect from "@/components/ui_support/DropdownwithMultiSelect";
import DropdownWithMultiSelect2 from "@/components/ui_support/DropdownwithMultiSelect2";
import Loader from "@/components/ui_support/Loader";
import DashboardCommunityList from "@/components/uis/dashboard_community_list";
import DashboardMessageList from "@/components/uis/dashboard_message_list";
import DashboardMobileList from "@/components/uis/dashboard_mobile_list";
import DashboardViewsLikes from "@/components/uis/dashboard_views_likes";
import ErrorPopup from "@/components/uis/error_popup";
import TodayStatsCards from "@/components/uis/today_stats_card";
import formatDateDDMMYYYY from "@/components/utils/getDDMMYYYY";
import { dashboard_api, dashboard_api_message, dashboard_count, dashboard_failure_log, dashboard_opened_log, dashboard_recieved_log, dashboard_success_log, error_description, non_members_list_api, resetStateDashboard, resetStateErrorList, views_likes_count } from "@/store/dashboard";
import { fetchComunities, MemberList, MemberListTotal, resetState } from "@/store/pushnotification";
import { Instrument_Sans } from "next/font/google";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";





export default function DashboardMainPage() {

    const dispatch = useDispatch();
    const { list, loading, error , listfull , listcategory , listmembers , listmemberstotal} = useSelector((state) => state.pushnotification);
    const { loading_dashboard, error_dashboard , dashboard_count_list , dashboard_list ,
    dashboard_success_list , dashboard_message_list , dashboard_recieved_list,
    dashboard_failure_list, error_description_list , views_likes_count_list,
    dashboard_opened_list ,non_members_list } = useSelector((state) => state.dashboard);


      const [openCommunity, setopenCommunity] = useState(false);
        const [openMessage, setopenMessage] = useState(false);
        const[openMobile , setopenmobile] = useState(false);
        const[openError , setopenError] = useState(false);

        const[typelikeview , setTypeLikeView] = useState("1");
        const[openview , setopenview] = useState(false);
        const[openlike , setopenlike] = useState(false);


      const [type, setType] = useState("");
      const [row , setRow] = useState("");
      const [row2 , setRow2] = useState("");

      const[search , setSearch] = useState("");

      const[community , setCommunity] = useState("");
      const[SamajName , setSamajName] = useState("");
      const[FailureReasonTitle , setFailureReasonTitle] = useState("");


    const [Communties, setCommunities] = useState([]);
    const [appId, setappId] = useState("");
    const [dcode, setDcode] = useState("");
    const [DCode, setDcode2] = useState("");
    const [MessageSendType, setMessageSendType] = useState("");


    const [paginatedData, setPaginatedData] = useState([]);
     const [total_pages, setTotalPages] = useState(1);

     const ITEMS_PER_PAGE = 10;
    

    
  const [currentPage, setCurrentPage] = useState(1);
  const [messageId, setMessageId] = useState(1);

  const [IndexLabel, setIndexLabel] = useState("");
   const [Index, setIndex] = useState(0);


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

       const today = new Date();
    const d = String(today.getDate()).padStart(2, '0');
    const m = String(today.getMonth() + 1).padStart(2, '0');
    const y = today.getFullYear();
    
        dispatch(resetStateDashboard());
        dispatch(resetState());
        dispatch(fetchComunities());
        dispatch(dashboard_count({sent_date: `${d}/${m}/${y}`}));
        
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

        
   if(dashboard_success_list.length > 0){
        const totalPages = Math.ceil(dashboard_success_list.length / ITEMS_PER_PAGE);
       

        setIndexLabel("Success Notification List");
        setIndex(1);

  const paginatedData = dashboard_success_list.filter(item => (item.Mobile.includes(search) || item.MemName.toLowerCase().includes(search.toLowerCase()) )).slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  if(search == ""){
     setTotalPages( totalPages);
  }else{
    setTotalPages(Math.ceil(paginatedData.length / ITEMS_PER_PAGE));
  }
     
      setPaginatedData(paginatedData);
  }else if(dashboard_failure_list.length > 0){

 const totalPages = Math.ceil(dashboard_failure_list.length / ITEMS_PER_PAGE);
        setTotalPages(totalPages);

        setIndexLabel("Failure Notification List");
        setIndex(2);

  const paginatedData = dashboard_failure_list.filter(item => (item.Mobile.includes(search) || item.MemName.toLowerCase().includes(search.toLowerCase()) )).slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

      setPaginatedData(paginatedData);


  }else if(dashboard_recieved_list.length > 0){

 const totalPages = Math.ceil(dashboard_recieved_list.length / ITEMS_PER_PAGE);
        setTotalPages(totalPages);

        setIndexLabel("Recieved Notification List");
        setIndex(3);

  const paginatedData = dashboard_recieved_list.filter(item => (item.Mobile.includes(search) || item.MemName.toLowerCase().includes(search.toLowerCase()) )).slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

      setPaginatedData(paginatedData);


  }else if(dashboard_opened_list.length > 0){

 const totalPages = Math.ceil(dashboard_opened_list.length / ITEMS_PER_PAGE);
        setTotalPages(totalPages);

        setIndexLabel("Opened Notification List");
        setIndex(4);

  const paginatedData = dashboard_opened_list.filter(item => (item.Mobile.includes(search) || item.MemName.toLowerCase().includes(search.toLowerCase()) )).slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

      setPaginatedData(paginatedData);


  }

      },[dashboard_success_list , dashboard_failure_list ,dashboard_recieved_list ,dashboard_opened_list , currentPage ,search] );
    
    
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
    

         setPaginatedData([]);
         setIndexLabel("");
         setTotalPages(1);

       if(community.length > 0){
    
          console.log(community);
         
             if(community[0].value[0] == "0"){
         
               setDcode(Communties.map(item => item.value[2]).join(","));
               setType("com");
               setCommunity(community[0].value[1]);

               dispatch(dashboard_api_message({dcode:Communties.map(item => item.value[2]).join(",")}));
               dispatch(MemberListTotal({ dcode: Communties.map(item => item.value[2]).join(",") }));
            
         
             }else{
         
               setDcode(community.map(item => item.value[2]).join(","));
               setType("com");
              setCommunity(community[0].value[1]);


               dispatch(dashboard_api_message({dcode:community.map(item => item.value[2]).join(",")}));
               dispatch(MemberListTotal({ dcode: community.map(item => item.value[2]).join(",") }));
            
             }
         
           }else{
         
             setDcode("");
         
           }
    
      }




   function RateCard({ title, value, barColor }) {
  const percent = parseFloat(value);

  return (
    <div className="rounded-xl bg-white p-5 shadow-sm border">
      <div className="flex justify-between items-center mb-3">
        <h3 className="text-sm font-medium text-gray-600">{title}</h3>
        <span className="text-lg font-semibold text-gray-800">
          {value}
        </span>
      </div>

      <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
        <div
          className={`h-full ${barColor}`}
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}



function RateCardTotal({ title, value, barColor ,onClick }) {


  return (
    <div className="rounded-xl bg-white p-5 shadow-sm border" onClick={onClick}>
      <div className="flex justify-between items-center mb-3">
        <h3 className="text-lg font-medium text-black">{title}</h3>
        <span className="text-lg font-semibold text-black">
          {value}
        </span>
      </div>

    </div>
  );
}

const success_click = (total , index) => {

  setSearch("");

    if(index == 1){

        if(total <= 50){
            setCurrentPage(1);
      dispatch(dashboard_success_log({messageId:  messageId}));
        }else{
            downloadExcel(messageId , 1);
        }
        
    }else if(index == 2){

        if(total <= 50){
          setCurrentPage(1);
       dispatch(dashboard_failure_log({messageId:  messageId}));
        }else{
       downloadExcel(messageId , 2);
        }

    }else if(index == 3){
         if(total <= 50){
          setCurrentPage(1);
           dispatch(dashboard_recieved_log({messageId:  messageId}));
         }else{

            downloadExcel(messageId , 3);
         }
    }else if(index == 4){
         if(total <= 50){
           setCurrentPage(1);
           dispatch(dashboard_opened_log({messageId:  messageId}));
         }else{
           downloadExcel(messageId , 4);
         }
    }

}


const downloadExcelMemberList = async (type) => {
  const payload = {DCode};

  const payload2 = {messageId}

  console.log(type+"=====");

  
  const res = type == 1 ? await fetch("/api/memberlist", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  }) : type == 2 ? await fetch("/api/memberlist2", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload2)
  }) :  await fetch("/api/memberlist3", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload2)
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
  a.download = type == 1 ? "member_list"+"_"+SamajName+".xlsx" : type == 2 ? "member_list_groupwise"+"_"+SamajName+".xlsx" :
  "member_list_speicific_mobiles"+"_"+SamajName+".xlsx";
  a.click();
  window.URL.revokeObjectURL(url);

  
};




const downloadExcelLIkesViews = async (type) => {

  let msgId = messageId;
  const payload = {msgId};

  
  const res = type == 1 ? await fetch("/api/view", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  }) :  await fetch("/api/likes", {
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
  a.download = type == 1 ? "views_list"+"_"+msgId+"_"+".xlsx" : "likes_list"+"_"+msgId+"_"+".xlsx" ;
  a.click();
  window.URL.revokeObjectURL(url);

  
};


const downloadExcel = async (messageId , type) => {
  const payload = { messageId ,  type};

  
  const res = await fetch("/api/export2", {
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
  a.download = type == 1 ? "message-report_sucsess"+"_"+messageId+".xlsx" : type == 2 ? "message-report_failure"+"_"+messageId+".xlsx"
  : type == 3 ?  "message-report_recieve"+"_"+messageId+".xlsx" :  "message-report_opened"+"_"+messageId+".xlsx";
  a.click();
  window.URL.revokeObjectURL(url);

  
};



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

 const onclickMessage = (messageId , dcode ,samaj_name , msg_send_type) => {

  setPaginatedData([]);
  setIndexLabel("");
  setTotalPages(1);
  setDcode2(dcode);
  setSamajName(samaj_name);
  setMessageSendType(msg_send_type);

  console.log(msg_send_type);

  setMessageId(messageId.toString());
  dispatch(dashboard_api({messageId:messageId.toString() , device:"all"}));
  dispatch(non_members_list_api({messageId:messageId.toString()}));
  dispatch(views_likes_count({msgId:messageId.toString()}));

 }


  const setPage = (item) => {
   console.log(item);
   setCurrentPage(item)
  }

  const handle_community_click = () => {

    setopenCommunity(true);

  }

  const handle_message_click = () => {

    setopenMessage(true);

  }

  const handle_community_listings = (row) => {



     const today = new Date();
    const d = String(today.getDate()).padStart(2, '0');
    const m = String(today.getMonth() + 1).padStart(2, '0');
    const y = today.getFullYear();

    console.log(row);
    setType("com");
    dispatch(dashboard_api_message({dcode:row.Dcode , date:`${d}/${m}/${y}` , query:""}));
    setopenCommunity(false);
    setRow(row);


  }

   const handle_message_listings = (row) => {

    console.log(row);

    setType("message");
    setopenMessage(false);
    setRow2(row);

  }


  const oncancelclick = () => {
    setopenCommunity(false);
  }

  const oncancelclick2 = () => {
    setopenMessage(false);
  }

  const oncancelClick3 = () => {
    setopenmobile(false);
  }

  const oncancelClick4 = () => {
    setopenError(false);
    dispatch(resetStateErrorList());
  }

  const error_description_click = (failure_reason) => {

    setFailureReasonTitle(failure_reason);
    dispatch(error_description({error_desc: failure_reason}));

  }

  const oncancelclick6 = () => {
    
    setopenlike(false);
    setopenview(false);

  }

    const onclickviews = () => {

      setopenview(true);
      setTypeLikeView(1);

      if(views_likes_count_list[0]["total_views"] > 50){

         downloadExcelLIkesViews(1);
      }
      


    }

    const onclicklikes = () => {

      setopenlike(true);
      setTypeLikeView(2);

       if(views_likes_count_list[1]["total_views"] > 50){
      downloadExcelLIkesViews(2);
       }

    }



    return (
                <>
                
                <Loader visible={ loading_dashboard} />
                { openCommunity &&  <DashboardCommunityList handle_community_listings={handle_community_listings} open={openCommunity} oncancelclick={oncancelclick}/> }
                 { openMessage  &&  <DashboardMessageList handle_message_listings={handle_message_listings} open={openMessage} oncancelclick2={oncancelclick2}/> }
                 {openMobile && <DashboardMobileList oncancelclick3={oncancelClick3} mobile={non_members_list[0].members} open={openMobile} />}
                 {error_description_list.length > 0 && <ErrorPopup reasonTitle={FailureReasonTitle} error_meaning={error_description_list[0].error_msg_description} error_trouble_shoot={error_description_list[0].trouble_shoot}  open={openError} onCloseError={oncancelClick4}/>}
                 {openview && <DashboardViewsLikes oncancelclick6={oncancelclick6} msgId={messageId} type={typelikeview} open={openview}/>}
                  {openlike && <DashboardViewsLikes oncancelclick6={oncancelclick6} msgId={messageId} type={typelikeview} open={openlike}/>}
                
                <div className="min-h-screen p-10 bg-gray-100 flex justify-center">
            
                  
                  <div className="w-full max-w-5xl bg-white shadow-2xl rounded-2xl p-10 border">
            
                    {/* PAGE TITLE */}
                    <h1 className="text-4xl font-bold text-blue-700 mb-12 text-center mb-20">
                      Dashboard Page
                    </h1>


 {getCookie("logintype") == "app"  ? <div className="flex gap-4">

<section>
            <label className="font-semibold mb-2 block text-gray-900 text-lg">
              Select App
            </label>
  <div className="w-110 bg-gray-800 text-white p-3 rounded-lg flex flex-wrap items-center gap-1 min-h-[48px] text-white">
              { listfull && listfull.find(item => item.AppID === getCookie("appId"))?.AppName || ""}
            </div>

    </section>

  <section className="w-110">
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
          
          :    <div>  {dashboard_count_list.length === 0 ? (
    <p className="p-4 text-center text-gray-500">No data found</p>
  ) :<TodayStatsCards  communityCount={dashboard_count_list[0].CommunityCount} messageCount={ dashboard_count_list[0].total_msg_count} handle_community_click={handle_community_click} handle_message_click={handle_message_click}  /> }
    </div>   }
    
                                
        
            


<div>
        <h1 className="text-2xl font-semibold text-gray-800 mt-10">
          Today’s Notification Report
        </h1>
        <p className="text-sm text-gray-500">
          Live delivery and engagement metrics
        </p>
      </div>

    { type == "com" ? <div>
        <h3 className="text-2xl font-semibold text-gray-800 mt-10 text-black">
          {
            "Community Name : " +  row.samaj_name == undefined ? community : row.samaj_name 
          }
        </h3>
      
      </div> :  type == "message" ?

      <div>
        <h3 className="text-2xl font-semibold text-gray-800 mt-10 text-black">
          {
            "Community Name : " +row2.samaj_name
          }
        </h3>

        <table className="min-w-full border-collapse">
      <thead className="bg-gray-100">
        <tr>
          <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 border-b">
            Id
          </th>
          <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 border-b">
            Category
          </th>
          <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 border-b">
            Title
          </th>
          <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 border-b">
            Description
          </th>
           <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 border-b">
            Sent Date /Sent Time
          </th>
           <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 border-b">
            Send Type
          </th>
        </tr>
      </thead>

      <tbody>
        
          <tr
            key={row2.Id}
            className= {`hover:bg-gray-50 transition "bg-blue-100 text-blue-800"}`}
            onClick={() => onclickMessage(row2.Id.toString() ,row2.dcode ,row2.samaj_name ,row2.msg_send_type )}
          >

            <td className="px-4 py-3 text-sm text-gray-800 border-b">
              {row2.Id}
            </td>

            <td className="px-4 py-3 text-sm text-gray-800 border-b">
              {row2.category}
            </td>

            <td className="px-4 py-3 text-sm text-gray-800 border-b">
              {row2.title}
            </td>

             <td className="px-4 py-3 text-sm text-gray-800 border-b">
              {row2.description}
            </td>

            <td className="px-4 py-3 text-sm text-gray-800 border-b">
              <div>{row2.start_date}</div>
              <div className="text-xs text-gray-500">
                {row2.start_time}
              </div>
            </td>
            <td className="px-4 py-3 text-sm text-gray-800 border-b">
              {row2.msg_send_type}
            </td>
          </tr>
        
      </tbody>
    </table>
      
      </div> : ""

    }


<div className="bg-white border rounded-lg mt-5 overflow-x-auto">
  {dashboard_message_list.length === 0  && type == "com"? (
    <p className="p-4 text-center text-gray-500">No data found</p>
  ) : ( type == "com" && 
    <table className="min-w-full border-collapse">
      <thead className="bg-gray-100">
        <tr>
          <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 border-b">
            MessageId
          </th>
          <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 border-b">
            Category
          </th>
          <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 border-b">
            Title
          </th>
          <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 border-b">
            Description
          </th>
           <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 border-b">
            Sent Date /Sent Time
          </th>
          <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 border-b">
            Type
          </th>
        </tr>
      </thead>

      <tbody>
        {type == "com" && dashboard_message_list.map((item) => (
          <tr
            key={item.Id}
            className= {`hover:bg-gray-50 transition ${messageId.toString() === item.Id.toString()  ? "bg-blue-100 text-blue-800" : "hover:bg-gray-50"}`}
            onClick={() => onclickMessage(item.Id.toString() ,  item.dcode , row.samaj_name , item.msg_send_type)}
          >
            <td className="px-4 py-3 text-sm text-gray-800 border-b">
              {item.Id}
            </td>
            <td className="px-4 py-3 text-sm text-gray-800 border-b">
              {item.category}
            </td>

            <td className="px-4 py-3 text-sm text-gray-800 border-b">
              {item.title}
            </td>

             <td className="px-4 py-3 text-sm text-gray-800 border-b">
              {item.description}
            </td>

            <td className="px-4 py-3 text-sm text-gray-800 border-b">
              <div>{item.start_date}</div>
              <div className="text-xs text-gray-500">
                {item.start_time}
              </div>
            </td>


             <td className="px-4 py-3 text-sm text-gray-800 border-b">
              {item.msg_send_type}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )}
</div>

 {/* Stat Cards */}


  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-5">
        { dashboard_list.length > 0 ? <RateCardTotal
          title="Total Members"
          value={`${dashboard_list[3]}`}
          barColor="bg-green-500"
          onClick={() => downloadExcelMemberList(MessageSendType == "all" ? 1 : MessageSendType == "group" ? 2 : 3 ) }
        /> : ""}
        { dashboard_list.length > 0 ? <RateCardTotal
          title="Total Tokens"
          value={`${dashboard_list[0][0].total_success+dashboard_list[0][0].total_failed}`}
          barColor="bg-red-500"
        /> : ""}

        { non_members_list.length > 0 ? <RateCardTotal
          title="Total Non Members"
          value={non_members_list[0].members == "" ? "0" : non_members_list[0].members.split(",").length.toString() }
          barColor="bg-red-500"
          onClick={ () => non_members_list[0].members == "" ?  setopenmobile(false) : setopenmobile(true)}
          
        /> : ""}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mt-5">



       

        { dashboard_list.length > 0 ?
          <div
            key={1}
            className={`rounded-xl p-4 shadow-sm bg-blue-50 text-blue-700"}`}
            onClick={() => success_click(dashboard_list[0][0].total_success , 1)}
          >
            <p className="text-sm font-medium text-black">{"Total Success"}</p>
            <p className="mt-2 text-3xl font-bold text-black">{dashboard_list[0][0].total_success}</p>
          </div> : ""
        }


        { dashboard_list.length > 0 ?
          <div
            key={2}
            className={`rounded-xl p-4 shadow-sm bg-blue-50 text-blue-700"}`}
            onClick={() => success_click(dashboard_list[0][0].total_failed , 2)}
          >
            <p className="text-sm font-medium text-black">{"Total Failure"}</p>
            <p className="mt-2 text-3xl font-bold text-black">{dashboard_list[0][0].total_failed}</p>
          </div> : ""
        }


          { dashboard_list.length > 0 ?
          <div
            key={3}
            className={`rounded-xl p-4 shadow-sm bg-blue-50 text-blue-700"}`}
             onClick={() => success_click(dashboard_list[0][0].total_received , 3)}
          >
            <p className="text-sm font-medium text-black">{"Total Recieved"}</p>
            <p className="mt-2 text-3xl font-bold text-black">{dashboard_list[0][0].total_received}</p>
          </div> : ""
        }

          { dashboard_list.length > 0 ?
          <div
            key={4}
            className={`rounded-xl p-4 shadow-sm bg-blue-50 text-blue-700"}`}
            onClick={() => success_click(dashboard_list[0][0].total_opened , 4)}
          >
            <p className="text-sm font-medium text-black">{"Total Opened"}</p>
            <p className="mt-2 text-3xl font-bold text-black">{dashboard_list[0][0].total_opened}</p>
          </div> : ""
        }


        { dashboard_list.length > 0 ?
          <div
            key={5}
            className={`rounded-xl p-4 shadow-sm bg-blue-50 text-blue-700"}`}
          >
            <p className="text-sm font-medium text-black">{"Not Opened (Total Delivered - open)"}</p>
            <p className="mt-2 text-3xl font-bold text-black">{dashboard_list[0][0].total_pending}</p>
          </div> : ""
        }
      </div>

      {/* Rates */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-5">
        { dashboard_list.length > 0 ? <RateCard
          title="Open Rate"
          value={`${dashboard_list[0][0].open_rate == null ? 0 : dashboard_list[0][0].open_rate}%`}
          barColor="bg-green-500"
        /> : ""}
        { dashboard_list.length > 0 ? <RateCard
          title="Failure Rate"
          value={`${dashboard_list[0][0].failure_rate == null ? 0 : dashboard_list[0][0].failure_rate}%`}
          barColor="bg-red-500"
        /> : ""}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-5">
        { views_likes_count_list.length > 0 ? <RateCardTotal
          title="Message Views"
          value={`${views_likes_count_list[0]["total_views"]}`}
          barColor="bg-green-500"
          onClick={ onclickviews}
      
        /> : ""}
        { views_likes_count_list.length > 0 ? <RateCardTotal
          title="Message Likes"
          value={`${views_likes_count_list[1]["total_views"]}`}
          barColor="bg-red-500"
          onClick={ onclicklikes}
          
        /> : ""}
      </div>

      
<div className="bg-white border rounded-lg mt-5 overflow-x-auto">


      <div className="flex justify-center items-center mt-5 mb-5">
  <h1 className="text-2xl font-semibold text-gray-800">
    {IndexLabel}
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
             { Index == 2 ? "Failure Date & Time" : ""}
          </th>

          <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 border-b">
             { Index == 1 || Index == 3 || Index == 4 ? "Sent Date & Time" : ""}
          </th>
          <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 border-b">
             { Index == 1 || Index == 3 || Index == 4 ?  "Recieved Date & Time" : ""}
          </th>
           <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 border-b">
             { Index == 1 || Index == 3 || Index == 4 ?  "Opened Date & Time" : ""}
          </th>
          
          {Index == 2 ? <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 border-b">
            Failure Reason
          </th> : "" }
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
             
             { Index == 2  ? <div><div>{item.sent_date}</div>
              <div className="text-xs text-gray-500">
                {item.sent_time}
              </div></div> : ""
             }

            </td>

            <td className="px-4 py-3 text-sm text-gray-800 border-b">
             
             { Index == 1 || Index == 3 || Index == 4  ? <div><div>{item.sent_date}</div>
              <div className="text-xs text-gray-500">
                {item.sent_time}
              </div></div> : ""
             }

            </td>

           
             

            <td className="px-4 py-3 text-sm text-gray-800 border-b">
             { Index == 1 || Index == 3 || Index == 4 ?
               <div>{   formatDateDDMMYYYY(item.recieved_at)}</div> : ""
             }
            </td>

              <td className="px-4 py-3 text-sm text-gray-800 border-b">
             { Index == 1 || Index == 3 || Index == 4 ?
               <div>{ formatDateDDMMYYYY(item.opened_at)}</div> : ""
             }
            </td>


             {Index == 2 ? <td className="px-4 py-3 text-sm text-gray-800 border-b" onClick={()=> error_description_click(item.failure_reason)}>
              {item.failure_reason}
            </td> : ""}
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


}