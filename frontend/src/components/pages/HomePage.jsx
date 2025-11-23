import { useContext } from "react";
import { UserContext } from "../../../context/NewContext";
import { useNavigate } from "react-router-dom";
import Navbar from "./Navbar";
import glob_icon from "../../images/glob-icon.png";
import ind_icon from "../../images/ind-icon.png";

const HomePage = () => {
  const { user } = useContext(UserContext);
  const navigate = useNavigate();

  const perspectives = [
    {
      title: "Individual",
      description:
        "Analyze the economic security of an individual based on personal factors.",
      image: ind_icon,
      url: "/acs",
    },
    {
      title: "Broad Area",
      description:
        "Analyze the economic security of a community, state, or nation.",
      image: glob_icon,
      url: "/acs-global",
    },
  ];

  const handleSelectPath = (url) => navigate(url);

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col">
      {/* Navbar Component */}
      <Navbar />

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 flex flex-col items-center">
        <div className="text-center mb-6">
          <h2 className="text-2xl text-gray-300 mb-1">
            {user ? `Welcome Back, ${user.name || "Comrade"}!` : "Welcome!"}
          </h2>
          <h1 className="text-4xl font-extrabold tracking-tight mb-3 text-white">
            Choose Your Perspective
          </h1>
          <p className="text-lg text-gray-400">
            Select the type of economic security analysis you wish to conduct.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row justify-center gap-8 w-full mt-4 cursor-pointer">
          {perspectives.map((item, index) => (
            <div
              key={index}
              className="w-full max-w-sm bg-gray-800 rounded-2xl shadow-2xl overflow-hidden transform hover:scale-105 transition duration-300"
            >
              <div className="p-4 bg-gray-700 h-48 flex items-center justify-center ">
                <img
                  src={item.image}
                  alt={`${item.title} icon`}
                  className="w-full h-full object-cover rounded-md"
                />
              </div>
              <div className="p-6 text-center">
                <h2 className="text-2xl font-bold mt-2 mb-3 text-white">
                  {item.title}
                </h2>
                <p className="text-gray-400 mb-8 text-base">{item.description}</p>
                <button
                  onClick={() => handleSelectPath(item.url)}
                  className="w-2/3 cursor-pointer bg-red-700 hover:bg-red-800 text-white font-semibold py-2 rounded-xl transition duration-200 shadow-lg"
                >
                  Select Path
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full text-center text-gray-400 text-sm mt-auto py-6">
        <div className="flex justify-center space-x-6 mb-2">
          <a href="#" className="hover:text-white">
            Methodology
          </a>
          <a href="#" className="hover:text-white">
            About the Project
          </a>
          <a href="#" className="hover:text-white">
            Privacy Policy
          </a>
        </div>
        <div className="flex justify-center space-x-4 mb-2 text-lg">
          <a href="#" className="hover:text-white">
            <i className="fab fa-twitter">X</i>
          </a>
          <a href="#" className="hover:text-white">
            <i className="fab fa-linkedin-in">in</i>
          </a>
        </div>
        <p>&copy;{new Date().getFullYear()} The Marx Index. All Rights Reserved.</p>
      </footer>
    </div>
  );
};

export default HomePage;
