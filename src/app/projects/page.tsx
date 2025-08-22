import React from "react";
import { FaExternalLinkAlt } from "react-icons/fa";

export default function ProjectsPage() {
  const projects = [
    {
      title: "Move App",
      description: "تطبيق لاستعراض الأفلام والعروض مع تجربة مستخدم سلسة.",
      video: "/vid/trailer.mp4",
      link: "https://move-app-six.vercel.app/",
    },
    {
      title: "E-commerce Store",
      description: "متجر إلكتروني لعرض وبيع المنتجات مع سلاسة في التصفح.",
      video: "/vid/e-commerce.mp4",
      link: "https://e-commerce-store-mocha-six.vercel.app/",
    },
    {
      title: "Marmina Hospital",
      description: "موقع لإدارة وعرض خدمات مستشفى مارمينا.",
      video: "/vid/mermia.mp4",
      link: "https://marmina-hospital-4g3j.vercel.app/",
    },
  ];

  return (
    <div className="pt-20 px-6 md:px-16 bg-gray-900 pm-6">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4 text-white">My Projects</h1>
        <p className="text-lg text-gray-300">
          Here are some of the projects I've worked on recently:
        </p>
      </div>

      {/* Projects Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
        {projects.map((project, index) => (
          <div
            key={index}
            className="bg-gradient-to-b from-indigo-900 to-blue-700 rounded-2xl shadow-xl p-6 space-y-4 text-white"
          >
            <h3 className="text-amber-300 font-bold text-2xl">{project.title}</h3>
            <p className="text-gray-300">{project.description}</p>

            {/* Video Preview */}
            <video
              src={project.video}
              autoPlay
              loop
              muted
              playsInline
              className="rounded-lg shadow-md w-full transform hover:scale-105 transition-transform duration-300"
            />

            {/* Visit Button */}
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-amber-400 hover:bg-amber-500 text-black font-semibold px-4 py-2 rounded-lg mt-2 transition"
            >
              Visit Project <FaExternalLinkAlt size={14} />
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
