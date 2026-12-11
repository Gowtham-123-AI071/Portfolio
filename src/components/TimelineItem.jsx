import { m, useReducedMotion } from "framer-motion";
import GlassCard from "./GlassCard";

export default function TimelineItem({ index = 0, accent = "green", children }) {
  const shouldReduceMotion = useReducedMotion();

  const dotClass =
    accent === "cyan"
      ? "bg-terminal-cyan shadow-cyan"
      : accent === "magenta"
      ? "bg-terminal-magenta shadow-magenta"
      : "bg-terminal-green shadow-neon";

  if (shouldReduceMotion) {
    return (
      <div className="relative pl-10 sm:pl-12">
        <span
          aria-hidden="true"
          className={`absolute left-1.5 sm:left-2.5 top-7 w-4 h-4 rounded-full border-2 border-[#04070a] ${dotClass}`}
        />
        <GlassCard>{children}</GlassCard>
      </div>
    );
  }

  return (
    <m.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.38, delay: index * 0.08, ease: "easeOut" }}
      viewport={{ once: true, amount: 0.15 }}
      className="relative pl-10 sm:pl-12"
    >
      <span
        aria-hidden="true"
        className={`absolute left-1.5 sm:left-2.5 top-7 w-4 h-4 rounded-full border-2 border-[#04070a] ${dotClass}`}
      />
      <GlassCard>{children}</GlassCard>
    </m.div>
  );
}
