import axios from "axios";
import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { UserContext } from "../../../context/NewContext";
import Navbar from "../pages/Navbar"; // ✅ Import Navbar
import toast from "react-hot-toast";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const navigate = useNavigate();
  const { updateUser } = useContext(UserContext);

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:3000/api/auth/login", {
        email,
        password,
      });

      if (res.data.success) {
        localStorage.setItem("token", res.data.jwtToken);
        localStorage.setItem("userId", res.data.userId);

        const userData = {
          email: res.data.email,
          name: res.data.name,
          token: res.data.jwtToken,
        };
        updateUser(userData);
        alert("WELCOME TO OPAYEEEVERSE");
        // toast.success("WELCOME TO OPAYEEEVERSE");


        navigate("/home");
      } else {
        setErrorMsg(res.data.msg);
        alert(res.data.msg);
      }
    } catch (error) {
      setErrorMsg(
        error.response?.data?.msg || "Server error. Please try again."
      );
    }
  };

  return (
    <div
      className="min-h-screen bg-gray-900 bg-opacity-90 flex flex-col bg-cover bg-center"
      style={{ backgroundImage: "url('/industrial-bg.jpg')" }}
    >
      {/* NAVBAR */}
      <div className="w-full fixed top-0 left-0 z-50">
        <Navbar />
      </div>

      {/* LOGIN CARD */}
      <div className="flex flex-1 items-center justify-center pt-24 px-6">
        <div className="bg-gray-800 bg-opacity-80 p-8 rounded-lg shadow-lg w-full max-w-md text-white">
          <h1 className="text-3xl font-bold mb-2 text-red-600">The Index</h1>
          <p className="mb-6 text-sm text-gray-300">Quantifying the Struggle</p>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full mt-1 p-2 bg-gray-800 border border-gray-700 rounded text-white"
                placeholder="comrade@example.com"
                required
              />
            </div>

            <div>
              <label className="block text-sm">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full mt-1 p-2 bg-gray-800 border border-gray-700 rounded text-white"
                placeholder="Enter your password"
                required
              />
            </div>

            <div className="flex items-center justify-between text-sm text-gray-400">
              <label className="flex items-center">
                <input type="checkbox" className="mr-2" /> Remember me
              </label>
              <a href="/forgot-password" className="hover:text-red-500">
                Forgot Password?
              </a>
            </div>

            {errorMsg && <p className="text-red-500 text-sm">{errorMsg}</p>}

            <button
              type="submit"
              className="w-full bg-red-600 cursor-pointer hover:bg-red-700 py-2 rounded font-semibold"
            >
              Sign In
            </button>
          </form>

          <p className="mt-4 text-sm text-gray-400">
            Don’t have an account?{" "}
            <a href="/register" className="text-red-500 hover:underline">
              Register now
            </a>
          </p>

          <div className="mt-6 text-xs text-gray-500 space-x-4 text-center">
            <a href="/about" className="hover:underline">
              About the Project
            </a>
            <a href="/collective" className="hover:underline">
              Mentioned Collective
            </a>
          </div>

          <p className="mt-2 text-xs text-gray-500 text-center">
            Having trouble?{" "}
            <a href="/support" className="text-red-500 hover:underline">
              Contact our support collective
            </a>
            .
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;