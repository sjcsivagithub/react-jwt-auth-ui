import { useEffect, useState } from "react";
import api from "../services/api";
import Navbar from "../components/Navbar";

export default function Dashboard() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    api.get("/auth/profile").then((res) => setUser(res.data.user));
  }, []);

  const logout = () => {
    localStorage.removeItem("token");
    window.location.href = "/";
  };

  return (
    <>
      {user && <Navbar username={user.username} onLogout={logout} />}
      <div className="bg-gray-100 min-h-screen w-screen overflow-hidden">
        <div className="w-full max-w-7xl mx-auto px-6 py-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
      <div className="bg-white rounded-xl shadow p-6">
        <h3 className="font-semibold text-lg mb-2">Analytics</h3>
        <p className="text-gray-500">User activity overview</p>
      </div>

      <div className="bg-white rounded-xl shadow p-6">
        <h3 className="font-semibold text-lg mb-2">Users</h3>
        <p className="text-gray-500">Manage registered users</p>
      </div>

      <div className="bg-white rounded-xl shadow p-6">
        <h3 className="font-semibold text-lg mb-2">Settings</h3>
        <p className="text-gray-500">Application preferences</p>
      </div>
          </div>
        </div>
      </div>

    </>
  );
}
