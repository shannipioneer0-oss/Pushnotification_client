"use client";

import { motion, AnimatePresence } from "framer-motion";

export default function ValidationPopup2({
  open = false,
  title ,
  message,
  onConfirm = () => {},
  onCancel = () => {},
}) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-[999]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="bg-white dark:bg-gray-900 rounded-xl shadow-xl w-[90%] max-w-md p-6"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
          >
            {/* Title */}
            <h2 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">
              {title}
            </h2>

            {/* Message */}
            <h3 className="text-gray-600 dark:text-gray-300 mb-6">
              {message}
            </h3>

            {/* Buttons */}
            <div className="flex justify-end gap-3">
              
              <button
                onClick={onConfirm}
                className="px-4 py-2 rounded-lg bg-blue-600 text-white 
                          hover:bg-blue-700"
              >
                Ok
              </button>

               <button
                onClick={onCancel}
                className="px-4 py-2 rounded-lg bg-blue-600 text-white 
                          hover:bg-blue-700"
              >
                Cancel
              </button>
              
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
