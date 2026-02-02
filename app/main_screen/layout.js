"use client";

import { Geist, Geist_Mono } from "next/font/google";
import "../../app/globals.css";
import { Bell } from "lucide-react";
import Sidebar from "@/components/sidebar";
import ReduxProvider from "@/store/provider";
import { routerServerGlobal } from "next/dist/server/lib/router-utils/router-server-context";
import LogoutButton from "@/components/ui_support/LogoutButton";
import { useEffect, useState } from "react";




  function getCookie(name) {
  if (typeof document === "undefined") return null;

  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length === 2) {
    return decodeURIComponent(parts.pop().split(";").shift());
  }
  return null;
 }

export default function MainScreenPage({ children }) {
 // const username = cookieStore.get("username")?.value || "Guest";

 const [username, setUsername] = useState("");
  const [appName, setAppName] = useState("");
  const [logintype, setLogintype] = useState("");

  useEffect(() => {
    setUsername(getCookie("username") || "Guest");
    setAppName(getCookie("appName") || "App");
    setLogintype(getCookie("logintype"));
  }, []);




 

  return (

 <div className="flex flex-col min-h-screen white text-gray-200">
        {/* Top Toolbar */}
        <header className="bg-gray-950 shadow-lg px-6 py-4 flex items-center justify-between">
  
  {/* LEFT: Icon + App Name + Welcome */}
  <div className="flex items-center gap-4">
    {/* Icon */}
    <Bell className="text-blue-400" size={22} />

    {/* App name */}
    <h1 className="text-white font-bold text-xl">
      Notification Report
    </h1>

    {/* Divider */}
    <span className="text-gray-600">|</span>

    {/* Welcome + Username */}
    <span className="text-lg text-gray-300">
      Welcome,
      <span className="text-lg ml-1 font-semibold text-white">
        {
          username
        }
      </span>
    </span>
  </div>

  {/* RIGHT: Admin Name + Logout */}
  <div className="flex items-center gap-4">
    <span className="text-white text-lg">
      {
        logintype == "app" ?  appName :   logintype.toUpperCase()
      }
    </span>

    <LogoutButton />
  </div>

</header>


        {/* Sidebar + Content */}
        <div className="flex flex-1">
          <Sidebar /> {/* Persistent sidebar */}
          <main className="flex-1 overflow-auto p-6 bg-gray-100">
            <ReduxProvider>{children}</ReduxProvider>
              
               {/* This dynamically changes when user clicks a link */}
          </main>
        </div>

        

        
      </div>

      
    
  );

}

