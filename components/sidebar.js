"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { ChevronDown, ChevronRight, Home, Settings, Clock , BellIcon ,GroupIcon , FileLock } from "lucide-react";

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const [openMenu, setOpenMenu] = useState(null);
  const sidebarRef = useRef(null);

  const toggleMenu = (menu) => {
    setOpenMenu(openMenu === menu ? null : menu);
  };

   function getCookie(name) {
  if (typeof document === "undefined") return null;

  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length === 2) {
    return decodeURIComponent(parts.pop().split(";").shift());
  }

  return null;
}

  // Collapse/expand on hover
  useEffect(() => {
    const handleMouseMove = (event) => {
      if (sidebarRef.current) {
        const rect = sidebarRef.current.getBoundingClientRect();
        const inside =
          event.clientX >= rect.left &&
          event.clientX <= rect.right &&
          event.clientY >= rect.top &&
          event.clientY <= rect.bottom;

        setCollapsed(!inside);
      }
    };
    document.addEventListener("mousemove", handleMouseMove);
    return () => document.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <aside
  ref={sidebarRef}
  className={`transition-all duration-300 bg-gray-950 shadow-xl p-4 flex flex-col overflow-y-auto ${
    collapsed ? "w-20" : "w-64"
  }`}
>
  <nav className="space-y-2">

    <MenuItem icon={<Home size={20} className="text-white" />} label="Dashboard" link="/main_screen/dashboard_main" collapsed={collapsed} />

    <MenuItem icon={<BellIcon size={20} className="text-white" />} label="Send Message"  link="/main_screen/dashboard" collapsed={collapsed} />

    <MenuParent
      icon={<GroupIcon size={20} className="text-white" />}
      label="Group"
      collapsed={collapsed}
      isOpen={openMenu === "users"}
      onClick={() => toggleMenu("users")}
      submenu={[
        { name: "Create Group", link: "/main_screen/group/create_group" },
        { name: "Manage Group", link: "/main_screen/group/manage_group" },
      ]}
    />
    <MenuParent
      icon={<Clock size={20} className="text-white" />}
      label="Scheduler"
      collapsed={collapsed}
      isOpen={openMenu === "settings"}
      onClick={() => toggleMenu("settings")}
      submenu={[
        { name: "Create Schedule", link: "/main_screen/schedule/create_schedule" },
        { name: "Manage Schedule", link: "/main_screen/schedule/manage_schedule" },
        { name: "Custom Schedule", link: "/main_screen/schedule/custom_schedule" },
      ]}
    />
    <MenuParent
      icon={<FileLock size={20} className="text-white" />}
      label="Report"
      collapsed={collapsed}
      isOpen={openMenu === "report"}
      onClick={() => toggleMenu("report")}
      submenu={[
        { name: "Message Report", link: "/main_screen/report/message_report" },
        { name: "Report By MobileNumber", link: "/main_screen/report/specific_report" },
        { name: "Delivery Report", link: "/main_screen/report/delivery_report" },
         {name: "Failure Report", link: "/main_screen/report/failure_report" },
      ]}
    />

    { getCookie("logintype") == "pioneer" ? <MenuParent
      icon={<Clock size={20} className="text-white" />}
      label="User Management"
      collapsed={collapsed}
      isOpen={openMenu === "user_management"}
      onClick={() => toggleMenu("user_management")}
      submenu={[
        { name: "Create User", link: "/main_screen/manage_user/create_user" },
        { name: "Manage user", link: "/main_screen/manage_user/list_user" },
      ]}
    /> : "" }
  </nav>
</aside>

  );
}

function MenuItem({ icon, label, link, collapsed }) {
  return (
    <Link
  href={link}
  className="flex items-center w-full p-3 rounded-xl hover:bg-gray-800 hover:text-white transition-all text-white"
>
  {icon}
  {!collapsed && <span className="ml-3 text-sm font-medium">{label}</span>}
</Link>

  );
}


function MenuParent({ icon, label, collapsed, isOpen, onClick, submenu }) {


  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null; 

  
  return (
    <div>
      <button
        onClick={onClick}
        className="flex items-center justify-between w-full p-3 rounded-xl hover:bg-gray-800 transition-all text-white"
      >
        <div className="flex items-center">
          {icon} {/* Make sure icon has text-white class too */}
          {!collapsed && <span className="ml-3 text-sm font-medium">{label}</span>}
        </div>
        {!collapsed && (isOpen ? <ChevronDown size={18} className="text-white" /> : <ChevronRight size={18} className="text-white" />)}
      </button>

      {!collapsed && isOpen && (
        <div className="ml-9 mt-1 space-y-1">
          {submenu.map((item, index) => (
            <Link
              key={index}
              href={item.link}
              className="block text-sm p-2 rounded-lg hover:bg-gray-800 hover:text-white transition-colors text-white"
            >
              {item.name}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

