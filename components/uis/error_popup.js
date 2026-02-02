


export default function ErrorPopup({ open, onCloseError, error_meaning , error_trouble_shoot , reasonTitle}) {
 

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
  <div className="bg-white w-[90%] sm:w-[800px] lg:w-[950px]
                  max-h-[90vh] overflow-y-auto
                  rounded-2xl shadow-xl p-6 animate-fadeIn">


        {/* Header */}

        <h2 className="text-red-700 font-semibold text-lg mb-2">
    {reasonTitle}
  </h2>

        <div className="bg-red-50 border border-red-200 rounded-xl p-5">
  <h3 className="text-red-700 font-semibold text-lg mb-2">
    ❌ Error Meaning
  </h3>

  <div className="text-gray-800 mb-4" 
  dangerouslySetInnerHTML={{ __html: error_meaning }}>
    
  </div>

  <h3 className="text-gray-700 font-large mb-2 text-lg text-green-800 font-semibold">
    🔧 Troubleshooting Steps
  </h3>

  <div className="list-disc list-inside space-y-1 text-lg text-gray-700"
  dangerouslySetInnerHTML={{__html: error_trouble_shoot}}>
    
  </div>
</div>

        {/* Actions */}
        <div className="flex justify-end gap-3 mt-5">
          <button
            onClick={onCloseError}
            className="px-4 py-2 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-700"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
}
