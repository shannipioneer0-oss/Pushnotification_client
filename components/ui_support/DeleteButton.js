


// components/DeleteButton.jsx
"use client";
import { useEffect } from "react";

export default function DeleteButton({ onDelete, open, onClose }) {
  useEffect(() => {
    // lock scrolling while modal open
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  useEffect(() => {
    // optional: close on ESC
    function onKey(e) {
      if (e.key === "Escape" && open) onClose?.();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="modal-backdrop"
      style={{
        position: "fixed",
        inset: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 9999,
        background: "rgba(0,0,0,0.5)",
      }}
      onClick={onClose} // click outside to close
    >
      <div
        className="modal-box"
        style={{
          minWidth: 320,
          background: "#fff",
          padding: 20,
          borderRadius: 8,
          boxShadow: "0 8px 24px rgba(0,0,0,0.2)",
        }}
        onClick={(e) => e.stopPropagation()} // prevent backdrop click
      >
        <p style={{ marginBottom: 16 , color:"black"}}>Are you sure you want to delete?</p>

        <div style={{ display: "flex", gap: 8, justifyContent: "flex-end" }}>
          <button
            onClick={() => {
              onClose?.();
            }}
            type="button"
            style={{color:"black"}}
          >
            Cancel
          </button>

          <button
            onClick={() => {
              onDelete?.();
              onClose?.();
            }}
            type="button"
            style={{color:"black"}}
          >
            OK
          </button>
        </div>
      </div>
    </div>
  );
}
