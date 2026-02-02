"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

export default function Loader({ visible = false }) {
  const [portalRoot, setPortalRoot] = useState(null);

  useEffect(() => {
    let root = document.getElementById("loader-root");

    if (!root) {
      root = document.createElement("div");
      root.id = "loader-root";
      document.body.appendChild(root);
    }

    setPortalRoot(root);
  }, []);

  if (!visible || !portalRoot) return null;

  return createPortal(
    <div className="loader-overlay" role="status" aria-live="polite">
      <div className="loader-backdrop" />
      <div className="loader-content">
        <div className="spinner" />
      </div>

      <style jsx>{`
        .loader-overlay {
          position: fixed;
          inset: 0;
          z-index: 9999;
        }

        .loader-backdrop {
          position: absolute;
          inset: 0;
          background: rgba(0, 0, 0, 0.35);
          backdrop-filter: blur(2px);
        }

        .loader-content {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
          border-radius: 12px;
        }

        .spinner {
          width: 56px;
          height: 56px;
          border-radius: 50%;
          border: 6px solid rgba(255, 255, 255, 0.2);
          border-top-color: #ffffff;
          animation: spin 0.8s linear infinite;
        }

        @keyframes spin {
          to {
            transform: rotate(360deg);
          }
        }

        @media (max-width: 480px) {
          .spinner {
            width: 44px;
            height: 44px;
            border-width: 5px;
          }
        }
      `}</style>
    </div>,
    portalRoot
  );
}
