
"use client";

import { useState , useRef, useEffect } from "react";
import DropdownWithSearch from "@/components/ui_support/DropdownwithSearch";
import { X, Upload, Trash2, Eye  } from "lucide-react";
import DropdownWithMultiSelect from "@/components/ui_support/DropdownwithMultiSelect";
import { useDispatch, useSelector } from "react-redux";
import { fetchCategory, fetchComunities, MemberList, resetState, SaveMessage, sendPush } from "@/store/pushnotification";
import Loader from "@/components/ui_support/Loader";
import ValidationDialog from "@/components/ui_support/ValidationDialog";
import { resetStateDashboard } from "@/store/dashboard";
import { GroupSelect } from "@/store/group";
import getCurrentDate from "@/components/utils/getcurrentdate";
import getCurrentTime from "@/components/utils/getcurrenttime";
import { delay } from "framer-motion";
import ValidationPopup from "@/components/ui_support/ValidationPopup";




export default function DashboardPage() {
  

  const [files, setFiles] = useState([]);
  const [showUploadPopup, setShowUploadPopup] = useState(false);

  const [previewFile, setPreviewFile] = useState(null);
  const [mobileList, setMobileList] = useState([]);
  const [mobileInput, setMobileInput] = useState("");

  const [options, setOptions] = useState([]);

  const [validation, setValidation] = useState("");

  const [dcode, setDcode] = useState("");

   const [group, setGroup] = useState("");

  

  const [category, setCategory] = useState("");
  const [sendType, setSendType] = useState("");
  const [excelFile, setExcelFile] = useState(null);
  const [CommunityLogo, setCommunityLogo] = useState(null);

  const [CommunityName, setCommunityName] = useState(null);
  const [AppName, setAppName] = useState(null);
  const [CommunityId, setCommunityId] = useState(null);

  const [ListMembers, setListMembers] = useState([]);
  const [nonmmebers , setNonMembers] = useState("");

   const [title, setTitle] = useState("");
   const [body, setBody] = useState("");
   
  const [open, setOpen] = useState(false);
  const [open3 ,setopen3] = useState(false);

  const handleConfirm = () => {
    console.log("Confirmed!");
    setOpen(false);
  };

  const handleConfirm2 = () => {

    window.location.reload();
    window.scrollTo({ top: 0, behavior: "smooth" });

  }

  

  const fileRef = useRef(null);
  const [Communties, setCommunities] = useState([]);

  const [inputKey, setInputKey] = useState(Date.now());

  const dispatch = useDispatch();
  const { list, loading, error , listfull , listcategory , listmembers ,sendPushList , listmembers_all_token , saveMessageObj} = useSelector((state) => state.pushnotification);
  const {loadinggroup , groupSelect , groupSelectData , errorgroup , groupDelete} = useSelector((state) => state.group);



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

    dispatch(resetStateDashboard());
    dispatch(resetState());
    dispatch(fetchComunities());
    dispatch(fetchCategory());

  } , []);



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

    if(sendPushList["success"] == "1"){
      setTitle("");
      setBody("");
      setCategory("");
      setSendType("");
      setCommunityLogo("");

      setopen3(true);
      setValidation("Send Successfully!")

     // window.location.reload();


    }


  },[sendPushList]);

 

  useEffect(()=>{

    const smallListIds = new Set(mobileList);
    const filteredList = listmembers_all_token.filter(item =>
     smallListIds.has(item.Mobile)
    );

     setListMembers(filteredList);

     let mobile_numberlistall = listmembers_all_token.map(member => member.Mobile);
     setNonMembers(mobileList.filter(item => !mobile_numberlistall.includes(item)).join(","));
           

  } , [mobileList]);
 

   useEffect(()=>{
  
  
  const options = groupSelect.map((item) => ({
    label: item.groupName,
    value: item.Id
  }));
  
  setOptions(options);
  
  
      },[groupSelect]);

  // ---------------------------
  // ADD FILES
  // ---------------------------
  const handleFiles = (e) => {
    const selectedFiles = Array.from(e.target.files).map((f) => ({
      file: f,
      url: URL.createObjectURL(f),
    }));
    setFiles([...files, ...selectedFiles]);
  };

  // DELETE FILE
  const deleteFile = (index) => {
    setFiles(files.filter((_, i) => i !== index));
  };

  // ---------------------------
  // MOBILE NUMBER HANDLING
  // ---------------------------
  const handleAddMobile = () => {
    if (!mobileInput.trim()){

      setMobileList([]);

      return;
    } 

    console.log(mobileInput);

    const numbers = mobileInput
      .split("\n")
      .map((n) => n.trim())
      .filter((n) => n.length >= 10);

    setMobileList(numbers);

     // setMobileInput("");
  };

  const deleteMobile = (index) => {

    setMobileList(mobileList.filter((_, i) => i !== index));
  };


  const handleExcelImport = (e) => {
    const file = e.target.files[0];
    if (file) setExcelFile(file);
  };

  const deleteExcel = () => { setExcelFile(null);   setInputKey(Date.now());  }

   const handleCommunityLogo = (e) => {
    const file = e.target.files[0];
    if (file) setCommunityLogo(file);
  };

  const deleteCommunityLogo = () => { setCommunityLogo(null);  setInputKey(Date.now());  }

  const handleSelectApp = (app) => {

    if(app.length > 0){

  if(app["0"].value[0] != "0"){

    setAppName(app["0"].label);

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

      setCommunityLogo(community[0].value[4]);
      setCommunityId(community[0].value[0]);
      setCommunityName(community[0].value[1]);

      console.log(community[0].value[1]+"===---");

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

  useEffect(()=>{

     if(saveMessageObj != null){



      if(sendType == "all"){
      
      dispatch(sendPush({dcode:dcode  ,category:category , title :title ,body:body ,data:listmembers , sender_type:"sa" ,sender_name:"shanni" , selected_files:files , community_logo: CommunityLogo ,  group_type:"all" , group_id:"0" , community_id:CommunityId , app_name:AppName, smj_name:CommunityName , msgId:saveMessageObj.insertId ,nonmember:nonmmebers }));

    }else if(sendType == "mobile"){

      if(ListMembers.length > 0){

      dispatch(sendPush({dcode:dcode , category:category   ,title :title ,body:body ,data:ListMembers , sender_type:"sa" ,sender_name:"shanni" , selected_files:files , community_logo:CommunityLogo , group_type:"mobile" , group_id:"0"  , community_id:CommunityId , app_name:AppName, smj_name:CommunityName , msgId:saveMessageObj.insertId , nonmember:nonmmebers}));
      
    }else{
        
        setValidation("No Mobile Number Matched the Community Selected");
        setOpen(true);
      }
     
    }else if(sendType  ==  "group"){

      dispatch(sendPush({dcode:dcode  ,category:category , title :title ,body:body ,data:listmembers , sender_type:"sa" ,sender_name:"shanni" , selected_files:files , community_logo: CommunityLogo ,  group_type:"group" , group_id: group  , community_id:CommunityId , app_name:AppName, smj_name:CommunityName , msgId:saveMessageObj.insertId ,nonmember:nonmmebers}));
   
    }


     }


  },[saveMessageObj]);


   const sendPushNotification = () => {


    if(dcode == "" || title.length == 0  || category == ""){


      console.log("validation");
      setValidation("Community , Title and Category are compulsory");
      setOpen(true);



    }else{

    
    if(sendType == "all"){

      dispatch(SaveMessage({category:category  ,message:body , whatsappnumber:"" , datetime: getCurrentDate() , isadmin:"1", isactive:"1" , reason:"" , reason_isread:"0", familyid :"" ,familyhead:"" ,membername:"" ,memberid:"" , title:title ,mobile:"" , device_token:"" ,communityId:CommunityId , time:getCurrentTime() , selected_files:files}));


    }else if(sendType == "mobile"){

      if(ListMembers.length > 0){

      dispatch(SaveMessage({category:category , message:body , whatsappnumber:"" , datetime: getCurrentDate() , isadmin:"1", isactive:"1" , reason:"" , reason_isread:"0", familyid :"" ,familyhead:"" ,membername:"" ,memberid:"" , title:title ,mobile:"" , device_token:"" ,communityId:CommunityId , time:getCurrentTime() , selected_files:files}));

             
    }else{
        
        setValidation("No Mobile Number Matched the Community Selected");
        setOpen(true);
      }
     
    }else if(sendType  ==  "group"){
      
      dispatch(SaveMessage({category:category  , message:body , whatsappnumber:"" , datetime: getCurrentDate() , isadmin:"1", isactive:"1" , reason:"" , reason_isread:"0", familyid :"" ,familyhead:"" ,membername:"" ,memberid:"" , title:title ,mobile:"" , device_token:"" ,communityId:CommunityId , time:getCurrentTime() , selected_files:files}));
   
    }

  }
    

   }


  const handleGroup = (group) => {

    console.log(group.value);
    setGroup(group.value);
   
  }

   const handleCloseDialog = () => {

    setIsDialogOpen(false);

   }


   const handlePaste = (e) => {
    e.preventDefault();

    const text = e.clipboardData.getData("text");

    const formatted = text
  .replace(/[^0-9,\s]/g, "") // ❌ remove non-numeric characters
  .replace(/,/g, "\n")
  .replace(/\s+/g, "\n")
  .trim();

      if(formatted.split("\n").length >= 10001){

        alert("LIMIT upto 10000 mobiles only");
         return;
      }

    setMobileInput((prev) => (prev ? prev + "\n" : "") + formatted);
  };



  return (
    <>
    <Loader visible={loading} />
    
    
    <div className="min-h-screen p-10 bg-gray-100 flex justify-center">

      
      <div className="w-full max-w-5xl bg-white shadow-2xl rounded-2xl p-10 border">

        {/* PAGE TITLE */}
        <h1 className="text-4xl font-bold text-blue-700 mb-12 text-center">
          Send Message
        </h1>

        {/* DROPDOWN FIELDS */}
        <div className="space-y-4">

          <section>
            <label className="font-semibold mb-2 block text-gray-900 text-lg">
              *Select App
            </label>
            { getCookie("logintype") == "pioneer" && list.length > 0  ?   <DropdownWithMultiSelect options={list} placeholder="Select App" onSelect={handleSelectApp}/>  : 
            
            <div className="w-164 bg-gray-800 text-white p-3 rounded-lg flex flex-wrap items-center gap-1 min-h-[48px] text-white">
              { listfull && listfull.find(item => item.AppID === getCookie("appId"))?.AppName || ""}
            </div>
     }
          </section>

          <section>
            <label className="font-semibold mb-2 block text-gray-900 text-lg">
              *Select Community
            </label>
            <DropdownWithMultiSelect
              options={ Communties.length > 0 ? Communties : []}
              placeholder="Select Community"
              onSelect={handleCommunity}
            />
          </section>

          <section>
            <label className="font-semibold mb-2 block text-gray-900 text-lg">
              *Select Category
            </label>
            <DropdownWithSearch
              options={listcategory.length > 0 ? listcategory : []}
              placeholder="Select Category"
              value={category}
              onSelect={(e) => setCategory(e.label)}
            />
          </section>
        </div>

        {/* MESSAGE FIELDS */}
        <div className="mt-10 space-y-8">
          <section>
            <label className="font-semibold mb-2 block text-gray-900 text-lg">
              *Message Title
            </label>
            <input
              type="text"
              className="w-full border p-3 rounded-lg text-gray-900 text-lg"
              placeholder="Enter message title"
              value={title}
               onChange={(e) => setTitle(e.target.value)}
            />
          </section>

          <section>
            <label className="font-semibold mb-2 block text-gray-900 text-lg">
              *Message Description
            </label>
            <textarea
              rows={4}
              className="w-full border p-3 rounded-lg text-gray-900 text-lg"
              placeholder="Enter message description"
              value={body}
              onChange={(e) => setBody(e.target.value)}
            />
          </section>

          <div className="flex gap-3 items-center">
                <label className="bg-purple-600 text-white px-5 py-2 rounded-lg cursor-pointer">
                  Community Logo
                </label>

               
                  <div className="flex items-center gap-3 bg-white border p-2 rounded-lg">
                    <span className="text-gray-800 text-sm">{ CommunityLogo != "" ? <img src={CommunityLogo} width={70} height={70}  /> : 
                    <label htmlFor="email" className="block text-sm font-medium text-black">No Logo Available</label>}</span>
                  </div>
                
              </div>

          {/* FILE UPLOAD */}
          <section>
            <label className="font-semibold mb-2 block text-gray-900 text-lg">
              Attach Files
            </label>

            <input
              type="file"
              multiple
              onChange={handleFiles}
              ref={fileRef}
              className="border p-3 rounded-lg w-full text-gray-900"
              hidden
            />

            <button
              className="bg-blue-600 text-white px-6 py-3 rounded-lg text-lg flex items-center gap-2"
              onClick={() => fileRef.current.click()}
            >
              <Upload size={20} /> Upload Files
            </button>

            {/* GRID VIEW OF FILES */}
            {files.length > 0 && (
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-4 md:grid-cols-4 gap-4">
                {files.map((item, index) => (
                  <div
                    key={index}
                    className="border p-3 rounded-lg bg-gray-50 flex flex-col items-start relative"
                  >
                    <p className="text-gray-900 font-medium break-all">
                      {item.file.name}
                    </p>

                    <div className="flex gap-3 mt-3">
                      <button
                        onClick={() => setPreviewFile(item)}
                        className="bg-blue-500 text-white px-3 py-1 rounded-lg flex items-center gap-1 text-sm"
                      >
                        <Eye size={16} /> View
                      </button>

                      <button
                        onClick={() => deleteFile(index)}
                        className="bg-red-500 text-white px-3 py-1 rounded-lg flex items-center gap-1 text-sm"
                      >
                        <Trash2 size={16} /> Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>

        {/* SEND OPTIONS */}
        <div className="mt-14 space-y-10">

          {/* GROUP CHECKBOX */}


          <label className="flex gap-3 items-center cursor-pointer">
            <input
              type="checkbox"
              checked={sendType === "all"}
              onChange={() => setSendType("all")}
              className="h-5 w-5"
            />
            <span className="text-lg text-gray-900 font-semibold">
              Send to All
            </span>
          </label>


          <label className="flex gap-3 items-center cursor-pointer">
            <input
              type="checkbox"
              checked={sendType === "group"}
              onChange={() => { setSendType("group");   dispatch(GroupSelect({ dcode: dcode }));    }}
              className="h-5 w-5"
            />
            <span className="text-lg text-gray-900 font-semibold">
              Send to Group
            </span>
          </label>

          {sendType === "group" && (
            <div className="mt-4">
              <DropdownWithSearch
                 options={options}
                placeholder="Select Group"
                onSelect={handleGroup}
              />
            </div>
          )}

          {/* MOBILE NUMBER CHECKBOX */}
          <label className="flex gap-3 items-center cursor-pointer">
            <input
              type="checkbox"
              checked={sendType === "mobile"}
              onChange={() => setSendType("mobile")}
              className="h-5 w-5"
            />
            <span className="text-lg text-gray-900 font-semibold">
              Send to Mobile Numbers
            </span>
          </label>

          {sendType === "mobile" && (
            <div className="border p-6 rounded-xl bg-gray-50 space-y-6">

             <div className="flex gap-3 items-center">
                <label className="bg-purple-100 text-white px-5 py-2 rounded-lg cursor-pointer">
                  Import Excel File
                  <input
                    key={inputKey}
                    type="file"
                    accept=".xls, .xlsx"
                    className="hidden"
                    disabled={true}
                    onChange={handleExcelImport}
                  />
                </label>

                {excelFile && (
                  <div className="flex items-center gap-3 bg-white border p-2 rounded-lg">
                    <span className="text-gray-800 text-sm">{excelFile.name}</span>
                    <button onClick={deleteExcel} className="text-red-600">
                      <Trash2 size={18} />
                    </button>
                  </div>
                )}
              </div>

              <li>
              <ol className="text-black font-medium font-semibold">Only Mobile Numbers in community will only be sent Message.</ol>
              <ol className="text-black font-medium font-semibold">Numbers will be only in new line by pressing enter.</ol>
              <ol className="text-black font-medium font-semibold">Please do no prefix Country code.</ol>
               </li>
              <div className="flex gap-3 items-start">
  <textarea
    rows={15}
    value={mobileInput}
    onPaste={handlePaste}
    onChange={(e) => setMobileInput(e.target.value)}
    placeholder="Enter mobile numbers separated by newline"
    className="flex-1 border p-3 rounded-lg text-gray-900"
  />

  {/* Button + text */}
  <div className="flex flex-col items-center gap-2">
    <button
      className="bg-green-600 text-white px-15 rounded-lg h-[45px]"
      onClick={handleAddMobile}
    >
      Add
    </button>

    {mobileList.length  > 0 ? (
  <span className="text-md text-green-700 font-large">
    {mobileList.length} added
  </span>
    ) :  "" }

  </div>
</div>

             

              {/* GRID VIEW MOBILE NUMBERS */}
             

            </div>
          )}
        </div>

        {/* SUBMIT BUTTON */}
        <div className="mt-16 flex justify-center">
          <button className="bg-blue-700 text-white px-10 py-3 rounded-xl text-xl font-bold shadow-lg hover:bg-blue-800" 
          onClick={sendPushNotification}>
            Send Message
          </button>
        </div>
      </div>

       <ValidationDialog
        open={open}
        title="Validation Alert!"
        message= {validation}
        onCancel={() => setOpen(false)}
        onConfirm={handleConfirm}
      />


       <ValidationPopup
        open={open3}
        title="Validation Alert!"
        message= {validation}
        onCancel={() => setOpen(false)}
        onConfirm={handleConfirm2}
      />

      {/* ---------------- FILE UPLOAD POPUP ---------------- */}
      {showUploadPopup && (
        <div className="fixed inset-0 bg-grey bg-opacity-60 flex justify-center items-center p-4">
          <div className="bg-white p-8 rounded-xl w-96 shadow-xl relative border">

            <X
              size={24}
              className="absolute right-4 top-4 cursor-pointer text-gray-600"
              onClick={() => setShowUploadPopup(false)}
            />

            <h2 className="text-xl font-bold text-gray-900 mb-6">Upload Files</h2>

            <input
              type="file"
              multiple
              onChange={handleFiles}
              className="border p-3 rounded-lg w-full text-gray-900"
            />

            <button
              className="mt-6 bg-blue-600 text-white px-5 py-2 rounded-lg w-full"
              onClick={() => setShowUploadPopup(false)}
            >
              Done
            </button>
          </div>
        </div>
      )}
     
      {/* ---------------- FILE PREVIEW POPUP ---------------- */}
      {previewFile && (
        <div className="fixed inset-0 bg-grey bg-opacity-80 flex justify-center items-center p-4">
          <div className="bg-white p-6 rounded-xl w-[600px] max-h-[90vh] shadow-xl relative">

            <X
              size={28}
              className="absolute right-4 top-4 cursor-pointer text-gray-700"
              onClick={() => setPreviewFile(null)}
            />

            <h2 className="text-xl font-bold text-gray-900 mb-4">
              File Preview
            </h2>

            {/* PDF OR IMAGE */}
            {previewFile.file.type.includes("pdf") ? (
              <iframe
                src={previewFile.url}
                className="w-full h-[70vh] rounded-lg border"
              ></iframe>
            ) : (
              <img
                src={previewFile.url}
                className="w-full max-h-[70vh] object-contain rounded-lg"
              />
            )}
          </div>
        </div>
      )}
    </div>
    </>
  );
}

