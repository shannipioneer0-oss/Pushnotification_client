"use client";
import Select from "@/components/ui_support/Select";
import StatusBadge from "@/components/ui_support/StatusBadge";
import { signup_list } from "@/store/user_create";
import { Edit } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

const LIMIT = 10;

export default function SignupList() {


  const [data, setData] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [totalPages, settotalPages] = useState(1);

  const [filters, setFilters] = useState({
    search: "",
    status_user: "all",
    logintype: "all",
    notification_status: "all",
  });


   const { user_list , loading_create, error_create } = useSelector((state) => state.user_create);

  useEffect(() => {
    fetchData();
  }, [page, filters]);
  


  

  const dispatch = useDispatch();

  const fetchData = async () => {

    dispatch(signup_list({search:filters.search , status_user:filters.status_user ,logintype:filters.logintype , notification_status :filters.notification_status, limit:LIMIT ,offset:(page - 1) * LIMIT}));
   
  };

    const router = useRouter();


  const editclick = (row) => {

    router.push(`/main_screen/manage_user/create_user?data=`+encodeURIComponent(JSON.stringify(row)));

  }
  

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <div className="bg-white rounded-xl shadow p-6 space-y-6">

        {/* FILTERS */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <input
            placeholder="Search username / email / mobile / app"
            className="border px-4 py-2 rounded-lg text-black"
            value={filters.search}
            onChange={(e) =>
              setFilters({ ...filters, search: e.target.value })
            }
          />

          <Select
            value={filters.status_user}
            onChange={(v) => setFilters({ ...filters, status_user: v })}
            options={["all", "active", "inactive"]}
          />

          <Select
            value={filters.logintype}
            onChange={(v) => setFilters({ ...filters, logintype: v })}
            options={["all", "pioneer", "app"]}
          />

          <Select
            value={filters.notification_status}
            onChange={(v) =>
              setFilters({ ...filters, notification_status: v })
            }
            options={["all", "1", "0"]}
          />
        </div>

        {/* TABLE */}
        <div className="overflow-auto">
          <table className="w-full border-collapse text-sm">
            <thead className="bg-gray-50 text-black">
              <tr>
                {["Username", "Email", "Mobile", "Password"  ,"App", "Status", "LoginType" , "Update"].map(
                  (h) => (
                    <th key={h} className="p-3 text-left font-semibold">
                      {h}
                    </th>
                  )
                )}
              </tr>
            </thead>
            <tbody>
              {user_list[0] && user_list[0].map((row) => (
                <tr key={row.Id} className="border-t hover:bg-gray-50">
                  <td className="p-3 text-black">{row.username}</td>
                  <td className="p-3 text-black">{row.email}</td>
                  <td className="p-3 text-black">{row.mobile}</td>
                   <td className="p-3 text-black">{row.password}</td>
                  <td className="p-3 text-black">{row.appName == "" ?  row.logintype : row.appName}</td>
                  <td className="p-3 text-black">
                    <StatusBadge value={row.status_user} />
                  </td>
                  <td className="p-3 text-black">{row.logintype}</td>
                  <td className="p-3 text-black"><Edit  color="black" onClick={() => editclick(row)}/></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* PAGINATION */}
        <div className="flex justify-between items-center">
          {user_list[1] != undefined ? <span className="text-sm text-gray-600">
            Page {page} of {Math.ceil(user_list[1][0].total / LIMIT)}
          </span>
           : "" }

          <div className="flex gap-2">
            <button
              disabled={page === 1}
              onClick={() => setPage(page - 1)}
              className="px-3 py-1 border rounded"
            >
              Prev
            </button>
            <button
              disabled={page === totalPages}
              onClick={() => setPage(page + 1)}
              className="px-3 py-1 border rounded"
            >
              Next
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
