import { FaBriefcase, FaMapMarkerAlt } from "react-icons/fa";
import { experience } from "../data/experience";
import SectionHeader from "./SectionHeader";
import TimelineItem from "./TimelineItem";

export default function ExperienceTimeline() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-20 sm:py-24">
      <SectionHeader
        index="04"
        command="cat experience.log"
        title="Experience"
        subtitle="Industry internship and practical engineering work."
      />

      <div className="relative">
        <div
          aria-hidden="true"
          className="absolute left-3 sm:left-4 top-2 bottom-2 w-0.5 bg-gradient-to-b from-terminal-green via-terminal-cyan to-transparent"
        />

        <div className="space-y-8">
          {experience.map((item, idx) => (
            <TimelineItem key={item.role} index={idx} accent="green">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                <div>
                  <div className="inline-flex items-center gap-2 font-mono text-xs text-terminal-green mb-1.5">
                    <FaBriefcase aria-hidden="true" />
                    <span>{item.company}</span>
                    <span className="text-gray-400">·</span>
                    <span className="inline-flex items-center gap-1 text-gray-400">
                      <FaMapMarkerAlt aria-hidden="true" className="text-[10px]" />
                      {item.location}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-white">{item.role}</h3>
                </div>

                <div className="font-mono text-xs text-terminal-cyan bg-terminal-cyan/10 border border-terminal-cyan/30 px-3 py-1 rounded-lg self-start shrink-0">
                  {item.period} · {item.duration}
                </div>
              </div>

              <p className="mt-3 text-sm sm:text-base text-gray-300 leading-relaxed">
                {item.summary}
              </p>

              <ul className="mt-4 space-y-2 text-sm text-gray-300">
                {item.highlights.map((point, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span className="text-terminal-green font-mono mt-0.5" aria-hidden="true">
                      &gt;
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap gap-2">
                {item.tech.map((t) => (
                  <span
                    key={t}
                    className="px-2.5 py-1 rounded-md bg-terminal-green/10 border border-terminal-green/25 font-mono text-xs text-terminal-green"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </TimelineItem>
          ))}
        </div>
      </div>
    </div>
  );
}
