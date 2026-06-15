import React from "react";
import { FaFacebook, FaInstagram, FaLinkedin, FaTwitter } from "react-icons/fa";

function Footer() {
  return (
    <footer className="w-full mt-6 text-white text-center pb-4">

      <div className="bg-black backdrop-blur-md rounded-lg mx-4 p-4 flex flex-col items-center gap-3">

        
        <p className="text-sm">
           🌤 Plan smarter journeys with real-time weather insights and travel guidance. Your weather companion for every adventure.
        </p>

        
        <div className="flex gap-5 text-xl">

          <a href="https://facebook.com" target="_blank" rel="noreferrer"
             className="hover:text-gray-300 transition">
            <FaFacebook />
          </a>

          <a href="https://instagram.com" target="_blank" rel="noreferrer"
             className="hover:text-pink-400 transition">
            <FaInstagram />
          </a>

          <a href="https://linkedin.com" target="_blank" rel="noreferrer"
             className="hover:text-blue-400 transition">
            <FaLinkedin />
          </a>

          <a href="https://twitter.com" target="_blank" rel="noreferrer"
             className="hover:text-sky-400 transition">
            <FaTwitter />
          </a>

        </div>

        
        <p className="text-xs text-gray-300">
          Made with ❤️ for real-time weather updates
        </p>

      </div>
    </footer>
  );
}

export default Footer