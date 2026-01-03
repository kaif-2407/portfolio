import React from "react";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-sky-50 py-8 mt-10 border-t border-sky-100">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 md:mb-0">
          {" "}
          © {new Date().getFullYear()} Mohammad Kaif
        </h3>
        <div className="flex space-x-6">
          <a
            href=""
            className="text-gray-600 hover:text-sky-600 text-xl transition"
          >
            <FaGithub />
          </a>
          <a
            href=""
            className="text-gray-600 hover:text-sky-600 text-xl transition"
          >
            {" "}
            <FaLinkedin />
          </a>
          <a
            href=""
            className="text-gray-600 hover:text-sky-600 text-xl transition"
          >
            {" "}
            <FaTwitter />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
