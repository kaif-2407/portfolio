import React, { useState, useEffect } from "react";
import { FiMenu, FiX } from "react-icons/fi";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled ? "bg-white/30 backdrop-blur-md shadow-md" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <h1 className="text-2xl font-bold text-sky-600">MyPortfolio</h1>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-6 text-gray-800 font-medium">
          <li>
            <a href="#about" className="hover:text-sky-600 transition">
              About
            </a>
          </li>
          <li>
            <a href="#education" className="hover:text-sky-600 transition">
              Education
            </a>
          </li>
          <li>
            <a href="#skills" className="hover:text-sky-600 transition">
              Skills
            </a>
          </li>
          <li>
            <a href="#projects" className="hover:text-sky-600 transition">
              Projects
            </a>
          </li>
          <li>
            <a href="#contact" className="hover:text-sky-600 transition">
              Contact
            </a>
          </li>
        </ul>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden text-2xl text-gray-800"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div className="md:hidden bg-white/90 backdrop-blur-md shadow-md">
          <ul className="flex flex-col items-center py-6 space-y-4 text-gray-800 font-medium">
            <li>
              <a
                href="#about"
                className="hover:text-sky-600 transition"
                onClick={() => setMenuOpen(false)}
              >
                About
              </a>
            </li>
            <li>
              <a
                href="#education"
                className="hover:text-sky-600 transition"
                onClick={() => setMenuOpen(false)}
              >
                Education
              </a>
            </li>
            <li>
              <a
                href="#skills"
                className="hover:text-sky-600 transition"
                onClick={() => setMenuOpen(false)}
              >
                Skills
              </a>
            </li>
            <li>
              <a
                href="#projects"
                className="hover:text-sky-600 transition"
                onClick={() => setMenuOpen(false)}
              >
                Projects
              </a>
            </li>
            <li>
              <a
                href="#contact"
                className="hover:text-sky-600 transition"
                onClick={() => setMenuOpen(false)}
              >
                Contact
              </a>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
