"use client";

import { useState } from "react";
import { FaHome, FaUser, FaProjectDiagram, FaEnvelope, FaBars, FaTimes } from "react-icons/fa";

export default function Navbar() {
  const [hovered, setHovered] = useState<string | null>(null);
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
          className="text-white text-2xl"
          onClick={() => setOpenMobile(!openMobile)}
        >
          {openMobile ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      <div
        className={`fixed top-16 left-0 right-0 bg-gray-900/95 z-40 flex flex-col items-center py-4 space-y-4 transition-transform duration-300 md:hidden ${
          openMobile ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        {links.map((link) => (
          <a
            key={link.name}
            href={link.href}
            className="flex items-center gap-2 text-white text-lg hover:text-blue-400 transition"
            onClick={() => setOpenMobile(false)}
          >
            {link.icon} {link.name}
          </a>
        ))}
      </div>

      {/* Desktop Sidebar */}
      <nav className="hidden md:flex fixed top-0 left-0 h-full w-64 bg-gray-900 backdrop-blur-md shadow-lg flex-col items-start p-4 space-y-4 z-50">
        {links.map((link) => (
          <a
            key={link.name}
            href={link.href}
            className={`flex items-center gap-4 p-4 rounded-md hover:bg-blue-600 transition-all duration-300 w-full`}
          >
            <span className="text-xl">{link.icon}</span>
            <span className="text-white font-medium">{link.name}</span>
          </a>
        ))}
      </nav>
    </>
  );
}
