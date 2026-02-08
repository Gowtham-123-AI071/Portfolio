import GlassCard from "../components/GlassCard";
import { motion, AnimatePresence } from "framer-motion";
import React, { useState } from "react";
import ParticlesCursor from "../components/ParticlesCursor";

/* ================= ERROR BOUNDARY ================= */
class ActivitiesErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error("Activities page crashed:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

export default function Activities() {
  const [showCertificates, setShowCertificates] = useState(false);

  return (
    <ActivitiesErrorBoundary>
      <main className="pt-28 bg-[#070B1A] text-white min-h-screen relative overflow-hidden">

        {/* ================= CURSOR ================= */}
        <ParticlesCursor />

        {/* ================= GRID BACKGROUND ================= */}
        <div className="absolute inset-0 -z-40 pointer-events-none">
          <div
            className="absolute inset-0 opacity-35"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,165,0,0.22) 1px, transparent 1px), linear-gradient(90deg, rgba(255,165,0,0.22) 1px, transparent 1px)",
              backgroundSize: "40px 40px",
            }}
          />
        </div>

        {/* ================= ORANGE CORNER GLOW ================= */}
        <motion.div
          animate={{ opacity: [0.45, 0.75, 0.45] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute inset-0 -z-30 pointer-events-none"
        >
          <div className="absolute -top-[25%] -left-[25%] w-[700px] h-[700px] bg-orange-500/35 rounded-full blur-[280px]" />
          <div className="absolute -top-[25%] -right-[25%] w-[700px] h-[700px] bg-amber-400/30 rounded-full blur-[280px]" />
          <div className="absolute -bottom-[25%] -left-[25%] w-[700px] h-[700px] bg-orange-400/35 rounded-full blur-[280px]" />
          <div className="absolute -bottom-[25%] -right-[25%] w-[700px] h-[700px] bg-amber-500/30 rounded-full blur-[280px]" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] bg-orange-500/20 rounded-full blur-[320px]" />
        </motion.div>

        <section className="max-w-6xl mx-auto px-6 py-20 relative z-10">

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-5xl md:text-6xl font-extrabold text-orange-400 mb-20 text-center"
          >
            Activities
          </motion.h1>

          {/* ================= ACTIVITIES ================= */}
          <div className="grid md:grid-cols-2 gap-10">

            <motion.div whileHover={{ scale: 1.06 }}>
              <GlassCard>
                <h3 className="font-bold text-2xl mb-3">
                  🩸 Blood Donation Camp – Volunteer
                </h3>
                <p className="text-gray-300 text-lg leading-relaxed">
                  Volunteered in organizing and managing a blood donation drive,
                  assisting donors and coordinating with medical staff.
                </p>
              </GlassCard>
            </motion.div>

            <motion.div whileHover={{ scale: 1.06 }}>
              <GlassCard>
                <h3 className="font-bold text-2xl mb-3">
                  🎉 College Utsav – Volunteer
                </h3>
                <p className="text-gray-300 text-lg leading-relaxed">
                  Actively volunteered during Utsav events, supporting coordination,
                  crowd management, and on-ground execution.
                </p>
              </GlassCard>
            </motion.div>

            <motion.div whileHover={{ scale: 1.06 }}>
              <GlassCard>
                <h3 className="font-bold text-2xl mb-3">
                  🤝 PhaseShift – Volunteer
                </h3>
                <p className="text-gray-300 text-lg leading-relaxed">
                  Assisted in PhaseShift technical event activities, handling
                  participants and ensuring smooth execution.
                </p>
              </GlassCard>
            </motion.div>

          </div>

          {/* ================= VIEW CERTIFICATES BUTTON ================= */}
          <div className="mt-20 text-center">
            <button
              onClick={() => setShowCertificates(!showCertificates)}
              className="px-10 py-4 rounded-2xl bg-gradient-to-r from-orange-500 to-amber-500 text-white text-lg font-bold shadow-xl hover:scale-110 transition"
            >
              {showCertificates ? "Hide Certificates" : "View Certificates"}
            </button>
          </div>

          {/* ================= CERTIFICATES ================= */}
          <AnimatePresence>
            {showCertificates && (
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 40 }}
                transition={{ duration: 0.6 }}
                className="relative mt-24 p-12 rounded-[32px] border border-orange-400/40"
              >

                <h2 className="text-4xl md:text-5xl font-extrabold text-orange-400 mb-16 text-center">
                  Certificates
                </h2>

                {/* ================= CERTIFICATE GRID ================= */}
                <div className="grid md:grid-cols-3 gap-12">

                  {/* Certificate 1 */}
                  <GlassCard>
                    <div className="w-full aspect-[3/4] flex items-center justify-center bg-black/20 rounded-xl p-4 mb-6">
                      <img
                        src="/certificates/blood-donation.jpg"
                        alt="Blood Donation Certificate"
                        className="max-w-full max-h-full object-contain rounded-lg"
                      />
                    </div>
                    <p className="text-xl font-bold text-center">
                      Blood Donation Camp – Volunteer Certificate
                    </p>
                  </GlassCard>

                  {/* Certificate 2 */}
                  <GlassCard>
                    <div className="w-full aspect-[3/4] flex items-center justify-center bg-black/20 rounded-xl p-4 mb-6">
                      <img
                        src="/certificates/utsav.png"
                        alt="Utsav Certificate"
                        className="max-w-full max-h-full object-contain rounded-lg"
                      />
                    </div>
                    <p className="text-xl font-bold text-center">
                      Utsav College Fest – Volunteer Certificate
                    </p>
                  </GlassCard>

                  {/* Certificate 3 */}
                  <GlassCard>
                    <div className="w-full aspect-[3/4] flex items-center justify-center bg-black/20 rounded-xl p-4 mb-6">
                      <img
                        src="/certificates/phaseshift.png"
                        alt="PhaseShift Certificate"
                        className="max-w-full max-h-full object-contain rounded-lg"
                      />
                    </div>
                    <p className="text-xl font-bold text-center">
                      PhaseShift Event – Volunteer Certificate
                    </p>
                  </GlassCard>

                </div>
              </motion.div>
            )}
          </AnimatePresence>

        </section>
      </main>
    </ActivitiesErrorBoundary>
  );
}
