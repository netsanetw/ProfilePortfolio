import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronDown } from "@fortawesome/free-solid-svg-icons";
import Education from "./Education";

const Home = () => {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      {/* Fixed Navigation - Always Visible */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-900/95 backdrop-blur-md border-b border-slate-800">
        <ul className="flex items-center justify-center gap-10 py-6 text-xl font-medium">
          <li onClick={() => scrollTo("home")} className="cursor-pointer hover:text-cyan-400 transition text-2xl">
            Home
          </li>
          <li onClick={() => scrollTo("education")} className="cursor-pointer hover:text-cyan-400 transition text-2xl">
            Education
          </li>
          <li onClick={() => scrollTo("skills")} className="cursor-pointer hover:text-cyan-400 transition text-2xl">
            Skills
          </li>
          <li onClick={() => scrollTo("about")} className="cursor-pointer hover:text-cyan-400 transition text-2xl">
            About
          </li>
        </ul>
      </nav>

      {/* Hero Content - Starts below fixed nav */}
      <div className="pt-24 flex flex-col items-center justify-center min-h-screen px-6">
        <h1 className="text-5xl md:text-7xl font-bold text-center mb-6">
          Software/IT Engineer
        </h1>
        <p className="text-xl md:text-2xl text-gray-300 text-center max-w-4xl mb-10">
          Frontend React developer passionate about creating beautiful and functional web experiences
          (e-business) — and future project manager.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-6 mb-16">
          <a
            href="https://github.com/netsanetw"
            target="_blank"
            rel="noopener noreferrer"
            className="px-10 py-4 bg-blue-500 text-white font-bold rounded-lg hover:bg-blue-600 transition shadow-lg"
          >
            View My Work
          </a>
          <a
            href="https://www.linkedin.com/in/netsanet-rufael-95b9b931b/"
            target="_blank"
            rel="noopener noreferrer"
            className="px-10 py-4 border-2 border-blue-500 text-blue-400 font-bold rounded-lg hover:bg-blue-500/10 transition"
          >
            Get In Touch
          </a>
        </div>

        {/* Scroll Down Arrow */}
        <div className="animate-bounce">
          <FontAwesomeIcon icon={faChevronDown} className="w-8 h-8 text-cyan-400" />
        </div>
      </div>
    </div>
  );
};

export default Home;