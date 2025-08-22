import Image from "next/image";
import { FaCheckCircle, FaExternalLinkAlt } from "react-icons/fa";
import ecommerce from "../imges/e-commerce-store-mocha-six.vercel.app - Google Chrome 22_08_2025 07_30_40 م.png";
import MoveApp from "../imges/Create Next App - Google Chrome 22_08_2025 07_48_26 م.png";
import MarminaHospital from "../imges/Create Next App - Google Chrome 22_08_2025 07_48_26 م.png";
import imgeMe from "../imges/1000074539.jpg";
import jsImg from "../imges/Course Certificate Ar - Google Chrome 09_08_2025 07_45_41 م.png";
import htmlImg from "../imges/Course Certificate En - Google Chrome 14_07_2025 10_43_52 م.png";



export default function AboutPage() {
  const skills = [
    "React.js",
    "Next.js",
    "TypeScript",
    "JavaScript",
    "Redux",
    "Bootstrap",
    "Tailwind CSS",
    "API Integration",
  ];

  const tools = ["VS Code", "Git & GitHub", "Figma", "Vercel", "Postman"];

  return (
    <div className="pt-20 px-6 md:px-16 space-y-20">
      {/* Bio */}
      <div className="bg-gradient-to-r from-indigo-900 via-blue-800 to-blue-600 shadow-xl rounded-2xl p-8 flex flex-col md:flex-row items-center gap-8 text-white">
        <Image
          src={imgeMe}
          alt="me"
          width={180}
          height={180}
          className="rounded-full shadow-xl object-cover"
          priority
        />
        <div>
          <h1 className=" text-3xl font-bold">About Me</h1>
          <p className="mt-4 text-lg leading-relaxed text-gray-200">
            أنا <span className="font-semibold text-amber-300">Abenoub Sobhy</span>،
            Front-End Developer متخصص في React و Next.js. عندي خبرة في بناء واجهات
            مستخدم احترافية وحلول ويب حديثة مع تركيز قوي على الأداء وتجربة المستخدم.
          </p>
        </div>
      </div>

      {/* Skills */}
      <div>
        <h2 className=" section-title text-2xl font-semibold mb-8 text-center">Skills & Technologies</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {skills.map((skill) => (
            <div
              key={skill}
              className="flex items-center justify-center rounded-xl bg-gradient-to-r from-indigo-700 to-blue-500 text-white font-semibold py-6 shadow-lg hover:scale-105 transition-transform"
            >
              {skill}
            </div>
          ))}
        </div>
      </div>

      {/* Tools */}
      <div>
        <h2 className=" section-title text-2xl font-semibold mb-8 text-center">Tools I Use</h2>
        <div className="flex flex-wrap justify-center gap-4">
          {tools.map((tool) => (
            <span
              key={tool}
              className="px-6 py-3 bg-indigo-800 text-white rounded-xl shadow-md hover:bg-indigo-700 transition"
            >
              {tool}
            </span>
          ))}
        </div>
      </div>

      {/* Experience */}
      <div className="bg-gradient-to-r from-indigo-900 to-blue-800 rounded-2xl shadow-lg p-8 text-white">
        <h2 className=" section-title text-2xl font-semibold mb-6 text-center">Experience</h2>
        <ul className="space-y-4">
          <li className="flex items-start gap-2">
            <FaCheckCircle className="text-green-400 mt-1" />
            تطوير تطبيقات ويب تفاعلية باستخدام React و Next.js.
          </li>
          <li className="flex items-start gap-2">
            <FaCheckCircle className="text-green-400 mt-1" />
            إدارة الحالة باستخدام Redux و Context API.
          </li>
          <li className="flex items-start gap-2">
            <FaCheckCircle className="text-green-400 mt-1" />
            دمج RESTful APIs وتحسين الأداء و الـ UX.
          </li>
          <li className="flex items-start gap-2">
            <FaCheckCircle className="text-green-400 mt-1" />
            نشر المشاريع على Vercel وتحسين الـ SEO والسرعة.
          </li>
        </ul>
      </div>

      {/* Projects */}
      <section>
        <h2 className="section-title text-2xl font-semibold mb-10 text-center">My Projects</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {/* Project 1 */}
          <div className="bg-gradient-to-b from-indigo-900 to-blue-700 rounded-2xl shadow-xl p-6 space-y-4 text-white">
            <h3 className="text-amber-300 font-bold text-2xl">1 - Move App</h3>
            <p className="text-gray-300">تطبيق لاستعراض الأفلام والعروض مع تجربة مستخدم سلسة.</p>
            <img src={MoveApp.src} alt="Move App" className="rounded-lg shadow-md w-full transform hover:scale-105 transition-transform duration-300" />
            <a
              href="https://move-app-six.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-amber-400 hover:bg-amber-500 text-black font-semibold px-4 py-2 rounded-lg mt-2 transition"
            >
              Visit Project <FaExternalLinkAlt size={14} />
            </a>
          </div>

          {/* Project 2 */}
          <div className="bg-gradient-to-b from-indigo-900 to-blue-700 rounded-2xl shadow-xl p-6 space-y-4 text-white">
            <h3 className="text-amber-300 font-bold text-2xl">2 - E-commerce Store</h3>
            <p className="text-gray-300">متجر إلكتروني لعرض وبيع المنتجات مع سلاسة في التصفح.</p>
            <img src={ecommerce.src} alt="E-commerce Store" className="rounded-lg shadow-md w-full transform hover:scale-105 transition-transform duration-300" />
            <a
              href="https://e-commerce-store-mocha-six.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-amber-400 hover:bg-amber-500 text-black font-semibold px-4 py-2 rounded-lg mt-2 transition"
            >
              Visit Project <FaExternalLinkAlt size={14} />
            </a>
          </div>

          {/* Project 3 */}
          <div className="bg-gradient-to-b from-indigo-900 to-blue-700 rounded-2xl shadow-xl p-6 space-y-4 text-white">
            <h3 className="text-amber-300 font-bold text-2xl">3 - Marmina Hospital</h3>
            <p className="text-gray-300">موقع لإدارة وعرض خدمات مستشفى مارمينا.</p>
            <img src={MarminaHospital.src} alt="Marmina Hospital" className="rounded-lg shadow-md w-full transform hover:scale-105 transition-transform duration-300" />
            <a
              href="https://marmina-hospital-4g3j.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-amber-400 hover:bg-amber-500 text-black font-semibold px-4 py-2 rounded-lg mt-2 transition"
            >
              Visit Project <FaExternalLinkAlt size={14} />
            </a>
          </div>
        </div>

        {/* Certificates */}
<div>
<h2 className="section-title text-2xl font-semibold m-8 text-center">
  Certificates
</h2>
<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
  <div className="bg-indigo-800 rounded-2xl shadow-lg p-4 flex flex-col items-center text-white">
    <img src={htmlImg.src} alt="React Certificate" className="w-80 mb-2 rounded" />
    <h3 className="font-semibold">React Developer</h3>
    <p className="text-gray-300 text-sm">Issued by Udemy - 2023</p>
  </div>
    <div className="bg-indigo-800 rounded-2xl shadow-lg p-4 flex flex-col items-center text-white">
      <img src={jsImg.src} alt="Next.js Certificate" className="w-80 mb-2 rounded" />
      <h3 className="font-semibold">Next.js Developer</h3>
      <p className="text-gray-300 text-sm">Issued by Coursera - 2023</p>
    </div>
    {/* ممكن تضيف أي عدد من الشهادات بنفس الطريقة */}
  </div>
</div>

      </section>

      {/* CTA */}
      <div className="text-center space-y-4">
        <a
          href="/contact"
          className="bg-gradient-to-r from-amber-500 to-yellow-400 hover:from-amber-400 hover:to-yellow-300 text-black font-semibold px-6 py-3 rounded-lg shadow-lg transition"
        >
          ✉️ Contact Me
        </a>
      </div>
    </div>
  );
}
