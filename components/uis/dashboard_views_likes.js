import { dashboard_message_list_api, get_likes, get_views } from "@/store/dashboard";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";



export default function DashboardViewsLikes({
  open,
  msgId,
  type,
  oncancelclick6,
}) {

    const dispatch = useDispatch();
 const { msg_views_list , msg_likes_list} = useSelector((state) => state.dashboard);


  const [search, setSearch] = useState("");
  const [page, setPage2] = useState(1);
      const [paginatedData2, setPaginatedData] = useState([]);
      const [IndexLabel, setIndexLabel] = useState("");
  

  const limit = 10;
  let offset = 0;

     const [total_pages, setTotalPages] = useState(1);
       const ITEMS_PER_PAGE = 10;
    const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {

   if(type == 1){
      dispatch(get_views({msgId:msgId}));
   }else{
      dispatch(get_likes({msgId:msgId}));
   }

  }, [search]);


   const onCancel = () => {
     oncancelclick6();
  }


   useEffect(()=>{
  
    
    console.log(msg_views_list);
          
     if(type == 1 && msg_views_list.length > 0){


      

   const filteredData = msg_views_list.filter(item =>
  item.membername.toLowerCase().includes(search.toLowerCase()) ||
  item.surname.toLowerCase().includes(search.toLowerCase()) ||
  item.location.toLowerCase().includes(search.toLowerCase())
);

const totalPages = Math.ceil(filteredData.length / ITEMS_PER_PAGE);

const paginatedData = filteredData.slice(
  (currentPage - 1) * ITEMS_PER_PAGE,
  currentPage * ITEMS_PER_PAGE
);

setIndexLabel("Message Views List");
setTotalPages(totalPages);
setPaginatedData(paginatedData);


    }else if(type == 2 && msg_likes_list.length > 0){

const totalPages = Math.ceil(msg_views_list.length / ITEMS_PER_PAGE);
         
  
          setIndexLabel("Message Likes List");
          
  
    const paginatedData = msg_likes_list.filter(item => (item.membername.includes(search) || item.surname.toLowerCase().includes(search.toLowerCase()) 
|| item.location.toLowerCase().includes(search.toLowerCase()) )).slice(
      (currentPage - 1) * ITEMS_PER_PAGE,
      currentPage * ITEMS_PER_PAGE
    );
  
    if(search == ""){
       setTotalPages( totalPages);
    }else{
      setTotalPages(Math.ceil(paginatedData.length / ITEMS_PER_PAGE));
    }
       
        setPaginatedData(paginatedData);

    }
  
        },[ currentPage ,search ,msg_views_list ,msg_likes_list] );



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



 const setPage = (item) => {
   console.log(item);
   setCurrentPage(item)
  }



  return (
  
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="bg-white rounded-xl shadow-xl p-6 animate-fadeIn w-[1050px] max-h-[90vh]
    overflow-y-auto">
  
  <div>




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
              setPage2(1);
            }}
          />

  
    <table className="min-w-full border-collapse">
      <thead className="bg-gray-100">
        <tr>
          <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 border-b">
            Profile Image
          </th>
          <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 border-b">
            MemberName
          </th>
          <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 border-b">
            Location
          </th>
           <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 border-b">
             Native
          </th>

          <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 border-b">
            Date time
          </th>
          
        </tr>
      </thead>

      <tbody>
        { paginatedData2 && paginatedData2.map((item) => (
          <tr
            key={item.Id}
            className="hover:bg-gray-50 transition"
          >
            <td className="px-4 py-3 text-sm text-gray-800 border-b">
              {<img src={item.profileImage} width={50} height={50} />}
            </td>

            <td className="px-4 py-3 text-sm text-gray-800 border-b">
              {item.membername+" "+item.surname}
            </td>

             <td className="px-4 py-3 text-sm text-gray-800 border-b">
              {item.location}
            </td>

             <td className="px-4 py-3 text-sm text-gray-800 border-b">
              {item.native}
            </td>

             <td className="px-4 py-3 text-sm text-gray-800 border-b">
              {item.date_time}
            </td>

 
          </tr>
        ))}
      </tbody>
    </table>
  
</div>


      {/* PAGINATION */}
      <Pagination
        currentPage={currentPage}
        totalPages={total_pages}
        onPageChange={setPage}
      />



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