import {
  FaBrain,
  FaCode,
  FaDocker,
  FaGitAlt,
  FaGithub,
  FaJava,
  FaNodeJs,
  FaPython,
  FaReact,
} from "react-icons/fa";
import {
  SiC,
  SiCelery,
  SiCplusplus,
  SiCss3,
  SiFastapi,
  SiFlask,
  SiHtml5,
  SiJavascript,
  SiJsonwebtokens,
  SiLangchain,
  SiMysql,
  SiOpenai,
  SiPostgresql,
  SiPostman,
  SiRedis,
} from "react-icons/si";
import { TbApi } from "react-icons/tb";
import { VscVscode } from "react-icons/vsc";
import { skillGroups } from "../data/skills";
import GlassCard from "./GlassCard";
import SectionHeader from "./SectionHeader";

const SKILL_ICONS = {
  Java: FaJava,
  Python: FaPython,
  C: SiC,
  "C++": SiCplusplus,
  FastAPI: SiFastapi,
  Flask: SiFlask,
  "Node.js": FaNodeJs,
  "REST APIs": TbApi,
  JWT: SiJsonwebtokens,
  Celery: SiCelery,
  PostgreSQL: SiPostgresql,
  MySQL: SiMysql,
  Redis: SiRedis,
  React: FaReact,
  JavaScript: SiJavascript,
  HTML: SiHtml5,
  CSS: SiCss3,
  OpenAI: SiOpenai,
  LLaMA: FaBrain,
  "Machine Learning": FaBrain,
  LangChain: SiLangchain,
  Git: FaGitAlt,
  GitHub: FaGithub,
  Docker: FaDocker,
  Postman: SiPostman,
  "VS Code": VscVscode,
};

const ACCENT_STYLES = {
  green: {
    heading: "text-terminal-green",
    badge: "border-terminal-green/30 hover:border-terminal-green/70 hover:bg-terminal-green/10",
    icon: "text-terminal-green",
  },
  cyan: {
    heading: "text-terminal-cyan",
    badge: "border-terminal-cyan/30 hover:border-terminal-cyan/70 hover:bg-terminal-cyan/10",
    icon: "text-terminal-cyan",
  },
  magenta: {
    heading: "text-terminal-magenta",
    badge: "border-terminal-magenta/30 hover:border-terminal-magenta/70 hover:bg-terminal-magenta/10",
    icon: "text-terminal-magenta",
  },
};

export default function Skills() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-20 sm:py-24">
      <SectionHeader
        index="02"
        command="ls ./skills --grouped"
        title="Technical Skills"
        subtitle="Core languages, backend frameworks, data stores, frontend tools, and applied AI stack."
      />

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {skillGroups.map((group) => {
          const style = ACCENT_STYLES[group.accent] || ACCENT_STYLES.green;
          return (
            <GlassCard key={group.category}>
              <h3 className={`font-mono text-base font-bold mb-4 flex items-center justify-between ${style.heading}`}>
                <span>{group.category}</span>
                <span className="text-xs text-gray-400 font-normal">
                  [{group.items.length}]
                </span>
              </h3>

              <div className="grid grid-cols-2 gap-2.5">
                {group.items.map((skill) => {
                  const Icon = SKILL_ICONS[skill] || FaCode;
                  return (
                    <div
                      key={skill}
                      className={`flex items-center gap-2.5 px-3 py-2.5 rounded-xl border bg-[#04070a]/70 text-gray-200 text-xs sm:text-sm font-medium transition-colors ${style.badge}`}
                    >
                      <Icon aria-hidden="true" className={`shrink-0 text-base ${style.icon}`} />
                      <span className="truncate">{skill}</span>
                    </div>
                  );
                })}
              </div>
            </GlassCard>
          );
        })}
      </div>
    </div>
  );
}
