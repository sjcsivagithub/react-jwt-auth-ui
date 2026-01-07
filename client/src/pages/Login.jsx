import { motion } from "framer-motion";
import { useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    if (!email || !password) {
      alert("Please enter email and password");
      return;
    }

    console.log("Attempting login with:", { email, password });

    try {
      const res = await api.post("/auth/login", { email, password });
      localStorage.setItem("token", res.data.token);
      navigate("/dashboard");
    } catch (err) {
      console.error("Login error:", err);
      if (err.response) console.error("Server response:", err.response.status, err.response.data);
      alert(err.response?.data?.message || err.message || "Login failed");
    }
  };

return (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    className="min-h-screen w-screen flex items-center justify-center bg-gradient-to-r from-indigo-500 to-purple-600 px-4 py-8"
  >
    <div className="w-full max-w-md sm:max-w-xl mx-auto">
      <div className="bg-white rounded-2xl shadow-2xl p-6 sm:p-10 flex flex-col justify-center">
        <h2 className="text-2xl sm:text-3xl font-bold text-center mb-6 sm:mb-8 text-gray-800">
          Welcome Back
        </h2>

        <div className="space-y-4 sm:space-y-6">
          <input
            className="w-full border border-gray-300 p-3 sm:p-3.5 rounded-lg text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-indigo-500"
            placeholder="Email"
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            className="w-full border border-gray-300 p-3 sm:p-3.5 rounded-lg text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-indigo-500"
            placeholder="Password"
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.98 }}
          className="w-full mt-6 sm:mt-8 bg-indigo-600 hover:bg-indigo-700 text-white py-3 sm:py-3.5 rounded-lg font-semibold"
          onClick={handleLogin}
        >
          Login
        </motion.button>
      </div>
    </div>
  </motion.div>
);

}
