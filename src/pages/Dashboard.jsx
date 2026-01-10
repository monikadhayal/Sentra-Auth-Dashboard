import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../services/api";
import { logout } from "../services/auth";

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
    return <div className="min-h-screen flex items-center justify-center text-gray-500">Loading profile...</div>;
  }

  if (error) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-3">
        <p className="text-sm text-red-600">{error}</p>
        <button onClick={fetchUser} className="px-4 py-2 bg-indigo-600 text-white text-sm rounded-md">
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-3xl mx-auto bg-white border rounded-lg p-6">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-lg font-semibold text-gray-800">User Profile</h1>
          <button onClick={handleLogout} className="text-sm text-indigo-600 hover:underline">
            Logout
          </button>
        </div>

        {/* Profile Section */}
        <div className="flex items-center gap-4 mb-6">
          <Avatar name={user.name} />
          <div>
            <h2 className="text-base font-medium text-gray-800">{user.name}</h2>
            <p className="text-sm text-gray-500">@{user.username}</p>
            <p className="text-sm text-gray-500">{user.email}</p>
          </div>
        </div>

        {/* Info Sections */}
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
      <p className="text-gray-500">{label}</p>
      <p className="text-gray-800">{value}</p>
    </div>
  );
}

function Section({ title, children }) {
  return (
    <div>
      <h3 className="text-sm font-medium text-gray-600 mb-2">{title}</h3>
      <div className="space-y-2">{children}</div>
    </div>
  );
}

function Avatar({ name }) {
  const initial = name?.charAt(0).toUpperCase();

  return <div className="h-12 w-12 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-medium">{initial}</div>;
}