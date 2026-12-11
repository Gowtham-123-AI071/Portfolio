import { useState } from "react";
import { FaArrowLeft, FaDownload, FaEye, FaEyeSlash } from "react-icons/fa";
import { Link } from "react-router-dom";
import Footer from "../components/Footer";
import GlassCard from "../components/GlassCard";
import { profile } from "../data/profile";

export default function Resume() {
  const [showPreview, setShowPreview] = useState(true);

  return (
    <>
      <main id="main-content" className="relative z-10 min-h-[calc(100vh-8rem)] pt-28 pb-20 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <div>
              <Link
                to="/"
                className="inline-flex items-center gap-2 font-mono text-xs text-terminal-cyan hover:text-terminal-green transition-colors mb-3"
              >
                <FaArrowLeft aria-hidden="true" />
                <span>cd ~/portfolio</span>
              </Link>
              <h1 className="text-3xl sm:text-4xl font-bold text-white">
                <span className="text-terminal-green">&gt;</span> Resume
              </h1>
              <p className="mt-2 text-sm sm:text-base text-gray-300">
                {profile.name} — {profile.title}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setShowPreview((prev) => !prev)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-terminal-cyan/50 bg-terminal-cyan/10 text-terminal-cyan font-mono text-xs sm:text-sm font-semibold hover:bg-terminal-cyan/20 transition-colors"
              >
                {showPreview ? <FaEyeSlash aria-hidden="true" /> : <FaEye aria-hidden="true" />}
                <span>{showPreview ? "Hide Preview" : "Preview PDF"}</span>
              </button>

              <a
                href={profile.resumePath}
                download={profile.resumeFileName}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-terminal-green text-terminal-bg font-mono text-xs sm:text-sm font-bold hover:shadow-neon-strong transition-shadow"
              >
                <FaDownload aria-hidden="true" />
                <span>Download PDF</span>
              </a>
            </div>
          </div>

          {showPreview && (
            <GlassCard className="p-3 sm:p-4">
              <div className="w-full h-[78vh] rounded-xl overflow-hidden border border-terminal-green/25 bg-[#04070a]">
                <iframe
                  src={profile.resumePath}
                  title="Gowtham R Resume PDF"
                  className="w-full h-full"
                />
              </div>
            </GlassCard>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
