// src/components/ProfileDrawer.jsx
import { useEffect } from "react";
import { createPortal } from "react-dom";
import { Link } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import ProfileSummary from "./ProfileSummary";

export default function ProfileDrawer({ open, onClose }) {
  const { user, logout } = useContext(AuthContext);
  const userId = user?.id || user?._id || user?.userId;

  // Close drawer on ESC
  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === "Escape") onClose();
    }
    if (open) {
      document.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return createPortal(
    <>
      {/* overlay */}
      <div
        className="fixed inset-0 bg-black bg-opacity-40 z-40"
        onClick={onClose}
      ></div>

      {/* drawer */}
      <div
        className="fixed top-0 right-0 w-80 max-w-[90vw] h-full bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-in-out"
        style={{ transform: open ? "translateX(0)" : "translateX(100%)" }}
      >
        {/* Header */}
        <div className="p-4 border-b border-gray-200 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-green-700">Profile</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 text-xl"
          >
            ✕
          </button>
        </div>

        {/* Profile summary */}
        <div className="p-4 border-b border-gray-100">
          <ProfileSummary />
        </div>

        {/* Links */}
        <div className="flex flex-col gap-2 p-4">
          {user?.role === "donor" && (
            <Link
              to="/donor-dashboard"
              onClick={onClose}
              className="px-4 py-2 rounded-lg hover:bg-green-50 text-green-700"
            >
              Dashboard
            </Link>
          )}
          {user?.role === "ngo" && (
            <Link
              to={`/ngo-dashboard/${userId}`}
              onClick={onClose}
              className="px-4 py-2 rounded-lg hover:bg-green-50 text-green-700"
            >
              Dashboard
            </Link>
          )}

          <Link
            to={`/profile/${userId || ""}`}
            onClick={onClose}
            className="px-4 py-2 rounded-lg hover:bg-green-50 text-green-700"
          >
            Edit Profile
          </Link>

          <button
            onClick={() => {
              logout();
              onClose();
            }}
            className="px-4 py-2 rounded-lg hover:bg-red-50 text-red-600 text-left"
          >
            Logout
          </button>
        </div>
      </div>
    </>,
    document.body
  );
}
