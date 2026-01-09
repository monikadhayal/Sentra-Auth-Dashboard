import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import { logout } from "../services/auth";
import toast from "react-hot-toast";

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  // Fetch user data from API
  const fetchUser = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await api.get("/users/1");
      setUser(response.data);
    } catch (err) {
      setError("Failed to fetch user data. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Fetch data on page load
  useEffect(() => {
    fetchUser();
  }, []);

  // Logout handler
  const handleLogout = () => {
    logout();
    toast.success("Logged out successfully");
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-xl mx-auto bg-white p-6 rounded shadow">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold">Dashboard</h2>
          <button onClick={handleLogout} className="bg-red-500 text-white px-3 py-1 rounded">
            Logout
          </button>
        </div>

        {/* Loading state */}
        {loading && <p className="text-gray-600">Loading user data...</p>}

        {/* Error state */}
        {error && (
          <div className="text-red-600">
            <p>{error}</p>
            <button onClick={fetchUser} className="mt-2 text-blue-600 underline">
              Retry
            </button>
          </div>
        )}

        {/* Success state */}
        {!loading && !error && user && (
          <div className="space-y-2">
            <p>
              <strong>Name:</strong> {user.name}
            </p>
            <p>
              <strong>Username:</strong> {user.username}
            </p>
            <p>
              <strong>Email:</strong> {user.email}
            </p>
            <p>
              <strong>City:</strong> {user.address.city}
            </p>
            <p>
              <strong>Company:</strong> {user.company.name}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
