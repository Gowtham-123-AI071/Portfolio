import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { FaDownload, FaEnvelope, FaGithub, FaLinkedin, FaTerminal } from "react-icons/fa";
import { profile } from "../data/profile";

const TYPING_PHRASES = [
  "Software Engineer | Backend | AI/ML",
  "FastAPI · Celery · PostgreSQL · Redis",
  "Building Reliable AI-Powered Systems",
];

export default function HeroSection() {
  const shouldReduceMotion = useReducedMotion();
  const [typingActive, setTypingActive] = useState(false);
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(TYPING_PHRASES[0].length);
  const [isDeleting, setIsDeleting] = useState(false);

  // Delay cycling start so initial page load & TBT stay clean
  useEffect(() => {
    if (shouldReduceMotion) return;
    const starter = setTimeout(() => {
      setTypingActive(true);
      setIsDeleting(true);
    }, 2200);
    return () => clearTimeout(starter);
  }, [shouldReduceMotion]);

  useEffect(() => {
    if (shouldReduceMotion || !typingActive) return;

    const current = TYPING_PHRASES[phraseIndex];
    let timeout;

    if (!isDeleting && charIndex < current.length) {
      timeout = setTimeout(() => setCharIndex((c) => c + 1), 45);
    } else if (!isDeleting && charIndex === current.length) {
      timeout = setTimeout(() => setIsDeleting(true), 1800);
    } else if (isDeleting && charIndex > 0) {
      timeout = setTimeout(() => setCharIndex((c) => c - 1), 24);
    } else {
      setIsDeleting(false);
      setPhraseIndex((i) => (i + 1) % TYPING_PHRASES.length);
    }

    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, phraseIndex, shouldReduceMotion, typingActive]);

  const typedText = shouldReduceMotion
    ? TYPING_PHRASES[0]
    : TYPING_PHRASES[phraseIndex].slice(0, charIndex);

  return (
    <section
      id="hero"
      className="relative min-h-[calc(100vh-4rem)] flex items-center pt-24 pb-16 sm:pt-28 sm:pb-20 overflow-x-clip"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 w-full flex flex-col lg:grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Left column: identity, typing subtitle, CTAs, terminal card */}
        <div className="w-full min-w-0 lg:col-span-7 text-left order-2 lg:order-1">
          <div className="inline-flex max-w-full items-center gap-2 px-3 py-1 rounded-full border border-terminal-green/35 bg-terminal-green/10 font-mono text-[11px] sm:text-xs text-terminal-green mb-5">
            <span className="w-2 h-2 rounded-full bg-terminal-green shrink-0" aria-hidden="true" />
            <span className="truncate">STATUS: AVAILABLE FOR SOFTWARE &amp; AI/ML ROLES</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white break-words">
            <span className="text-terminal-green">&gt;</span>{" "}
            <span className="bg-gradient-to-r from-white via-terminal-green to-terminal-cyan bg-clip-text text-transparent">
              {profile.name}
            </span>
          </h1>

          <p
            className="mt-4 min-h-[2rem] font-mono text-sm sm:text-xl text-terminal-cyan break-words"
            aria-live="off"
          >
            <span>{typedText}</span>
            {!shouldReduceMotion && (
              <span
                aria-hidden="true"
                className="inline-block w-2 h-4 sm:h-5 bg-terminal-green ml-1.5 align-middle animate-pulse"
              />
            )}
          </p>

          <p className="mt-4 text-gray-300 text-sm sm:text-lg leading-relaxed max-w-2xl">
            {profile.summary}
          </p>

          {/* CTAs */}
          <div className="mt-7 flex flex-wrap items-center gap-3 sm:gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 sm:py-3 rounded-xl bg-terminal-green text-terminal-bg font-mono font-bold text-xs sm:text-sm hover:shadow-neon-strong transition-shadow"
            >
              <FaTerminal aria-hidden="true" />
              <span>View Projects</span>
            </a>

            <a
              href={profile.resumePath}
              download={profile.resumeFileName}
              className="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 sm:py-3 rounded-xl border border-terminal-cyan/60 bg-terminal-cyan/10 text-terminal-cyan font-mono font-semibold text-xs sm:text-sm hover:bg-terminal-cyan/20 transition-colors"
            >
              <FaDownload aria-hidden="true" />
              <span>Download Resume</span>
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 sm:py-3 rounded-xl border border-terminal-green/35 bg-terminal-surface text-gray-100 font-mono font-semibold text-xs sm:text-sm hover:border-terminal-green hover:text-terminal-green transition-colors"
            >
              <FaEnvelope aria-hidden="true" />
              <span>Contact</span>
            </a>
          </div>

          {/* Social links */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Gowtham R on GitHub"
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-terminal-green/25 bg-terminal-surface/80 text-gray-300 hover:text-terminal-green hover:border-terminal-green/60 font-mono text-xs transition-colors"
            >
              <FaGithub aria-hidden="true" size={16} />
              <span>GitHub</span>
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Gowtham R on LinkedIn"
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-terminal-green/25 bg-terminal-surface/80 text-gray-300 hover:text-terminal-cyan hover:border-terminal-cyan/60 font-mono text-xs transition-colors"
            >
              <FaLinkedin aria-hidden="true" size={16} />
              <span>LinkedIn</span>
            </a>
            <a
              href={`mailto:${profile.email}`}
              aria-label="Email Gowtham R"
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-terminal-green/25 bg-terminal-surface/80 text-gray-300 hover:text-terminal-magenta hover:border-terminal-magenta/60 font-mono text-xs transition-colors"
            >
              <FaEnvelope aria-hidden="true" size={15} />
              <span>Email</span>
            </a>
          </div>

          {/* Terminal whoami / role.txt card */}
          <div className="mt-7 terminal-card rounded-xl p-4 font-mono text-xs sm:text-sm max-w-xl">
            <div className="flex items-center justify-between pb-2.5 mb-2.5 border-b border-terminal-green/15 text-gray-400">
              <span>{profile.handle}:~</span>
              <span className="text-[11px] text-terminal-green">bash</span>
            </div>
            <div className="space-y-1.5 break-words">
              <p>
                <span className="text-terminal-green">$</span>{" "}
                <span className="text-terminal-cyan">whoami</span>
              </p>
              <p className="text-gray-200 pl-3">{profile.terminalSnippet.whoami}</p>
              <p className="pt-1">
                <span className="text-terminal-green">$</span>{" "}
                <span className="text-terminal-cyan">cat</span> role.txt
              </p>
              <p className="text-gray-200 pl-3">{profile.terminalSnippet.role}</p>
            </div>
          </div>
        </div>

        {/* Right column: Neon-framed portrait */}
        <div className="w-full min-w-0 lg:col-span-5 flex justify-center order-1 lg:order-2">
          <div className="relative p-2 rounded-2xl border border-terminal-green/50 bg-[#0a0f0a] shadow-neon">
            <span aria-hidden="true" className="absolute -top-1.5 -left-1.5 w-5 h-5 border-t-2 border-l-2 border-terminal-green rounded-tl" />
            <span aria-hidden="true" className="absolute -top-1.5 -right-1.5 w-5 h-5 border-t-2 border-r-2 border-terminal-cyan rounded-tr" />
            <span aria-hidden="true" className="absolute -bottom-1.5 -left-1.5 w-5 h-5 border-b-2 border-l-2 border-terminal-cyan rounded-bl" />
            <span aria-hidden="true" className="absolute -bottom-1.5 -right-1.5 w-5 h-5 border-b-2 border-r-2 border-terminal-green rounded-br" />

            <div className="relative w-56 sm:w-64 lg:w-80 overflow-hidden rounded-xl bg-terminal-bg">
              <img
                src={profile.photo}
                alt="Portrait of Gowtham R"
                width={320}
                height={320}
                fetchPriority="high"
                decoding="async"
                className="w-full aspect-square object-cover object-top contrast-105 block"
              />
              <div className="px-3 py-2 bg-[#04070a]/95 border-t border-terminal-green/25 font-mono text-[11px] flex items-center justify-between gap-3">
                <span className="text-terminal-green truncate">id: gowtham_r</span>
                <span className="text-gray-400 shrink-0">Bengaluru, IN</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
