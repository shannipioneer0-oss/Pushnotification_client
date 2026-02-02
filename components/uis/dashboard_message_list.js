import { dashboard_message_list_api } from "@/store/dashboard";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";



export default function DashboardMessageList({
  open,
  handle_message_listings,
  oncancelclick2
}) {
  

  const dispatch = useDispatch();
 const { dashboard_message_listings , total_message_count} = useSelector((state) => state.dashboard);

  const [data, setData] = useState([]);
  const [total, setTotal] = useState(1);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const limit = 10;
  let offset = 0;

  useEffect(() => {
    fetchData();
  }, [page, search]);

  const fetchData = async () => {

    const today = new Date();
    const d = String(today.getDate()).padStart(2, '0');
    const m = String(today.getMonth() + 1).padStart(2, '0');
    const y = today.getFullYear();

    offset = (page - 1) * limit;

    
    dispatch(dashboard_message_list_api({sent_date: `${d}/${m}/${y}` ,  query:search , limit:limit , offset:offset}));

  };

  const totalPages = Math.ceil(total_message_count / limit);


  
  const handle_message_listings_click = (row) => {

     handle_message_listings(row);

  }

  const onCancel = () => {
     oncancelclick2();
  }


  return (

        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="bg-white rounded-xl shadow-xl p-6 animate-fadeIn w-[1050px] max-h-[90vh]
    overflow-y-auto">

      
    <div className="p-0 bg-gray-50 w-[1000px] inline-block">
      <div className="max-w-6xl mx-auto bg-white shadow rounded-lg p-5">

        {/* Header */}
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold text-gray-700">
            Message Listings
          </h2>

          <input
            type="text"
            placeholder="Search samaj, app, title..."
            className="border rounded-lg px-4 py-2 w-72 focus:outline-none focus:ring-2 focus:ring-blue- text-black"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
          />
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-100 text-left text-sm text-gray-600">
                <th className="p-3">Community Logo</th>
                <th className="p-3">Samaj Name</th>
                <th className="p-3">Category</th>
                <th className="p-3">Title</th>
                <th className="p-3">Description</th>
                <th className="p-3">Send Type</th>
              </tr>
            </thead>
            <tbody>
              {dashboard_message_listings.length === 0 ? (
                <tr>
                  <td colSpan="3" className="text-center p-6 text-gray-400">
                    No records found
                  </td>
                </tr>
              ) : (
                dashboard_message_listings.map((row) => (
                  <tr
                    key={row.Id}
                    className="border-b hover:bg-gray-50 transition"
                    onClick={ () => handle_message_listings_click(row)}
                  >
                    <td className="p-3 font-sm text-gray-700">
                      {<img src={row.community_logo == "" ? null : row.community_logo} width={40} height={40}/>}
                    </td>
                    <td className="p-3 font-sm text-gray-700">
                      {row.samaj_name}
                    </td>
                    <td className="p-3 text-gray-600">
                      {row.category}
                    </td>
                    <td className="p-3 text-gray-600">
                      {row.title}
                    </td>
                    <td className="p-3 text-gray-600 max-w-[200px] truncate">
                      {row.description}
                    </td>
                    <td className="p-3 text-gray-600 max-w-[200px] truncate">
                      {row.msg_send_type}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex justify-between items-center mt-4">
          <p className="text-sm text-gray-500">
            Showing {(offset + 1)}–
            {Math.min(offset + limit, total)} of {total}
          </p>

          <div className="flex gap-2">
            <button
              disabled={page === 1}
              onClick={() => setPage(page - 1)}
              className="px-4 py-2 border rounded-lg disabled:opacity-40 hover:bg-gray-100 text-black"
            >
              Prev
            </button>
            <button
              disabled={page === totalPages}
              onClick={() => setPage(page + 1)}
              className="px-4 py-2 border rounded-lg disabled:opacity-40 hover:bg-gray-100 text-black"
            >
              Next
            </button>
          </div>
        </div>

      </div>
    </div>


     <div className="flex justify-end gap-3 mt-10">
          <button
            onClick={onCancel}
            className="px-4 py-2 rounded-lg border hover:bg-gray-100 text-black"
          >
            Cancel
          </button>
        </div>

    </div>
    </div>
  );




}