import { profile } from "../data/profile";
import GlassCard from "./GlassCard";
import SectionHeader from "./SectionHeader";

export default function AboutSection() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-20 sm:py-24">
      <SectionHeader
        index="01"
        command="cat about.md"
        title="About Me"
      />

      <div className="flex flex-col lg:grid lg:grid-cols-12 gap-8 items-start">
        <GlassCard className="w-full min-w-0 lg:col-span-7">
          <div className="flex items-center gap-2 pb-4 mb-4 border-b border-terminal-green/15 font-mono text-xs text-gray-400">
            <span className="w-2.5 h-2.5 rounded-full bg-terminal-magenta/80" aria-hidden="true" />
            <span className="w-2.5 h-2.5 rounded-full bg-terminal-cyan/80" aria-hidden="true" />
            <span className="w-2.5 h-2.5 rounded-full bg-terminal-green/80" aria-hidden="true" />
            <span className="ml-2">~/profile/README.md</span>
          </div>

          <p className="text-gray-200 text-base sm:text-lg leading-relaxed">
            {profile.summary}
          </p>

          <p className="mt-4 text-gray-400 text-sm sm:text-base leading-relaxed">
            Currently pursuing my final-year <span className="text-gray-200 font-medium">B.E. in Artificial Intelligence &amp; Machine Learning</span> at{" "}
            <span className="text-terminal-cyan">BMS College of Engineering, Bengaluru</span> (2023–2027), focusing on asynchronous backend architectures, database reliability, and practical LLM-driven applications.
          </p>
        </GlassCard>

        <div className="w-full min-w-0 lg:col-span-5 grid grid-cols-2 gap-4">
          {profile.stats.map((stat) => (
            <GlassCard key={stat.label} className="p-5">
              <p className="font-mono text-xs uppercase tracking-wider text-terminal-cyan">
                {stat.label}
              </p>
              <p className="mt-2 font-mono text-3xl sm:text-4xl font-bold text-terminal-green">
                {stat.value}
              </p>
              <p className="mt-1 text-xs text-gray-400">
                {stat.detail}
              </p>
            </GlassCard>
          ))}
        </div>
      </div>
    </div>
  );
}
