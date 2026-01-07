import { motion } from "framer-motion";

export default function Navbar({ username, onLogout }) {
  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      className="w-screen bg-gray-900 text-white overflow-hidden"
    >
      {/* Full-width background; centered inner container */}
      <div className="w-full max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <h1 className="text-xl font-bold tracking-wide">
          JWT Dashboard
        </h1>

        <div className="flex items-center gap-4">
          <span className="text-gray-300">
            {username}
          </span>

          <button
            onClick={onLogout}
            className="
              bg-red-500 hover:bg-red-600 
              px-4 py-2 rounded-lg text-sm
            "
          >
            Logout
          </button>
        </div>
      </div>
    </motion.nav>
  );
}
