// src/pages/Register.jsx
import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [alreadyRegisteredMsg, setAlreadyRegisteredMsg] = useState("");
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setAlreadyRegisteredMsg("");

    try {
      const res = await axios.post("http://localhost:3000/api/auth/register", {
        name,
        email,
        password,
      });

      const data = res.data;

      // Prefer backend user object; fall back to userId
      const returnedUser =
        data.user ||
        (data.userId ? { id: data.userId, name, email, role: "donor" } : null);
      const returnedToken = data.token || null;

      // If we got a user and token, log them in via context
      if (returnedUser && returnedToken) {
        // normalize id field to `id`
        const normalizedUser = {
          id: returnedUser.id || returnedUser._id || returnedUser.userId,
          name: returnedUser.name || name,
          email: returnedUser.email || email,
          role: returnedUser.role || "donor",
        };
        login(normalizedUser, returnedToken);

        // navigate to appropriate dashboard
        if (normalizedUser.role === "ngo") {
          navigate(`/ngo-dashboard/${normalizedUser.id}`);
        } else {
          navigate(`/donor-dashboard/${normalizedUser.id}`);
        }
        return;
      }

      // If backend didn't return token/user but returned userId, navigate using that
      if (data.userId) {
        navigate(`/donor-dashboard/${data.userId}`);
        return;
      }

      // Fallback success behavior: navigate to donor dashboard root
      navigate("/donor-dashboard");
    } catch (err) {
      const serverMessage = err.response?.data?.message || "";

      // If email already registered -> show inline login instead UI
      if (serverMessage && serverMessage.toLowerCase().includes("already")) {
        setAlreadyRegisteredMsg(serverMessage);
        return;
      }

      // general errors
      setError(serverMessage || "Registration failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-100 to-white">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-lg shadow-md w-full max-w-md"
      >
        <h2 className="text-2xl font-bold mb-6 text-green-700 text-center">
          Register
        </h2>

        {error && <div className="mb-4 text-red-600 text-center">{error}</div>}

        <div className="mb-4">
          <label className="block mb-2 text-gray-700">Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
            required
          />
        </div>

        <div className="mb-4">
          <label className="block mb-2 text-gray-700">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
            required
          />
        </div>

        <div className="mb-6">
          <label className="block mb-2 text-gray-700">Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
            required
          />
        </div>

        {/* If email already registered - show custom inline UI (text + login button side-by-side) */}
        {alreadyRegisteredMsg ? (
          <div className="w-full flex flex-col items-center mb-4">
            <div className="mb-2 text-red-600 text-center w-full font-medium">
              {alreadyRegisteredMsg}
            </div>
            <div className="w-full flex flex-row items-center gap-2 justify-center">
              <span className="text-green-700 font-medium">Login instead?</span>
              <button
                type="button"
                className="bg-green-700 text-white py-2 px-4 rounded-lg font-semibold hover:bg-green-500 transition shadow-md"
                onClick={() => navigate("/login")}
              >
                Login
              </button>
            </div>
          </div>
        ) : (
          <button
            type="submit"
            className="w-full bg-green-700 text-white py-2 rounded-lg font-semibold hover:bg-green-500 transition mb-4"
          >
            Register
          </button>
        )}

        {/* Register as NGO button (hidden while alreadyRegisteredMsg is shown to avoid duplicate login prompts) */}
        {!alreadyRegisteredMsg && (
          <div className="text-center mt-2">
            <span className="text-gray-700 mr-2">Are you an NGO?</span>
            <button
              type="button"
              className="text-green-700 font-semibold hover:underline"
              onClick={() => navigate("/ngo-register")}
            >
              Register as NGO
            </button>
          </div>
        )}
      </form>
    </div>
  );
};

export default Register;
