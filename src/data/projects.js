export const projects = [
  {
    id: "email-campaign-management",
    title: "Email Campaign Management System",
    category: "Full-stack",
    description:
      "Full-stack campaign platform with templates and recipient management; async email delivery via Celery + Redis with retries and per-email tracking.",
    tech: ["FastAPI", "React", "PostgreSQL", "Redis", "Celery", "Docker", "JWT"],
    image: null,
    terminalLines: [
      "$ celery -A app.worker worker --loglevel=info",
      "[queue] campaign_batch -> 202 Accepted (retry=3)",
      "[redis] tracking per-email delivery status: OK",
    ],
    github: "https://github.com/Gowtham5611",
    live: null,
  },
  {
    id: "smart-price-aggregator",
    title: "Smart Price Aggregator",
    category: "AI",
    description:
      "Scrapes and deduplicates product listings across e-commerce sites; features ML price-trend forecasts and an LLaMA chatbot.",
    tech: ["Python", "Flask", "ML", "LLaMA", "REST API"],
    image: "/images/projects/price-agg.webp",
    github: "https://github.com/Gowtham5611/Smart-Price-Aggregator-A-Cross-Platform-E-Commerce-Comparison-System",
    live: null,
  },
  {
    id: "enterprise-ai",
    title: "Enterprise AI",
    category: "AI",
    description:
      "[PLACEHOLDER: Project description, architecture highlights, and repository link will be updated shortly.]",
    tech: ["Python", "AI / LLM", "FastAPI"],
    image: null,
    github: "https://github.com/Gowtham5611",
    live: null,
    isPlaceholder: true,
  },
  {
    id: "community-scam-map",
    title: "Community Scam Map",
    category: "Full-stack",
    description:
      "Built at CyberForge hiring hackathon (Mitigata HQ, Bengaluru) with Team Gandadagudi to surface and map community-reported cyber scams.",
    tech: ["React", "REST API", "CyberForge Hackathon"],
    image: null,
    github: "https://github.com/Gowtham5611",
    live: null,
  },
  {
    id: "automated-email-sender",
    title: "Automated Email Sender",
    category: "Backend",
    description:
      "Automated bulk email sender in Python supporting dynamic templates, SMTP delivery, scheduling, and error logging.",
    tech: ["Python", "SMTP", "Automation"],
    image: "/images/projects/sender.webp",
    github: "https://github.com/Gowtham5611/Automated-Email-Sender",
    live: null,
  },
  {
    id: "developer-portfolio",
    title: "Developer Portfolio",
    category: "Full-stack",
    description:
      "Terminal-themed personal portfolio built with React, Tailwind CSS, Framer Motion, and Vite featuring responsive layouts and Web3Forms integration.",
    tech: ["React", "Tailwind", "Framer Motion", "Vite"],
    image: "/images/projects/portfolio.webp",
    github: "https://github.com/Gowtham5611/Portfolio",
    live: null,
  },
];
