import React from "react";
import { FaGithub, FaLinkedin, FaTwitter, FaEnvelope, FaPhone } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-10 px-6">
      <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8">

        {/* قسم شعار/وصف الموقع */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-blue-400">MyPortfolio</h2>
          <p className="text-gray-400">
            Frontend Developer Portfolio showcasing projects, skills, and contact info.
          </p>
          <div className="flex gap-4 text-xl">
            <a href="https://github.com/yourusername" target="_blank" className="hover:text-white transition">
              <FaGithub />
            </a>
            <a href="https://linkedin.com/in/yourusername" target="_blank" className="hover:text-blue-400 transition">
              <FaLinkedin />
            </a>
            <a href="https://twitter.com/yourusername" target="_blank" className="hover:text-sky-400 transition">
              <FaTwitter />
            </a>
          </div>
        </div>

        {/* قسم روابط سريعة */}
        <div className="space-y-4">
          <h3 className="font-semibold text-white">Quick Links</h3>
          <ul className="space-y-2">
            <li><a href="/" className="hover:text-blue-400 transition">Home</a></li>
            <li><a href="/about" className="hover:text-blue-400 transition">About</a></li>
            <li><a href="/projects" className="hover:text-blue-400 transition">Projects</a></li>
            <li><a href="/contact" className="hover:text-blue-400 transition">Contact</a></li>
          </ul>
        </div>

        {/* قسم معلومات الاتصال */}
        <div className="space-y-4">
          <h3 className="font-semibold text-white">Contact Info</h3>
          <p className="flex items-center gap-2">
            <FaEnvelope /> abanoub.sobhy.ebrahim@gmail.com
          </p>
          <p className="flex items-center gap-2">
            <FaPhone /> +20 1203641350
          </p>
        </div>

      </div>

      <div className="text-center text-sm text-gray-500 mt-8">
        &copy; {new Date().getFullYear()} Abenoub Sobhy. All rights reserved.
      </div>
    </footer>
  );
}
