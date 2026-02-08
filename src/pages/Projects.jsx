import { projects } from "../data/projects";   // ✅ ADDED (named import)

/* ================= ADDED ================= */
import ParticlesCursor from "../components/ParticlesCursor";
import { useRef } from "react";
/* ======================================== */

export default function Projects() {

  /* ================= ADDED ================= */
  const containerRef = useRef(null);

  const handleMouseMove = (e) => {
    const cards = containerRef.current?.querySelectorAll(".glass-card");
    if (!cards) return;

    cards.forEach((card) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const moveX = (x - centerX) / 120;
      const moveY = (y - centerY) / 120;

      card.style.transform = `
        perspective(900px)
        rotateX(${ -moveY }deg)
        rotateY(${ moveX }deg)
        translateZ(10px)
      `;
    });
  };

  const handleMouseLeave = () => {
    const cards = containerRef.current?.querySelectorAll(".glass-card");
    if (!cards) return;

    cards.forEach((card) => {
      card.style.transform = `
        perspective(900px)
        rotateX(0deg)
        rotateY(0deg)
        translateZ(0px)
      `;
    });
  };
  /* ======================================== */

  return (
    <>
      {/* 🔥 FORCE NAVBAR ALWAYS ON TOP (GLOBAL FIX) */}
      <style>
        {`
          nav {
            position: fixed !important;
            top: 0 !important;
            left: 0 !important;
            width: 100% !important;
            z-index: 9999 !important;
          }

          .glass-card {
            transition: transform 0.18s ease-out, box-shadow 0.3s ease;
            will-change: transform;
          }

          .glass-card:hover {
            box-shadow: 0 25px 60px rgba(0,0,0,0.25);
          }

          .project-badge {
            position: absolute;
            top: 14px;
            right: 14px;
            background: rgba(0,0,0,0.7);
            color: white;
            padding: 4px 10px;
            border-radius: 999px;
            font-size: 12px;
            font-weight: 600;
            z-index: 10;
          }

          .project-actions {
            position: absolute;
            inset: 0;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 14px;
            background: rgba(0,0,0,0.55);
            opacity: 0;
            transition: opacity 0.3s ease;
          }

          .glass-card:hover .project-actions {
            opacity: 1;
          }

          /* ================= IMAGE SIZE FIX ================= */

          .project-image {
            transition: transform 0.4s ease;
            object-fit: contain;
          }

          .glass-card:hover .project-image {
            transform: scale(1.05);
          }

          @media (max-width: 768px) {
            .project-image {
              height: 220px !important;
            }
          }

          @media (min-width: 769px) {
            .project-image {
              height: 260px;
            }
          }

          /* ======================================== */
        `}
      </style>

      <ParticlesCursor />

      <div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="min-h-screen pt-32 px-6 relative overflow-hidden bg-[#0b1220]"
      >

        {/* BACKGROUND EFFECTS ONLY */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <div
            className="absolute inset-0 opacity-40"
            style={{
              backgroundImage:
                "linear-gradient(rgba(34,197,94,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(34,197,94,0.15) 1px, transparent 1px)",
              backgroundSize: "40px 40px",
            }}
          />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto">

          <h1 className="text-4xl md:text-5xl font-bold text-green-400 mb-16 text-center">
            My Projects are
          </h1>

          <div className="grid md:grid-cols-2 gap-10">

            {/* ================= PROJECT 1 ================= */}
            <div className="glass-card bg-white/90 backdrop-blur-xl rounded-2xl p-7 shadow-xl relative">

              <span className="project-badge">Frontend</span>

              <div className="relative rounded-xl overflow-hidden mb-5 bg-gray-100">
                <img
                  src={projects[0]?.image}
                  alt={projects[0]?.title}
                  className="w-full project-image"
                />

                <div className="project-actions">
                  <a href={projects[0]?.live} className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm">Live Demo</a>
                  <a href={projects[0]?.github} className="px-4 py-2 bg-black text-white rounded-lg text-sm">Code</a>
                </div>
              </div>

              <h2 className="text-xl font-semibold text-gray-900">
                Portfolio Website
              </h2>

              <p className="text-sm text-blue-600 mt-1">
                Python, React.js, React Router DOM, Tailwind CSS, Framer Motion, Vite
              </p>

              <p className="text-gray-700 mt-4">
                I designed and developed a modern personal portfolio website using React.js, Tailwind CSS, and Framer Motion to showcase projects, skills, education, and experience.
              </p>

              <ul className="mt-4 text-sm text-gray-700 list-disc list-inside">
                <li>Glassmorphism UI</li>
                <li>3D hover interactions</li>
                <li>Custom cursor & video background</li>
              </ul>
            </div>

            {/* ================= PROJECT 2 ================= */}
            <div className="glass-card bg-white/90 backdrop-blur-xl rounded-2xl p-7 shadow-xl relative">

              <span className="project-badge">Full-Stack</span>

              <div className="relative rounded-xl overflow-hidden mb-5 bg-gray-100">
                <img
                  src={projects[1]?.image}
                  alt={projects[1]?.title}
                  className="w-full project-image"
                />

                <div className="project-actions">
                  <a href={projects[1]?.live} className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm">Live Demo</a>
                  <a href={projects[1]?.github} className="px-4 py-2 bg-black text-white rounded-lg text-sm">Code</a>
                </div>
              </div>

              <h2 className="text-xl font-semibold text-gray-900">
                Smart Price Comparison System
              </h2>

              <p className="text-sm text-red-600 mt-1">
                Python, Flask, REST APIs, ML, Pandas, NumPy
              </p>

              <p className="text-gray-700 mt-4">
                Smart price comparison system that analyzes real-time and historical e-commerce data to identify best deals.
              </p>

              <ul className="mt-4 text-sm text-gray-700 list-disc list-inside">
                <li>AI chatbot for user queries</li>
                <li>Predictive price graphs</li>
                <li>Web scraping & API integration</li>
              </ul>
            </div>

            {/* ================= PROJECT 3 ================= */}
            <div className="glass-card bg-white/90 backdrop-blur-xl rounded-2xl p-7 shadow-xl relative">

              <span className="project-badge">Backend</span>

              <div className="relative rounded-xl overflow-hidden mb-5 bg-gray-100">
                <img
                  src={projects[2]?.image}
                  alt={projects[2]?.title}
                  className="w-full project-image"
                />

                <div className="project-actions">
                  <a href={projects[2]?.github} className="px-4 py-2 bg-black text-white rounded-lg text-sm">Code</a>
                </div>
              </div>

              <h2 className="text-xl font-semibold text-gray-900">
                Automated Email Sender
              </h2>

              <p className="text-sm text-green-600 mt-1">
                Python, SMTP, Email APIs, Automation
              </p>

              <p className="text-gray-700 mt-4">
                Automated bulk email sender supporting personalized content, scheduling, and reliable delivery.
              </p>

              <ul className="mt-4 text-sm text-gray-700 list-disc list-inside">
                <li>Bulk & scheduled emails</li>
                <li>Dynamic templates</li>
                <li>Error handling & logging</li>
              </ul>
            </div>
            
            {/* ================= ADDED: FOR MORE PROJECTS ================= */}
            <div className="glass-card bg-white/90 backdrop-blur-xl rounded-2xl p-8 shadow-xl relative flex flex-col justify-between">

              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-3">
                  For more projects
                </h2>

                <p className="text-gray-700 mb-6">
                  Explore more of my work, experiments, and ongoing projects on GitHub.
                </p>

                {/* IMAGE PLACEHOLDERS – YOU ADD IMAGES */}
                <div className="flex justify-center items-center my-8">
                   <img
                    src="/images/github.png"
                    alt="GitHub"
                    className="w-60 h-50 object-contain"
                   />
                </div>
              </div>

              <a
                href="https://github.com/Gowtham-123-AI071"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-black text-white font-semibold hover:scale-105 transition"
              >
                View more on GitHub →
              </a>

            </div>

          </div>
        </div>
      </div>
    </>
  );
}
