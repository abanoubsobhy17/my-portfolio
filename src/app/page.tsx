"use client";

import { TypeAnimation } from "react-type-animation";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { FaGithub, FaLinkedin, FaEnvelope, FaChevronDown } from "react-icons/fa";
import imgeMe from "../app/imges/1000073810.jpg";

export default function Home() {
  const [flipped, setFlipped] = useState(false);

  // Flip auto every 3s
  useEffect(() => {
    const interval = setInterval(() => {
      setFlipped((prev) => !prev);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      {/* Hero Section */}
      <section className="relative flex flex-col items-center justify-center min-h-screen bg-gradient-to-b from-gray-900 to-black text-white px-6 pt-20 overflow-hidden">

        {/* ⭐ Twinkling Stars Layer */}
        <div className="absolute inset-0">
          {Array.from({ length: 50 }).map((_, i) => (
            <span
              key={i}
              className="absolute rounded-full bg-white opacity-70 animate-ping"
              style={{
                width: `${Math.random() * 2 + 1}px`,
                height: `${Math.random() * 2 + 1}px`,
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                animationDuration: `${Math.random() * 4 + 2}s`,
              }}
            />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: -50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1 }}
          className="text-center max-w-2xl relative z-10"
        >
          {/* Flip Card */}
          <div
            className="relative w-40 h-60 mx-auto mb-6 perspective group"
            onMouseEnter={() => setFlipped(true)}
            onMouseLeave={() => setFlipped(false)}
          >
            <div
              className={`relative w-full h-full transition-transform duration-700 transform ${
                flipped ? "rotate-y-180" : ""
              }`}
              style={{ transformStyle: "preserve-3d" }}
            >
              {/* Front */}
              <div className="absolute inset-0 backface-hidden">
                <img
                  className="w-40 h-60 rounded-xl shadow-xl border-4 border-gray-700 object-cover transition-transform duration-500 group-hover:scale-105 group-hover:shadow-[0_0_20px_#3b82f6]"
                  src={imgeMe.src}
                  alt="Me"
                />
              </div>

              {/* Back */}
              <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-blue-600 to-indigo-700 text-white rounded-xl shadow-xl rotate-y-180 backface-hidden">
                <p className="text-lg font-semibold">Frontend Developer</p>
              </div>
            </div>
          </div>

          {/* Typewriter Animation */}
          <h1 className="text-4xl font-bold mb-4">
            <TypeAnimation
              sequence={[
                "Welcome to My Portfolio",
                2000,
                "I am a Frontend Developer",
                2000,
                "I build modern web apps",
                2000,
              ]}
              wrapper="span"
              speed={40}
              repeat={Infinity}
            />
          </h1>

          <p className="text-lg text-gray-300 mb-6">
            Explore my work and projects below.
          </p>

          {/* Buttons */}
          <div className="flex justify-center gap-4 flex-wrap">
            <a
              href="/projects"
              className="px-6 py-2 rounded-full bg-blue-600 hover:bg-blue-500 transition"
            >
              View Projects
            </a>
            <a
              href="/contact"
              className="px-6 py-2 rounded-full border border-gray-500 hover:bg-gray-800 transition"
            >
              Contact Me
            </a>
            <a
              href="/cv.pdf"
              download
              className="px-6 py-2 rounded-full bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-400 hover:to-yellow-400 transition"
            >
              Download CV
            </a>
          </div>

          {/* Social Icons */}
          <div className="flex justify-center gap-6 mt-8 text-2xl">
            <a href="https://github.com/abanoubsobhy17" target="_blank" className="hover:text-amber-400 transition">
              <FaGithub />
            </a>
            <a href="https://www.linkedin.com/in/abanoub-sobhy-689643289/" target="_blank" className="hover:text-amber-400 transition">
              <FaLinkedin />
            </a>
            <a href="mailto:abanoub.sobhy.ebrahim@gmail.com" className="hover:text-amber-400 transition">
              <FaEnvelope />
            </a>
          </div>

          {/* Scroll Indicator */}
          <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 animate-bounce text-gray-400">
            <FaChevronDown />
          </div>
        </motion.div>
      </section>

      {/* Add perspective class */}
      <style jsx>{`
        .perspective {
          perspective: 1000px;
        }
        .backface-hidden {
          backface-visibility: hidden;
        }
      `}</style>
      
    </>
  );
}
