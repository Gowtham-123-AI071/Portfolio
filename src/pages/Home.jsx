import React from "react";
import HeroSection from "../components/HeroSection";
import AboutSection from "../components/AboutSection";
import Skills from "../components/Skills";
import ProjectsSection from "../components/ProjectsSection";
import ExperienceTimeline from "../components/ExperienceTimeline";
import EducationTimeline from "../components/EducationTimeline";
import AchievementsSection from "../components/AchievementsSection";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import Section from "../components/Section";

class HomeErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error("Home page render error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-[#04070a] text-gray-100 px-6">
          <div className="terminal-card rounded-2xl p-8 max-w-md text-center">
            <h1 className="font-mono text-xl font-bold text-terminal-green">
              Render Error
            </h1>
            <p className="mt-2 text-sm text-gray-300">
              Something went wrong while loading the portfolio. Please refresh the page.
            </p>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

export default function Home() {
  return (
    <HomeErrorBoundary>
      <main id="main-content" className="relative z-10">
        <HeroSection />
        <Section id="about"><AboutSection /></Section>
        <Section id="skills"><Skills /></Section>
        <Section id="projects"><ProjectsSection /></Section>
        <Section id="experience"><ExperienceTimeline /></Section>
        <Section id="education"><EducationTimeline /></Section>
        <Section id="achievements"><AchievementsSection /></Section>
        <Section id="contact"><Contact /></Section>
      </main>
      <Footer />
    </HomeErrorBoundary>
  );
}
