import { m, useReducedMotion } from "framer-motion";

export default function Section({ id, children, className = "" }) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return (
      <section id={id} className={`w-full scroll-mt-24 ${className}`}>
        {children}
      </section>
    );
  }

  return (
    <m.section
      id={id}
      initial={{ y: 20, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      viewport={{ once: true, amount: 0.1 }}
      className={`w-full scroll-mt-24 ${className}`}
    >
      {children}
    </m.section>
  );
}
