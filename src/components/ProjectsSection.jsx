import { useState } from "react";
import { FaExternalLinkAlt, FaGithub, FaTerminal } from "react-icons/fa";
import { projects } from "../data/projects";
import { profile } from "../data/profile";
import GlassCard from "./GlassCard";
import SectionHeader from "./SectionHeader";
import TiltCard from "./TiltCard";

const CATEGORIES = ["All", "Backend", "AI", "Full-stack"];

export default function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProjects =
    selectedCategory === "All"
      ? projects
      : projects.filter((project) => project.category === selectedCategory);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-20 sm:py-24">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <SectionHeader
          index="03"
          command="git log --projects"
          title="Projects"
          subtitle="Backend systems, asynchronous pipelines, AI integrations, and full-stack applications."
        />

        {/* Category filter chips */}
        <div
          role="group"
          aria-label="Filter projects by category"
          className="flex flex-wrap gap-2 pb-2 md:pb-12"
        >
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                aria-pressed={active}
                className={`px-3.5 py-1.5 rounded-lg font-mono text-xs font-semibold border transition-colors ${
                  active
                    ? "bg-terminal-green text-terminal-bg border-terminal-green"
                    : "bg-terminal-surface text-gray-300 border-terminal-green/25 hover:border-terminal-green/60 hover:text-terminal-green"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProjects.map((project) => {
          const hasLive = Boolean(project.live && project.live !== "#");

          return (
            <TiltCard key={project.id} className="h-full">
              <GlassCard className="h-full flex flex-col">
                {/* Preview banner: WebP screenshot or terminal preview */}
                <div className="relative h-44 rounded-xl overflow-hidden border border-terminal-green/20 bg-[#04070a] mb-5">
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={`${project.title} preview`}
                      width={640}
                      height={360}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full p-4 flex flex-col justify-between font-mono text-xs bg-gradient-to-br from-[#04070a] via-[#0a140f] to-[#04070a]">
                      <div className="flex items-center gap-1.5 text-gray-400">
                        <FaTerminal aria-hidden="true" className="text-terminal-green" />
                        <span>{project.id}.sh</span>
                      </div>

                      {project.terminalLines ? (
                        <div className="space-y-1 text-[11px] leading-relaxed text-terminal-green/90">
                          {project.terminalLines.map((line, idx) => (
                            <p key={idx} className="truncate">
                              {line}
                            </p>
                          ))}
                        </div>
                      ) : (
                        <div className="space-y-1 text-[11px] text-gray-300">
                          <p className="text-terminal-cyan">
                            $ status: {project.isPlaceholder ? "PENDING_DETAILS" : "HACKATHON_BUILD"}
                          </p>
                          <p className="text-gray-400 truncate">
                            stack: {project.tech.join(" · ")}
                          </p>
                        </div>
                      )}
                    </div>
                  )}

                  <span className="absolute top-2.5 right-2.5 px-2.5 py-0.5 rounded-md bg-[#04070a]/90 border border-terminal-cyan/40 font-mono text-[11px] text-terminal-cyan">
                    {project.category}
                  </span>
                </div>

                {/* Title & description */}
                <h3 className="text-lg font-bold text-white leading-snug">
                  {project.title}
                </h3>

                <p className="mt-2 text-sm text-gray-300 line-clamp-2 leading-relaxed">
                  {project.description}
                </p>

                {/* Tech chips */}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-0.5 rounded-md bg-terminal-green/10 border border-terminal-green/25 font-mono text-[11px] text-terminal-green"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div className="mt-auto pt-5 flex items-center gap-3">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-terminal-green/40 bg-terminal-surface text-gray-100 hover:bg-terminal-green hover:text-terminal-bg font-mono text-xs font-semibold transition-colors"
                  >
                    <FaGithub aria-hidden="true" />
                    <span>GitHub</span>
                  </a>

                  {hasLive && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-terminal-cyan/50 bg-terminal-cyan/10 text-terminal-cyan hover:bg-terminal-cyan hover:text-terminal-bg font-mono text-xs font-semibold transition-colors"
                    >
                      <FaExternalLinkAlt aria-hidden="true" className="text-[10px]" />
                      <span>Live Demo</span>
                    </a>
                  )}
                </div>
              </GlassCard>
            </TiltCard>
          );
        })}
      </div>

      <div className="mt-10 text-center">
        <a
          href={profile.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-terminal-green/35 bg-terminal-surface text-terminal-green hover:bg-terminal-green/10 font-mono text-xs sm:text-sm font-semibold transition-colors"
        >
          <FaGithub aria-hidden="true" />
          <span>Explore more repositories on GitHub</span>
        </a>
      </div>
    </div>
  );
}
