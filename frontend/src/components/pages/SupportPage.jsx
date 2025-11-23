import Navbar from "./Navbar";

function SupportPage() {
  return (
    <div className="min-h-screen bg-gray-900 text-white font-sans relative">
      {/* NAVBAR */}
      <div className="w-full fixed top-0 left-0 z-50">
        <Navbar />
      </div>

      {/* CONTENT */}
      <div className="flex flex-col items-center justify-center h-screen px-6 pt-24 text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-6 text-blue-400">
          Support & Help
        </h1>
        <p className="max-w-2xl text-gray-300 text-lg leading-relaxed">
          Need assistance? We’re here to help.  
          Whether you’re facing technical issues, have questions about methodology, 
          or want to share feedback — our support team is ready.
        </p>

        <div className="mt-8 space-y-4 text-gray-400 text-md">
          <p>📧 Email: <span className="text-red-500">abdullah142180@gmail.com</span></p>
          //01627762093
          <p>📞 Phone: +880-162-776-2093 </p>
          <p>💬 Live Chat: Available during working hours</p>
        </div>

        {/* <button className="mt-10 bg-red-600 hover:bg-red-700 px-6 py-3 rounded-lg font-semibold">
          Contact Support
        </button> */}
      </div>
    </div>
  );
}

export default SupportPage;