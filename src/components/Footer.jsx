import { FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa";
import { Link } from "react-router-dom";
import { profile } from "../data/profile";

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-terminal-green/20 bg-[#04070a]/95">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="text-center md:text-left">
          <p className="font-mono text-sm text-gray-200">
            <span className="text-terminal-green">&gt;_</span> {profile.name} —{" "}
            <span className="text-gray-400">{profile.location}</span>
          </p>
          <p className="mt-1 text-xs text-gray-400 font-mono">
            © {new Date().getFullYear()} {profile.name}. Built with React, Tailwind CSS, Framer Motion &amp; Vite.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-5 font-mono text-xs text-gray-300">
          <a href="#projects" className="hover:text-terminal-green transition-colors">
            Projects
          </a>
          <a href="#experience" className="hover:text-terminal-green transition-colors">
            Experience
          </a>
          <a href="#contact" className="hover:text-terminal-green transition-colors">
            Contact
          </a>
          <Link to="/resume" className="hover:text-terminal-green transition-colors">
            Resume
          </Link>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="w-10 h-10 rounded-lg border border-terminal-green/30 bg-terminal-surface flex items-center justify-center text-gray-200 hover:text-terminal-green hover:border-terminal-green transition-colors"
          >
            <FaGithub aria-hidden="true" size={18} />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="w-10 h-10 rounded-lg border border-terminal-green/30 bg-terminal-surface flex items-center justify-center text-gray-200 hover:text-terminal-cyan hover:border-terminal-cyan transition-colors"
          >
            <FaLinkedin aria-hidden="true" size={18} />
          </a>
          <a
            href={`mailto:${profile.email}`}
            aria-label="Send email"
            className="w-10 h-10 rounded-lg border border-terminal-green/30 bg-terminal-surface flex items-center justify-center text-gray-200 hover:text-terminal-magenta hover:border-terminal-magenta transition-colors"
          >
            <FaEnvelope aria-hidden="true" size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
}
