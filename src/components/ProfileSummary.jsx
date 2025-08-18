// src/components/ProfileSummary.jsx
import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const getInitials = (name = "") => {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 0) return "U";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
};

function ProfileSummary({ compact = false }) {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const name = user?.name || "Unnamed User";
  const email = user?.email || "";
  const initials = getInitials(name);

  return (
    <div className={`flex items-center gap-3 ${compact ? "py-2" : ""}`}>
      {/* Avatar */}
      <div
        className={`flex items-center justify-center rounded-full w-14 h-14 ${
          compact ? "w-12 h-12 text-sm" : "text-base"
        } bg-green-100`}
        style={{ color: "#065f46" }}
        aria-hidden="true"
      >
        <span className="font-semibold">{initials}</span>
      </div>

      {/* Name / Email */}
      <div className="flex-1 min-w-0">
        <div className="font-semibold text-gray-900 break-words">{name}</div>
        {email && <div className="text-sm text-gray-500 truncate">{email}</div>}
      </div>

      {/* Quick view/edit */}
      {!compact && (
        <div className="ml-2">
          <button
            onClick={() => navigate(`/profile/${user?.id || user?._id || ""}`)}
            className="text-sm text-green-700 hover:underline"
          >
            View profile
          </button>
        </div>
      )}
    </div>
  );
}

export default ProfileSummary;
