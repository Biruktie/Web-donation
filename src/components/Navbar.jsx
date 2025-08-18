// src/components/Navbar.jsx
import { Link, useNavigate } from "react-router-dom";
import { FaUserCircle } from "react-icons/fa";
import { useState } from "react";
import ProfileDrawer from "./ProfileDrawer";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import ProfileSummary from "./ProfileSummary";

export default function Navbar() {
  const { isLoggedIn, user, logout } = useContext(AuthContext);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout(); // Uses AuthContext's logout
    setDrawerOpen(false);
    navigate("/login");
  };

  // Define nav links
  let navLinks = [
    { to: "/", label: "Home" },
    { to: "/ngos", label: "NGOs" },
    { to: "/about", label: "About" },
  ];

  if (!isLoggedIn) {
    navLinks.push({ to: "/login", label: "Login" });
    navLinks.push({ to: "/register", label: "Register" });
  }

  // Helper to get normalized id
  const userId = user?.id || user?._id || user?.userId;

  return (
    <nav className="bg-white px-8 pt-4 flex justify-between items-center border-b-2 border-green-300 relative">
      <Link to="/" className="text-xl font-bold text-green-700">
        Ethiopian NGO Digital Donations
      </Link>

      <div className="flex gap-2 items-center">
        {navLinks.map((link) => (
          <Link
            key={link.to}
            to={link.to}
            className={`px-5 py-2 font-medium text-green-700 hover:bg-green-50 rounded transition`}
          >
            {link.label}
          </Link>
        ))}

        {isLoggedIn && (
          <>
            <div className="ml-4 flex items-center">
              <FaUserCircle
                className="text-3xl text-green-700 hover:text-green-500 cursor-pointer"
                title="Profile"
                onClick={() => setDrawerOpen(true)}
              />
            </div>

            {/* Profile drawer */}
            <ProfileDrawer
              open={drawerOpen}
              onClose={() => setDrawerOpen(false)}
            >
              {/* optional children if ProfileDrawer supports it */}
            </ProfileDrawer>
          </>
        )}
      </div>
    </nav>
  );
}
