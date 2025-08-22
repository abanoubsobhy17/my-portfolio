"use client";

import { useState } from "react";
import { FaHome, FaUser, FaProjectDiagram, FaEnvelope, FaBars, FaTimes } from "react-icons/fa";

export default function Navbar() {
  const [openMobile, setOpenMobile] = useState(false);

  const links = [
    { name: "Home", href: "/", icon: <FaHome /> },
    { name: "About", href: "/about", icon: <FaUser /> },
    { name: "Projects", href: "/projects", icon: <FaProjectDiagram /> },
    { name: "Contact", href: "/contact", icon: <FaEnvelope /> },
  ];

  return (
    <>
      {/* Mobile Top Bar */}
      <div className="fixed top-0 left-0 right-0 md:hidden flex justify-between items-center bg-gray-900/95 backdrop-blur-md p-4 z-50">
        <span className="text-xl font-bold text-blue-400">MyPortfolio</span>
        <button
          aria-label={openMobile ? "Close menu" : "Open menu"}
          className="text-white text-2xl"
          onClick={() => setOpenMobile(!openMobile)}
        >
          {openMobile ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      <div
        className={`fixed top-16 left-0 right-0 bg-gray-900/95 z-40 flex flex-col items-center py-4 space-y-4 transform transition-transform duration-300 ease-in-out md:hidden ${
          openMobile ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0"
        }`}
      >
        <span className="text-xl font-bold text-blue-400 mb-4">MyPortfolio</span>
        {links.map((link) => (
          <a
            key={link.name}
            href={link.href}
            className="flex items-center gap-2 text-white text-lg hover:text-blue-400 transition-all duration-300"
            onClick={() => setOpenMobile(false)}
          >
            {link.icon} {link.name}
          </a>
        ))}
      </div>

      {/* Desktop Sidebar */}
      <nav className="hidden md:flex fixed top-0 left-0 h-full w-64 bg-gray-900 backdrop-blur-md shadow-lg flex-col items-start p-6 space-y-4 z-50">
        <span className="text-2xl font-bold text-blue-400 mb-8">MyPortfolio</span>
        {links.map((link) => (
          <a
            key={link.name}
            href={link.href}
            className="flex items-center gap-4 p-4 rounded-md w-full text-white font-medium hover:bg-blue-600 hover:translate-x-1 hover:shadow-lg transition-all duration-300"
          >
            <span className="text-xl">{link.icon}</span>
            <span>{link.name}</span>
          </a>
        ))}
      </nav>
    </>
  );
}
