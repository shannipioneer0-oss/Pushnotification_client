"use client";

import DeleteButton from "@/components/ui_support/DeleteButton";
import DropdownWithMultiSelect2 from "@/components/ui_support/DropdownwithMultiSelect2";
import Loader from "@/components/ui_support/Loader";
import { DeleteGroup, GroupSelect, GroupSelectData, resetStateGroup } from "@/store/group";
import { fetchComunities, resetState } from "@/store/pushnotification";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";





export default function ManageGroupPage() {

  const dispatch = useDispatch();
  const { list, loading, error , listfull , listcategory , listmembers} = useSelector((state) => state.pushnotification);


  const [Communties, setCommunities] = useState([]);
  const [Communty, setCommunity] = useState([]);

    const [dcode, setDcode] = useState("");
     const [group, setGroup] = useState("");
  
     const [totalPages, setTotalPages] = useState("");
  
  
     const [filteredData, setFilteredData] = useState([]);
      const [paginatedData, setpaginatedData] = useState([]);
  
     const [search, setSearch] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const [selected, setSelected] = useState([]);
  
    const [open, setOpen] = useState(false);
    const [groupId, setGroupId] = useState("");

    const [checkedmain, setcheckedMain] = useState(false);
  
    const [appId, setappId] = useState("");
     const pathname = usePathname();

       const pageSize = 30;

       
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


  
  
    useEffect(() => {
  
       dispatch(resetState());
      dispatch(resetStateGroup());
      dispatch(fetchComunities());
    }, [dispatch , pathname]);
  

  const {loadinggroup , groupSelect , groupSelectData , errorgroup , groupDelete} = useSelector((state) => state.group);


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



    useEffect(() => {


    if(groupSelectData.length > 0){

        
   let filteredData =   groupSelectData.filter((item) => {
  let memName = "";

  if (typeof item.MemName === "object"  || item.MemName == {} ||  item.MemName == "{}") {
    memName = "";
  } else {
    memName = item.MemName.toLowerCase();
  }

  const mobile = item.Mobile || "";
  const device = item.Device

  return (
    memName.includes(search.toLowerCase()) ||
    mobile.includes(search)  ||
    device.toLowerCase().includes(search.toLowerCase())

  );
});

setFilteredData(filteredData);

  
  setTotalPages(Math.ceil(filteredData.length / pageSize));
  const paginatedData = filteredData.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );


  setpaginatedData(paginatedData);

  }

  }, [search, groupSelectData , currentPage]);



   const handleCommunity = (community) => {
    
        console.log(community);
    
        setpaginatedData([]);
        setCommunity(community);
    
        if(community.length > 0){
    
        if(community[0].value[0] == "0"){
    
          setDcode(Communties.map(item => item.value[2]).join(","));
          
          dispatch(GroupSelect({appId:appId   , dcode: Communties.map(item => item.value[2]).join(",") }));
    
        }else{
    
          setDcode(community.map(item => item.value[2]).join(","));
       
          dispatch(GroupSelect({appId:appId , dcode: community.map(item => item.value[2]).join(",") }));
    
        }
    
      }else{
    
        setDcode("");
    
      }
    
      
              
   }

    const handleDelete = (groupId) => {

      setGroupId(groupId);
      setOpen(true);
     

      console.log(groupId);

    }

    const onClose = () => {

         setOpen(false);

    }

    const onDelete = () => {

        dispatch(DeleteGroup({groupId: groupId}));

        setTimeout(() => {

            setpaginatedData([]);
    
        if(Communty.length > 0){
    
        if(Communty[0].value[0] == "0"){
    
          setDcode(Communties.map(item => item.value[2]).join(","));
          
          dispatch(GroupSelect({appId:appId   , dcode: Communties.map(item => item.value[2]).join(",") }));
    
        }else{
    
          setDcode(Communty.map(item => item.value[2]).join(","));
       
          dispatch(GroupSelect({appId:appId , dcode: Communty.map(item => item.value[2]).join(",") }));
    
        }
    
      }else{
    
        setDcode("");
    
      }
    
        }, 600);


    }


    const handleSelection = (groupId , groupName) => {

        setGroup(groupName);
       dispatch(GroupSelectData({groupId:groupId }));

    }

     return (
            <>
            
            
            <Loader visible={loading || loadinggroup} />

             <DeleteButton onDelete={onDelete} open={open} onClose={onClose} />
           
            <div className="min-h-screen p-10 bg-gray-100 flex justify-center">
        
              
              <div className="w-full max-w-5xl bg-white shadow-2xl rounded-2xl p-10 border">
        
                {/* PAGE TITLE */}
                <h1 className="text-4xl font-bold text-blue-700 mb-12 text-center">
                  Manage Group
                </h1>
    
                <div className="flex gap-4">
    
                   <section>
                               <label className="font-semibold mb-2 block text-gray-900 text-lg">
                                 Select App
                               </label>
                                { getCookie("logintype") == "pioneer"  ? <DropdownWithMultiSelect2 options={list} placeholder="Select App" onSelect={handleSelectApp}/> :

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

        <div className="overflow-x-auto mt-10">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-100 border-b text-black">
                <th>seq</th>
              
              <th className="p-2 border text-black">GroupId</th>
              <th className="p-2 border text-black">GroupName</th>
              <th className="p-2 border text-black">Delete</th>
            </tr>
          </thead>

          <tbody>
            {groupSelect && groupSelect.map((item ,index) => (
              <tr key={item.Id} className="border-b hover:bg-gray-50">
                <td className="p-2 border text-black">{currentPage*(index+1)}</td>
                <td className="p-2 border text-black">{item.Id}</td>
                <td className="p-2 border text-black underline" onClick={() => handleSelection(item.Id , item.groupName)}>{item.groupName}</td>
                <td className="p-2 border text-black underline" onClick={() => handleDelete(item.Id)}>{"Delete"}</td>
              </tr>
            ))}
          </tbody>

          </table>
          </div>



        <h4 className="text-4xl font-bold text-blue-700 mb-12 text-center mt-15">
          {group}
        </h4>

        {groupSelect.length >  0  ? <div className="overflow-x-auto mt-0">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-100 border-b text-black">
                <th>seq</th>
            
              <th className="p-2 border text-black">Member Name</th>
              <th className="p-2 border text-black">Mobile Number</th>
            </tr>
          </thead>

          <tbody>
            {paginatedData && paginatedData.map((item ,index) => (
              <tr key={index+1} className="border-b hover:bg-gray-50">
                <td className="p-2 border text-black">{(currentPage - 1) * pageSize + (index + 1)}</td>
                

                <td className="p-2 border text-black">{ typeof item.MemName === "string" ? item.MemName : ""}</td>
                <td className="p-2 border text-black">{item.Mobile}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div> : "" }

      {groupSelect.length >  0  ?  <div className="flex justify-between items-center mt-4">
        <button
          className="px-3 py-1 border rounded text-black"
          disabled={currentPage === 1}
          onClick={() => { setCurrentPage((p) => p - 1) ; setcheckedMain(false);   }}
        >
          Prev
        </button>

        <span className="text-sm text-black">
          Page {currentPage} of {totalPages}
        </span>

        <button
          className="px-3 py-1 border rounded text-black"
          disabled={currentPage === totalPages}
          onClick={() => { setCurrentPage((p) => p + 1); setcheckedMain(false);   }}
        >
          Next
        </button>
      </div>  : ""}


                </div>

                </div>

                </>
                
                );




}