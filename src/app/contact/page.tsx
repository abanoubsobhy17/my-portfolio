import React from "react";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

export default function ContactPage() {
  return (
    <div className="pt-20 px-6 md:px-16  bg-gray-900 ">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4 text-white">Contact Me</h1>
        <p className="text-lg text-gray-300">
          If you'd like to get in touch, feel free to send me a message 👇
        </p>
      </div>

      {/* Contact Form */}
      <div className="max-w-2xl mx-auto bg-gradient-to-r from-indigo-900 via-blue-800 to-blue-600 p-8 rounded-2xl shadow-xl">
        <form className="space-y-6">
          <div>
            <label className="block text-gray-200 mb-2 font-semibold">
              Name
            </label>
            <input
              type="text"
              placeholder="Your Name"
              className="w-full px-4 py-3 rounded-lg bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-amber-400"
            />
          </div>

          <div>
            <label className="block text-gray-200 mb-2 font-semibold">
              Email
            </label>
            <input
              type="email"
              placeholder="Your Email"
              className="w-full px-4 py-3 rounded-lg bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-amber-400"
            />
          </div>

          <div>
            <label className="block text-gray-200 mb-2 font-semibold">
              Message
            </label>
            <textarea
              rows={5}
              placeholder="Write your message..."
              className="w-full px-4 py-3 rounded-lg bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-amber-400"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-amber-400 hover:bg-amber-500 text-black font-semibold px-6 py-3 rounded-lg shadow-md transition"
          >
            Send Message
          </button>
        </form>
      </div>

      {/* Social Icons */}
      <div className="text-center mt-12">
        <p className="text-gray-400 mb-4">Or reach me via</p>
        <div className="flex justify-center gap-6 text-3xl text-white">
          <a
            href="mailto:abanoub.sobhy.ebrahim@gmail.com"
            className="hover:text-amber-400 transition"
          >
            <FaEnvelope />
          </a>
          <a
            href="https://github.com/abanoubsobhy17"
            target="_blank"
            className="hover:text-amber-400 transition"
          >
            <FaGithub />
          </a>
          <a
            href="https://www.linkedin.com/in/abanoub-sobhy-689643289/"
            target="_blank"
            className="hover:text-amber-400 transition"
          >
            <FaLinkedin />
          </a>
        </div>
      </div>
    </div>
  );
}
