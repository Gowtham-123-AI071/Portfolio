import { Suspense, lazy, useEffect } from "react";
import { LazyMotion, MotionConfig, domAnimation } from "framer-motion";
import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";

const Resume = lazy(() => import("./pages/Resume"));

function CursorGlow() {
  useEffect(() => {
    if (typeof window === "undefined" || typeof document === "undefined") return;

    const isTouchOrReduced =
      window.matchMedia("(hover: none), (pointer: coarse)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (isTouchOrReduced) return;

    let frameId = null;
    let latestX = window.innerWidth / 2;
    let latestY = window.innerHeight / 2;

    const commit = () => {
      frameId = null;
      document.documentElement.style.setProperty("--mx", `${latestX}px`);
      document.documentElement.style.setProperty("--my", `${latestY}px`);
    };

    const handleMouseMove = (e) => {
      latestX = e.clientX;
      latestY = e.clientY;
      if (frameId === null) {
        frameId = window.requestAnimationFrame(commit);
      }
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      if (frameId !== null) window.cancelAnimationFrame(frameId);
    };
  }, []);

  return <div aria-hidden="true" className="cursor-glow" />;
}

export default function App() {
  return (
    <LazyMotion features={domAnimation}>
      <MotionConfig reducedMotion="user">
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <CursorGlow />
        <Router>
          <Navbar />
          <Suspense
            fallback={
              <div className="min-h-screen bg-[#04070a] flex items-center justify-center font-mono text-sm text-terminal-green">
                Loading...
              </div>
            }
          >
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/resume" element={<Resume />} />
              <Route path="*" element={<Home />} />
            </Routes>
          </Suspense>
        </Router>
      </MotionConfig>
    </LazyMotion>
  );
}
