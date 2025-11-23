import { useContext, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { UserContext } from "../../../context/NewContext";
import Navbar from "../pages/Navbar";
import toast from "react-hot-toast";

function Register() {
  const navigate = useNavigate();
  const { updateUser } = useContext(UserContext);

  const [data, setData] = useState({
    name: "",
    email: "",
    password: "",
    mobile: "",
    gender: "",
    age: "",
    accept: false,
  });

  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");

    try {
      const res = await axios.post("http://localhost:3000/api/auth/register", data);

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
        // alert(res.data.msg);
        navigate("/home");
      } else {
        setErrorMsg(res.data.msg);
        alert(res.data.msg);
      }
    } catch (err) {
      setErrorMsg(err.response?.data?.msg || "Something went wrong");
    }
  };

  return (
    <div className="h-screen w-full bg-gray-900 text-white font-sans relative overflow-hidden flex flex-col">
      {/* NAVBAR */}
      <div className="w-full fixed top-0 left-0 z-50">
        <Navbar />
      </div>

      {/* CENTERED REGISTER CARD */}
      <div className="flex flex-1 items-center justify-center px-6 pt-10">
        <div className="w-full max-w-3xl bg-gray-800 rounded-lg shadow-lg p-10">
          <h2 className="text-3xl font-bold mb-1">Create Your Account</h2>

          <p className="mb-6 text-gray-300">
            Already have an account?{" "}
            <a href="/login">
              <span className="text-red-500 cursor-pointer hover:underline">Log In</span>
            </a>
          </p>

          <form onSubmit={handleSubmit} className="space-y-3">
            {/* FULL NAME */}
            <div>
              <label className="block mb-1 text-sm text-gray-300">Full Name</label>
              <input
                type="text"
                name="name"
                value={data.name}
                onChange={handleChange}
                placeholder="Enter your full name"
                className="w-full p-3 bg-transparent border border-gray-600 rounded text-white"
                required
              />
            </div>

            {/* EMAIL */}
            <div>
              <label className="block mb-1 text-sm text-gray-300">Email Address</label>
              <input
                type="email"
                name="email"
                value={data.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className="w-full p-3 bg-transparent border border-gray-600 rounded text-white"
                required
              />
            </div>

            {/* PASSWORD */}
            <div>
              <label className="block mb-1 text-sm text-gray-300">Password</label>
              <input
                type="password"
                name="password"
                value={data.password}
                onChange={handleChange}
                placeholder="Enter your password"
                className="w-full p-3 bg-transparent border border-gray-600 rounded text-white"
                required
              />
            </div>

            {/* MOBILE */}
            <div>
              <label className="block mb-1 text-sm text-gray-300">Mobile Number</label>
              <input
                type="tel"
                name="mobile"
                value={data.mobile}
                onChange={handleChange}
                placeholder="+1 555-123-4567"
                className="w-full p-3 bg-transparent border border-gray-600 rounded text-white"
              />
            </div>

            {/* GENDER + AGE */}
            <div className="flex space-x-4">
              <div className="w-1/2">
                <label className="block mb-1 text-sm text-gray-300">Gender</label>
                <select
                  name="gender"
                  value={data.gender}
                  onChange={handleChange}
                  className="w-full p-3 bg-transparent border border-gray-600 rounded text-white"
                  required
                >
                  <option className="bg-gray-600" value="">Select</option>
                  <option className="bg-gray-600" value="Male">Male</option>
                  <option className="bg-gray-600" value="Female">Female</option>
                  <option className="bg-gray-600" value="Others">Others</option>
                </select>
              </div>

              <div className="w-1/2">
                <label className="block mb-1 text-sm text-gray-300">Age</label>
                <input
                  type="number"
                  name="age"
                  value={data.age}
                  onChange={handleChange}
                  placeholder="Age"
                  min="1"
                  className="w-full p-3 bg-transparent border border-gray-600 rounded text-white"
                  required
                />
              </div>
            </div>

            {/* ACCEPT TERMS */}
            <div className="flex items-start space-x-3 mt-2">
              <input
                type="checkbox"
                name="accept"
                checked={data.accept}
                onChange={handleChange}
                className="mt-1"
                required
              />
              <p className="text-sm text-gray-300">
                By creating an account, you agree to our{" "}
                <span className="text-red-500 underline cursor-pointer">Terms of Service</span> and{" "}
                <span className="text-red-500 underline cursor-pointer">Privacy Policy</span>.
              </p>
            </div>

            {/* SUBMIT */}
            <button
              type="submit"
              className="w-full cursor-pointer bg-red-600 hover:bg-red-700 text-white font-semibold py-3 rounded-lg mt-3"
            >
              Create Account
            </button>

            {/* ERROR MESSAGE */}
            {errorMsg && <p className="text-red-500 text-sm mt-2">{errorMsg}</p>}

            {/* FOOTER */}
            <div className="mt-6 text-xs text-gray-400 text-center">
              <p>
                Need help?{" "}
                <span className="text-red-500 underline cursor-pointer">Contact our support team</span>
              </p>
              <p className="mt-1">© 2024 Economic Security Index. All rights reserved.</p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Register;