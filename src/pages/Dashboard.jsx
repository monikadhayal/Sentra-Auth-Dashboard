import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../services/api";
import { logout } from "../services/auth";
import Avatar from "../components/Avatar";

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const fetchUser = async () => {
    try {
      setLoading(true);
      setError("");
      const res = await api.get("/users/1");
      setUser(res.data);
    } catch (err) {
      setError("Unable to load user profile");
      toast.error("Failed to fetch user data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUser();
  }, []);

  const handleLogout = () => {
    logout();
    toast.success("Logged out");
    navigate("/");
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-900">Loading profile...</div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-3 bg-gray-100 dark:bg-gray-900">
        <p className="text-sm text-red-500">{error}</p>
        <button onClick={fetchUser} className="px-4 py-2 bg-indigo-600 text-white text-sm rounded-md">
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 p-6">
      <div className="max-w-3xl mx-auto bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-6 shadow-sm">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-lg font-semibold text-gray-800 dark:text-gray-100">User Profile</h1>
          <button onClick={handleLogout} className="text-sm text-indigo-400 hover:underline cursor-pointer">
            Logout
          </button>
        </div>

        {/* Profile */}
        <div className="flex items-center gap-4 mb-6">
          <Avatar name={user.name} />
          <div>
            <h2 className="text-base font-medium text-gray-800 dark:text-gray-100">{user.name}</h2>
            <p className="text-sm text-gray-500 dark:text-gray-400">@{user.username}</p>
            <p className="text-sm text-gray-500 dark:text-gray-400">{user.email}</p>
          </div>
        </div>

        {/* Sections */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
          <Section title="Contact">
            <Info label="Phone" value={user.phone} />
            <Info label="Website" value={user.website} />
          </Section>

          <Section title="Company">
            <Info label="Name" value={user.company.name} />
            <Info label="Business" value={user.company.bs} />
          </Section>

          <Section title="Address">
            <Info label="Location" value={`${user.address.street}, ${user.address.city}`} />
            <Info label="Zipcode" value={user.address.zipcode} />
            <Info label="Geo" value={`${user.address.geo.lat}, ${user.address.geo.lng}`} />
          </Section>
        </div>
      </div>
    </div>
  );
}

/* Reusable Components */

function Info({ label, value }) {
  return (
    <div>
      <p className="text-gray-500 dark:text-gray-400">{label}</p>
      <p className="text-gray-800 dark:text-gray-100">{value}</p>
    </div>
  );
}

function Section({ title, children }) {
  return (
    <div>
      <h3 className="text-sm font-medium text-gray-600 dark:text-gray-300 mb-2">{title}</h3>
      <div className="space-y-2">{children}</div>
    </div>
  );
}