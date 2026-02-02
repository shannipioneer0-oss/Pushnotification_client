"use client";

import DropdownWithMultiSelect from "@/components/ui_support/DropdownwithMultiSelect";
import DropdownWithMultiSelect2 from "@/components/ui_support/DropdownwithMultiSelect2";
import FloatingInput from "@/components/ui_support/Floatinginput";
import FloatingSelect from "@/components/ui_support/FloatingSelect";
import Loader from "@/components/ui_support/Loader";
import ValidationDialog from "@/components/ui_support/ValidationDialog";
import { fetchComunities, resetState } from "@/store/pushnotification";
import { signup, signup_update } from "@/store/user_create";
import { useSearchParams } from "next/navigation";

import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Suspense } from 'react'

function CreateUserForm() {

  const searchParams = useSearchParams();
  const data = searchParams.get("data");
  const row = data ? JSON.parse(decodeURIComponent(data)) : null;

console.log(row);

  const [form, setForm] = useState({
    username: row == null ? "" : row.username,
    email: row == null ? "" : row.email,
    mobile: row == null ? "" : row.mobile,
    loginType: row == null ? "" : row.logintype,
    notificationsEnabled: row == null ?  true :  row.notification_status == "1" ?  true : false, 
    status: row == null ? "active" : row.status_user,
    password : row == null ?  "" : row.password,
    appDetails : ""
  });

  const [Communties, setCommunities] = useState([]);
  const [AppId , setAppId] = useState("");
  const [AppName , setAppName] = useState("");

  const [value ,setValue] = useState([]);

   const [open, setOpen] = useState(false);
    const [validation, setValidation] = useState("");

  const [dcode, setDcode] = useState("");
  
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value,
    });
  };



  const dispatch = useDispatch();
  const { list, loading, error , listfull,    listmembers} = useSelector((state) => state.pushnotification);

  const { user , loading_create, error_create } = useSelector((state) => state.user_create);

  useEffect(() => {

    dispatch(resetState());
    dispatch(fetchComunities());
  }, [dispatch]);

 


  const handleSelectApp = (app) => {

  if(app.length > 0){

    console.log(app);

    setAppId(app["0"].value[0]);
    setAppName(app["0"].label);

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


  const oncancel = () => {

    setForm({
  username: "",
  email: "",
  mobile: "",
  loginType: "",
  notificationsEnabled: true,
  status: "active",
   password : ""
});

  }

  const create_user = () => {

    if(form.email == "" || form.mobile == "" || form.username == "" || form.loginType == "" || form.password == ""){

        setOpen(true);
        setValidation("All fields are compulsory");
        
    }else{
         
        if(row == null){
            dispatch(signup( {username: form.username , email:form.email ,mobile:form.mobile  ,logintype:form.loginType , notification_status:form.notificationsEnabled , status_user:form.status ,appId:AppId ,appName:AppName ,password:form.password}));
        }else{
        

            dispatch(signup_update({username: form.username , email:form.email ,mobile:form.mobile  ,logintype:form.loginType , notification_status:form.notificationsEnabled , status_user:form.status ,appId:AppId ,appName:AppName ,password:form.password , Id:row.Id}));

        }
        
    }

  }

  const handleConfirm = () => {

    setOpen(false);

  }



  return (

    <>

    <ValidationDialog
            open={open}
            title="Validation Alert!"
            message= {validation}
            onCancel={() => setOpen(false)}
            onConfirm={handleConfirm}
          />


     <Loader visible={loading || loading_create} />

    <div className="max-w-4xl mx-auto mt-3 bg-white border border-gray-200 rounded-xl shadow-sm">

        

      {/* Header */}
      <div className="px-8 py-6 border-b">
        <h2 className="text-lg font-semibold text-gray-800">
          Create User
        </h2>
        <p className="text-sm text-gray-500 mt-0">
          Add a new user for notification access
        </p>
      </div>

      {/* Body */}
      <div className="px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

          {/* Username */}
          <FloatingInput
            label="Username"
            name="username"
            value={form.username}
            onChange={handleChange}
          />

          {/* Email */}
          <FloatingInput
            label="Email Address"
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
          />

          {/* Mobile */}
          <FloatingInput
            label="Mobile Number"
            type="tel"
            name="mobile"
            value={form.mobile}
            onChange={handleChange}
          />

          <FloatingInput
            label="Password"
            type="text"
            name="password"
            value={form.password}
            onChange={handleChange}
          />

          {/* Login Type */}
          <FloatingSelect
            label="Login Type"
            name="loginType"
            value={form.loginType}
            onChange={handleChange}
            options={[
              { value: "pioneer", label: "Pioneer User" },
              { value: "app", label: "Application User" },
            ]}
          />
        </div>

       {form.loginType == "app" ?  <section className="mt-3">
                    <label className="font-semibold mb-0 block text-gray-900 text-lg">
                      Select App
                    </label>
                    <DropdownWithMultiSelect options={list} value={form.appDetails || []} placeholder="Select App" onSelect={handleSelectApp} />
         </section> : ""}
       
        <div className="flex items-center justify-between mt-10 pt-6 border-t">

          <label className="flex items-center gap-3 text-sm text-gray-700">
            <input
              type="checkbox"
              name="notificationsEnabled"
              checked={form.notificationsEnabled}
              onChange={handleChange}
              className="h-4 w-4 text-blue-600"
            />
            Enable Notifications
          </label>

          <select
            name="status"
            value={form.status}
            onChange={handleChange}
            className="px-4 py-2 border rounded-lg bg-white focus:ring-2 focus:border-black text-black"
          >
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>
      </div>

      {/* Footer */}
      <div className="px-8 py-5 border-t bg-gray-50 rounded-b-xl flex justify-end gap-3">
        <button
          type="button"
          className="px-6 py-2 border rounded-lg text-gray-700 hover:bg-gray-100"
          onClick={oncancel}
        >
          Cancel
        </button>
        <button
          type="button"
          className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          onClick={create_user}
        >
          {row == null ? "Create User" : "Update User"}
        </button>
      </div>
    </div>
    </>
  );
}



export default function Page() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <CreateUserForm />
    </Suspense>
  )
}
