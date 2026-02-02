"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import "./globals.css";
import { useDispatch, useSelector } from "react-redux";
import { loginUser } from "@/store/loginslice";
import ValidationDialog from "@/components/ui_support/ValidationDialog";




export default function LoginPage() {
  
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [open, setOpen] = useState(false);
  const [validation, setValidation] = useState("");

  const dispatch = useDispatch();
  const { loading_login , error_login , user  , login} = useSelector((state) => state.auth);

  const router = useRouter();
 

  const handleLogin = () => {
    

    // TODO: Replace with real authentication logic
    if (!email || !password) {

      alert("Please enter email or mobile and password");
      
    } else {
      
      dispatch(loginUser({query:email , password:password}));

    }

  };


 

  useEffect(() => {
    const username = localStorage.getItem("username");

    if (username) {
      router.replace("/main_screen/dashboard"); // 🔥 redirect
    }
  }, []);




  useEffect(()=>{

  

    if(user.length > 0){

      if(user[0].status_user == "active"){


      if(user[0].logintype == "app"){
        window.localStorage.setItem("appId" , user[0].appId);
        window.localStorage.setItem("appName" , user[0].appName);
      }else{
        window.localStorage.setItem("appId" , "all");
        window.localStorage.setItem("appName" , "0");
      }

      window.localStorage.setItem("logintype" , user[0].logintype);
      window.localStorage.setItem("username" , user[0].username);
      window.localStorage.setItem("notification_status" , user[0].notification_status);

      
      loginapi(user[0].status_user   ,user[0].appId , user[0].appName , user[0].logintype ,user[0].username,
        user[0].notification_status ,user[0].mobile
       );

  
      
    }else{

      setOpen(true);
      setValidation("User is Inactive Please activate user from admin");

    }


    }else{


      if(login == true){
      setOpen(true);
      setValidation("MOBILE OR EMAILID OR PASSWORD is incorrect");
      }


  }


  },[user ,login]);

  const loginapi = async(status ,appId, appName , logintype ,username , notification_status , mobile) => {


   const res = await fetch("/api/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({"status": status , "appId":appId ,"appName":appName , "logintype":logintype ,
       "username":username , "notification_status":notification_status , "mobile": mobile})
  });


  const data = await res.json();

  if (data.success) {
    // Middleware will auto redirect on refresh
    router.push("/main_screen/dashboard");
  } else {
    alert("Login failed");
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
    
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-gray-900 to-gray-800">
      <div className="bg-gray-950 p-10 rounded-2xl shadow-xl w-full max-w-md">
        <h1 className="text-2xl font-bold text-white mb-6 text-center">Notification Report Login</h1>

       
          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-200 mb-1">Email</label>
            <input
              type="text"
              placeholder="Enter your Email Or Mobile"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-3 rounded-lg bg-gray-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium text-gray-200 mb-1 mt-5">Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-3 rounded-lg bg-gray-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          {/* Remember Me & Forgot */}
          <div className="flex items-center justify-between text-gray-400 text-sm mt-3">
            <label className="flex items-center space-x-2">
              <input
                type="checkbox"
                className="h-4 w-4 text-blue-500 bg-gray-700 rounded focus:ring-2 focus:ring-blue-500"
              />
              <span>Remember me</span>
            </label>
            <a href="#" className="hover:text-white">Forgot password?</a>
          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition-all mt-10"
            onClick={handleLogin}
          >
            Login
          </button>
        
      </div>
    </div>
   </>
  );
}

