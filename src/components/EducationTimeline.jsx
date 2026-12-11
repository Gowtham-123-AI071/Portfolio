import { education } from "../data/education";
import SectionHeader from "./SectionHeader";
import TimelineItem from "./TimelineItem";

const ACCENTS = ["green", "cyan", "magenta"];

export default function EducationTimeline() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-20 sm:py-24">
      <SectionHeader
        index="05"
        command="cat education.log"
        title="Education"
        subtitle="Academic background in Computer Science, Mathematics, and AI & Machine Learning."
      />

      <div className="relative">
        <div
          aria-hidden="true"
          className="absolute left-3 sm:left-4 top-2 bottom-2 w-0.5 bg-gradient-to-b from-terminal-green via-terminal-cyan to-terminal-magenta/40"
        />

        <div className="space-y-8">
          {education.map((edu, i) => (
            <TimelineItem
              key={edu.title}
              index={i}
              accent={ACCENTS[i % ACCENTS.length]}
            >
              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                {edu.logo && (
                  <div className="w-12 h-12 rounded-xl bg-white p-1.5 flex items-center justify-center shrink-0 border border-terminal-green/30">
                    <img
                      src={edu.logo}
                      alt={`${edu.place} logo`}
                      width={40}
                      height={40}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-contain"
                    />
                  </div>
                )}

                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-mono text-xs sm:text-sm text-terminal-cyan font-semibold">
                      {edu.place}
                    </p>
                    <span className="font-mono text-xs text-terminal-green bg-terminal-green/10 border border-terminal-green/30 px-2.5 py-0.5 rounded-md">
                      {edu.year}
                    </span>
                  </div>

                  <h3 className="mt-1 text-lg sm:text-xl font-bold text-white">
                    {edu.title}
                  </h3>

                  <p className="mt-1 font-mono text-sm text-gray-200">
                    Score: <span className="text-terminal-green font-semibold">{edu.score}</span>
                  </p>

                  {edu.highlights?.length > 0 && (
                    <p className="mt-2 text-sm text-gray-400">
                      {edu.highlights[0]}
                    </p>
                  )}
                </div>
              </div>
            </TimelineItem>
          ))}
        </div>
      </div>
    </div>
  );
}
