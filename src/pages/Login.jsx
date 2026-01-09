import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "../services/auth";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (email === "admin" && password === "admin") {
      login();
      navigate("/dashboard");
    } else {
      setError("Invalid credentials. Use admin / admin");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow w-80">
        <h2 className="text-xl font-bold mb-4">Login</h2>

        <div className="mb-2 text-sm bg-gray-50 p-2 rounded">
          <p>
            <b>Test Credentials</b>
          </p>
          <p>Email: admin</p>
          <p>Password: admin</p>
        </div>

        <input className="border w-full p-2 mb-2" placeholder="Email" onChange={(e) => setEmail(e.target.value)} />

        <input className="border w-full p-2 mb-2" type="password" placeholder="Password" onChange={(e) => setPassword(e.target.value)} />

        {error && <p className="text-red-500 text-sm">{error}</p>}

        <button className="w-full bg-blue-600 text-white py-2 mt-2">Login</button>
      </form>
    </div>
  );
}
