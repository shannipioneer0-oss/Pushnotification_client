"use client";

import DropdownWithMultiSelect from "@/components/ui_support/DropdownwithMultiSelect";
import DropdownWithMultiSelect2 from "@/components/ui_support/DropdownwithMultiSelect2";
import Loader from "@/components/ui_support/Loader";
import { GroupInsert } from "@/store/group";
import { fetchCategory, fetchComunities, MemberList ,resetState } from "@/store/pushnotification";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";




export default function CreateGroupPage() {


  const dispatch = useDispatch();
  const { list, loading, error , listfull , listcategory , listmembers} = useSelector((state) => state.pushnotification);

  const {loadinggroup , groupInsert , errorgroup} = useSelector((state) => state.group);

  const [Communties, setCommunities] = useState([]);
  const [dcode, setDcode] = useState("");
   const [group, setGroup] = useState("");

   const [totalPages, setTotalPages] = useState("");


   const [filteredData, setFilteredData] = useState([]);
    const [paginatedData, setpaginatedData] = useState([]);

   const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [selected, setSelected] = useState([]);

  const [checkedmain, setcheckedMain] = useState(false);

  const [appId, setappId] = useState("");
   const pathname = usePathname();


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
  }, [dispatch , pathname]);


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



  const pageSize = 30;

   const toggleSelection = (mobile) => {

    if (selected.includes(mobile)) {
      setSelected(selected.filter((id) => id !== mobile));
    } else {
      setSelected([...selected, mobile]);
    }
  };


  const toggleSelectAll = () => {
  const currentPageMobiles = paginatedData;

  // If all items on this page are selected → unselect them
  const allSelectedOnPage = currentPageMobiles.every(m => selected.includes(m));

  if (allSelectedOnPage) {
    // Remove only current page mobiles
    setSelected(selected.filter(id => !currentPageMobiles.includes(id)));
    setcheckedMain(false);
  } else {
    // Add only current page mobiles
    setSelected([...new Set([...selected, ...currentPageMobiles])]);
    setcheckedMain(true);
  }

};
  

useEffect(() => {
  const currentPageMobiles = paginatedData.map(item => item);
  const allSelectedOnPage = currentPageMobiles.every(m => selected.includes(m));

  setcheckedMain(allSelectedOnPage);
}, [paginatedData, selected]);


  const create_group = () => {


    console.log(selected);

   dispatch(GroupInsert({appId:appId   ,dcode:dcode , data:selected , groupName:group }));
    
  }

   const selectAll = () => {

     const currentPageMobiles = filteredData.map(item => item);

    const allSelectedOnPage = filteredData.every(m => selected.includes(m));

  if (allSelectedOnPage) {
    // Remove only current page mobiles
    setSelected(filteredData.filter(id => !currentPageMobiles.includes(id)));
    
  } else {
    // Add only current page mobiles
    setSelected([...new Set([...selected, ...currentPageMobiles])]);
    
  }
    
        
    }

  // Filter by search (mobile or name)
  useEffect(() => {


    if(listmembers.length > 0){

        
   let filteredData =   listmembers.filter((item) => {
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

  }, [search, listmembers , currentPage]);

  // Pagination logic
 


  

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
  
      console.log(community);
  
  
      if(community.length > 0){
  
      if(community[0].value[0] == "0"){
  
        setDcode(Communties.map(item => item.value[2]).join(","));
        
        console.log("123");
        dispatch(MemberList({ dcode: Communties.map(item => item.value[2]).join(",") }));
  
      }else{
  
        setDcode(community.map(item => item.value[2]).join(","));
        console.log("456");
        dispatch(MemberList({ dcode: community.map(item => item.value[2]).join(",") }));
  
      }
  
    }else{
  
      setDcode("");
  
    }
  
    
            
     }


     return (
        <>
        
        <Loader visible={loading || loadinggroup} />
        <div className="min-h-screen p-10 bg-gray-100 flex justify-center">
    
          
          <div className="w-full max-w-5xl bg-white shadow-2xl rounded-2xl p-10 border">
    
            {/* PAGE TITLE */}
            <h1 className="text-4xl font-bold text-blue-700 mb-12 text-center">
              Create Group
            </h1>

            <div className="flex gap-4">

               <section>
                           <label className="font-semibold mb-2 block text-gray-900 text-lg">
                             Select App
                           </label>
                           {getCookie("logintype") == "pioneer" ? <DropdownWithMultiSelect2 options={list} placeholder="Select App" onSelect={handleSelectApp}/> :

                            <div className="w-110 bg-gray-800 text-white p-3 rounded-lg flex flex-wrap items-center gap-1 min-h-[48px] text-white">
              { listfull && listfull.find(item => item.AppID === getCookie("appId"))?.AppName || ""}
            </div>   }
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



            <div className="mt-5 space-y-8">
          <section>
            <label className="font-semibold mb-2 block text-gray-900 text-lg">
              Set Group Title
            </label>
            <input
              type="text"
              className="w-full border p-3 rounded-lg text-gray-900 text-lg"
              placeholder="Enter group title"
              value={group}
               onChange={(e) => setGroup(e.target.value)}
            />
          </section>

            </div>


 <div className="p-4 bg-white rounded shadow-md">

      {/* Search Box */}
      <input
        type="text"
        placeholder="Search by name or mobile..."
        className="border p-2 w-full mb-4 rounded text-black"
        value={search}
        onChange={(e) => {
          setSearch(e.target.value);
          setCurrentPage(1);
        }}
      />

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-100 border-b">
                <th>seq</th>
              <th className="p-2 border text-black">
                
                <input
                    type="checkbox"
                    checked={checkedmain}
                    onChange={() => toggleSelectAll()}
                  />
                  
                  </th>
              <th className="p-2 border text-black">Member Name</th>
              <th className="p-2 border text-black">Mobile Number</th>
            </tr>
          </thead>

          <tbody>
            {paginatedData.map((item ,index) => (
              <tr key={item.Mobile} className="border-b hover:bg-gray-50">
                <td className="p-2 border text-black">{(currentPage - 1) * pageSize + (index + 1)}</td>
                <td className="p-2 border text-black">
                  <input
                    type="checkbox"
                    checked={selected.includes(item)}
                    onChange={() => toggleSelection(item)}
                  />
                </td>

                <td className="p-2 border text-black">{ typeof item.MemName === "string" ? item.MemName : ""}</td>
                <td className="p-2 border text-black">{item.Mobile}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex justify-between items-center mt-4">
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
      </div>



      <div className="mt-16 flex justify-center">

        <button className="bg-blue-700 text-white px-10 py-3 rounded-xl text-xl font-bold shadow-lg hover:bg-blue-800" 
          onClick={selectAll}>
            SELECT ALL
          </button>

          <div className="ml-20"></div>

          <button className="bg-blue-700 text-white px-40 py-3 rounded-xl text-xl font-bold shadow-lg hover:bg-blue-800" 
          onClick={create_group}>
            Create Group
          </button>
        </div>

    </div>



          </div>

          </div>
          </>
     );
    



}