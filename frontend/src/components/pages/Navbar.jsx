import { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { UserContext } from "../../../context/NewContext.jsx";
import toast from "react-hot-toast";

const Navbar = () => {
  const navigate = useNavigate();
  const { user, clearUser } = useContext(UserContext);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userId");
    clearUser();
    alert("Logged out successfully")
    navigate("/");
  };

  return (
    <header className="flex justify-between items-center py-4 px-8 bg-gray-900 border-b border-gray-800">
      {/* HOME LINK */}
      <Link
        to="/"
        className="text-xl font-bold text-white hover:text-red-500 transition cursor-pointer"
      >
        <span className="text-red-600 ">★</span> The Marx Index
      </Link>

      <nav className="flex items-center space-x-4 ">
        <Link
          to="/"
          className="text-gray-400 hover:text-white cursor-pointer text-md transition"
        >
          Home
        </Link> 

        <Link
          to="/goals"
          className="text-gray-400 hover:text-white cursor-pointer text-md transition"
        >
          Moral Goals
        </Link>

        <Link
          to="/support"
          className="text-gray-400 hover:text-white cursor-pointer text-md transition"
        >
          Support
        </Link>

        {user ? (
          <button
            onClick={handleLogout}
            className="bg-red-600 hover:bg-red-700 text-white text-md py-1 px-3 rounded-md  transition cursor-pointer"
          >
            Logout
          </button>
        ) : (
          <button
            onClick={() => navigate("/login")}
            className="bg-blue-600 hover:bg-blue-700 text-white py-1 px-3 rounded-md text-md transition cursor-pointer"
          >
            Login
          </button>
        )}
      </nav>
    </header>
  );
};

export default Navbar;
