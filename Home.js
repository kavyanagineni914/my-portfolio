// src/pages/Home.js
import myphoto from "../assets/myphoto.jpg";

export default function Home() {
  return (
    <div className="bg-gradient-to-b from-gray-900 to-gray-800 text-white min-h-screen flex items-center justify-center p-6">

      {/* Container for image + text */}
      <div className="flex flex-col md:flex-row items-center md:items-start gap-8 max-w-5xl">

        {/* Profile Image on the side */}
        <img
          src={myphoto}
          alt="Naga Kavya"
          className="w-32 h-32 md:w-48 md:h-48 rounded-full border-4 border-blue-400 shadow-lg object-cover"
        />

        {/* Text content */}
        <div className="text-center md:text-left">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            👋 Welcome! I'm <span className="text-blue-400">Naga Kavya</span>
          </h1>

          <p className="text-md md:text-lg text-gray-300 mb-6 max-w-xl">
            I’m a passionate <span className="text-blue-300">AI & Web Developer</span> 
            who enjoys creating beautiful, responsive websites and smart applications.
          </p>

          <button className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-full transition-all">
            View My Work
          </button>
        </div>
      </div>
    </div>
  );
}
