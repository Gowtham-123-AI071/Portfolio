import { useEffect, useState } from "react";
import { FaAward, FaCertificate, FaExpand, FaHandsHelping, FaTimes } from "react-icons/fa";
import { achievementsAndActivities } from "../data/achievements";
import GlassCard from "./GlassCard";
import SectionHeader from "./SectionHeader";

export default function AchievementsSection() {
  const [activeCert, setActiveCert] = useState(null);

  useEffect(() => {
    if (!activeCert) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setActiveCert(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeCert]);

  const certificates = achievementsAndActivities
    .filter((item) => item.certificate)
    .map((item) => ({
      id: item.id,
      ...item.certificate,
    }));

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-20 sm:py-24">
      <SectionHeader
        index="06"
        command="ls ./achievements_and_activities"
        title="Achievements & Activities"
        subtitle="Certifications, hackathons, competitions, and campus volunteering."
      />

      {/* Achievements & Activities Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {achievementsAndActivities.map((item) => {
          const isAchievement = item.type === "Achievement";
          return (
            <GlassCard key={item.id} className="flex flex-col">
              <div className="flex items-center justify-between gap-2 mb-3">
                <span
                  className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md font-mono text-xs border ${
                    isAchievement
                      ? "bg-terminal-green/10 text-terminal-green border-terminal-green/35"
                      : "bg-terminal-cyan/10 text-terminal-cyan border-terminal-cyan/35"
                  }`}
                >
                  {isAchievement ? (
                    <FaAward aria-hidden="true" className="text-[11px]" />
                  ) : (
                    <FaHandsHelping aria-hidden="true" className="text-[11px]" />
                  )}
                  <span>{item.type}</span>
                </span>
              </div>

              <h3 className="text-lg font-bold text-white">{item.title}</h3>
              <p className="mt-1 font-mono text-xs text-terminal-cyan">{item.org}</p>
              <p className="mt-3 text-sm text-gray-300 leading-relaxed flex-1">
                {item.description}
              </p>

              {item.certificate?.src && (
                <button
                  type="button"
                  onClick={() => setActiveCert(item.certificate)}
                  className="mt-4 inline-flex items-center gap-2 font-mono text-xs text-terminal-green hover:underline self-start"
                >
                  <FaCertificate aria-hidden="true" />
                  <span>View Certificate</span>
                </button>
              )}
            </GlassCard>
          );
        })}
      </div>

      {/* Certificates Gallery */}
      <div className="mt-14">
        <h3 className="font-mono text-xl font-bold text-white mb-6 flex items-center gap-2">
          <FaCertificate aria-hidden="true" className="text-terminal-green" />
          <span>Certificates</span>
        </h3>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {certificates.map((cert) =>
            cert.src ? (
              <GlassCard key={cert.id} className="p-4 flex flex-col">
                <button
                  type="button"
                  onClick={() => setActiveCert(cert)}
                  aria-label={`Open ${cert.label} in lightbox`}
                  className="group relative w-full aspect-[4/3] rounded-xl overflow-hidden bg-[#04070a] border border-terminal-green/20 focus-visible:outline-none"
                >
                  <img
                    src={cert.src}
                    alt={cert.alt}
                    width={cert.width}
                    height={cert.height}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                  <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#04070a]/90 border border-terminal-green/40 font-mono text-[11px] text-terminal-green opacity-90 group-hover:opacity-100">
                    <FaExpand aria-hidden="true" className="text-[10px]" />
                    <span>Inspect</span>
                  </span>
                </button>
                <p className="mt-3 font-mono text-xs sm:text-sm text-gray-200 text-center">
                  {cert.label}
                </p>
              </GlassCard>
            ) : (
              <GlassCard key={cert.id} className="p-4 flex flex-col">
                <div className="w-full aspect-[4/3] rounded-xl bg-[#04070a] border border-dashed border-terminal-cyan/35 flex flex-col items-center justify-center p-4 text-center">
                  <FaCertificate aria-hidden="true" className="text-3xl text-terminal-cyan/60 mb-3" />
                  <p className="font-mono text-xs text-terminal-cyan">
                    [PENDING_UPLOAD]
                  </p>
                  <p className="mt-1 text-xs text-gray-400">
                    {cert.pendingLabel}
                  </p>
                </div>
                <p className="mt-3 font-mono text-xs sm:text-sm text-gray-200 text-center">
                  {cert.label}
                </p>
              </GlassCard>
            )
          )}
        </div>
      </div>

      {/* Certificate Lightbox Modal */}
      {activeCert && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeCert.label}
          onClick={() => setActiveCert(null)}
          className="fixed inset-0 z-[100] bg-black/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full rounded-2xl border border-terminal-green/50 bg-[#04070a] p-4 sm:p-6 shadow-neon-strong"
          >
            <div className="flex items-center justify-between gap-4 pb-3 mb-4 border-b border-terminal-green/20">
              <p className="font-mono text-sm sm:text-base font-bold text-terminal-green">
                {activeCert.label}
              </p>
              <button
                type="button"
                onClick={() => setActiveCert(null)}
                aria-label="Close certificate lightbox"
                className="w-9 h-9 rounded-lg border border-terminal-green/35 text-gray-200 hover:text-terminal-green hover:border-terminal-green flex items-center justify-center"
              >
                <FaTimes aria-hidden="true" />
              </button>
            </div>

            <div className="max-h-[75vh] overflow-auto flex items-center justify-center bg-[#0a0f0a] rounded-xl p-2">
              <img
                src={activeCert.src}
                alt={activeCert.alt}
                width={activeCert.width}
                height={activeCert.height}
                className="max-w-full max-h-[70vh] object-contain rounded-lg"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
