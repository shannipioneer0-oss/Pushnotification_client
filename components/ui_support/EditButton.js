"use client";

import CronScheduler from "../uis/cron_ui";

export default function EditButton({
  open,
  onOk,
  onCancel,
  handle_date_time
}) {
  if (!open) return null;

  const handleDateTime = (datetime) =>{

    handle_date_time(datetime);
   
  }


  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="bg-white rounded-xl shadow-xl w-[450px] p-6 animate-fadeIn">
       

       <CronScheduler  handledatetime={handleDateTime}/>

        <div className="flex justify-end gap-3 mt-10">
          <button
            onClick={onCancel}
            className="px-4 py-2 rounded-lg border hover:bg-gray-100 text-black"
          >
            Cancel
          </button>

          <button
            onClick={onOk}
            className="px-4 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700"
          >
            Update
          </button>
        </div>
      </div>
    </div>
  );
}
