import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { FaBars, FaFileAlt, FaTimes } from "react-icons/fa";

const NAV_ITEMS = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "achievements", label: "Achievements" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState("hero");
  const [scrollProgress, setScrollProgress] = useState(0);
  const location = useLocation();
  const isHome = location.pathname === "/";

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    let frameId = null;

    const updateProgress = () => {
      frameId = null;
      const doc = document.documentElement;
      const maxScroll = doc.scrollHeight - window.innerHeight;
      const pct = maxScroll > 0 ? Math.min(100, Math.max(0, (window.scrollY / maxScroll) * 100)) : 0;
      setScrollProgress(pct);
    };

    const onScroll = () => {
      if (frameId === null) {
        frameId = window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frameId !== null) window.cancelAnimationFrame(frameId);
    };
  }, [location.pathname]);

  useEffect(() => {
    if (!isHome) {
      setActiveId("");
      return;
    }

    const sectionIds = ["hero", ...NAV_ITEMS.map((item) => item.id)];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isHome]);

  const hrefFor = (id) => (isHome ? `#${id}` : `/#${id}`);

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-[#04070a]/85 backdrop-blur-xl border-b border-terminal-green/20">
      {/* Scroll progress indicator */}
      <div
        aria-hidden="true"
        className="h-[2px] bg-gradient-to-r from-terminal-green via-terminal-cyan to-terminal-magenta transition-[width] duration-75"
        style={{ width: `${scrollProgress}%` }}
      />

      <nav
        aria-label="Primary Navigation"
        className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4"
      >
        <a
          href={hrefFor("hero")}
          className="font-mono text-base sm:text-lg font-bold tracking-tight text-white hover:text-terminal-green transition-colors flex items-center gap-2 shrink-0"
        >
          <span className="text-terminal-green">&gt;_</span>
          <span>Gowtham R</span>
        </a>

        {/* Desktop links */}
        <div className="hidden lg:flex items-center gap-1 font-mono text-xs xl:text-sm">
          {NAV_ITEMS.map((item) => {
            const active = isHome && activeId === item.id;
            return (
              <a
                key={item.id}
                href={hrefFor(item.id)}
                className={`px-3 py-1.5 rounded-lg transition-colors whitespace-nowrap ${
                  active
                    ? "text-terminal-green bg-terminal-green/10 border border-terminal-green/40"
                    : "text-gray-300 hover:text-terminal-green hover:bg-white/5 border border-transparent"
                }`}
              >
                {item.label}
              </a>
            );
          })}

          <Link
            to="/resume"
            className={`ml-2 inline-flex items-center gap-2 px-4 py-1.5 rounded-lg font-semibold transition-all whitespace-nowrap border ${
              location.pathname === "/resume"
                ? "bg-terminal-green text-terminal-bg border-terminal-green"
                : "bg-terminal-green/10 text-terminal-green border-terminal-green/50 hover:bg-terminal-green hover:text-terminal-bg"
            }`}
          >
            <FaFileAlt aria-hidden="true" className="text-xs" />
            <span>Resume</span>
          </Link>
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-drawer"
          className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-terminal-green/35 text-terminal-green hover:bg-terminal-green/10 transition-colors shrink-0"
        >
          {menuOpen ? <FaTimes aria-hidden="true" /> : <FaBars aria-hidden="true" />}
        </button>
      </nav>

      {/* Mobile drawer */}
      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          role="region"
          aria-label="Mobile Navigation"
          className="lg:hidden border-t border-terminal-green/20 bg-[#04070a]/95 backdrop-blur-xl px-4 py-4 space-y-1.5 font-mono text-sm"
        >
          {NAV_ITEMS.map((item) => {
            const active = isHome && activeId === item.id;
            return (
              <a
                key={item.id}
                href={hrefFor(item.id)}
                onClick={() => setMenuOpen(false)}
                className={`block px-3 py-2.5 rounded-lg transition-colors ${
                  active
                    ? "text-terminal-green bg-terminal-green/10 border border-terminal-green/40"
                    : "text-gray-200 hover:text-terminal-green hover:bg-white/5"
                }`}
              >
                <span className="text-terminal-green/70 mr-2">$</span>
                cd #{item.id}
              </a>
            );
          })}

          <Link
            to="/resume"
            onClick={() => setMenuOpen(false)}
            className="mt-2 flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-lg bg-terminal-green text-terminal-bg font-bold"
          >
            <FaFileAlt aria-hidden="true" />
            <span>View / Download Resume</span>
          </Link>
        </div>
      )}
    </header>
  );
}
