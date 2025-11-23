import Navbar from "./Navbar";
import karlMarx from "../../images/person.jpg";
import { useNavigate } from "react-router-dom";

function FrontPage() {
     const navigate = useNavigate();
  return (
    <div className="w-full h-screen relative overflow-hidden bg-black">
      {/* NAVBAR */}
      <div className="absolute top-0 left-0 w-full z-50">
        <Navbar />
      </div>

      {/* MAIN CONTENT */}
      <div className="relative z-30 flex flex-col md:flex-row h-full">
        
        {/* LEFT SIDE: TEXT */}
        <div className="flex flex-col justify-center px-10 md:px-20 text-white w-full md:w-1/2">
          <h6 className="text-lg font-bold uppercase tracking-wider mb-4">
            Economic Security Index
          </h6>

          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-8">
            Join the Analysis. <br /> Understand Your <br /> Economic Standing.
          </h1>

          <p className="text-gray-300 italic text-lg max-w-xl">
            “The philosophers have only interpreted the world, in various ways; the point is to change it.”
          </p>

          {/* BUTTON */}
          <button onClick={()=> navigate("/register")} className="mt-10 bg-white cursor-pointer text-black font-semibold px-6 py-3 rounded-xl shadow-xl hover:bg-gray-200 transition-all w-fit">
            Get Started
          </button>
        </div>

        {/* RIGHT SIDE: IMAGE */}
        <div className="w-full mt-15 mb-1 md:w-1/2 relative">
          <img
            src={karlMarx}
            alt="Karl Marx - Philosopher"
            className="w-full h-full object-cover pointer-events-none"
          />

          {/* DARK OVERLAY */}
          <div className="absolute inset-0 bg-black/40 pointer-events-none"></div>

          {/* CAPTION */}
          <div className="absolute bottom-5 left-5 text-white z-40">
            <h3 className="text-xl font-semibold">Karl Marx</h3>
            <p className="text-sm text-gray-300">
              Philosopher, Economist, and Social Theorist
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default FrontPage;
