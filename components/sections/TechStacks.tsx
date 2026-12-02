
"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  SiReact,
  SiTailwindcss,
  SiNodedotjs,
  SiElectron,
  SiHtml5,
  SiCss,
  SiBootstrap,
  SiPhp,
  SiWordpress,
  SiPostman,
  SiMysql,
  SiShopify,
  SiPostgresql,
  SiLaravel,
  SiGit,
  SiTypescript
} from "react-icons/si";
import { MoreHorizontal, X, Sparkles, Code2 } from "lucide-react";

const technologies = [
  { name: "React", icon: SiReact },
  { name: "TypeScript", icon: SiTypescript },
  { name: "Laravel", icon: SiLaravel },
  { name: "PostgreSQL", icon: SiPostgresql },
  { name: "Tailwind CSS", icon: SiTailwindcss },
  { name: "Shopify", icon: SiShopify },
  { name: "Git", icon: SiGit },
  { name: "and more", icon: MoreHorizontal },
];


const additionalTools = [
  {
    name: "React Native",
    category: "Mobile Development",
    description: "Developing cross-platform mobile applications.",
    icon: SiReact,
  },
  {
    name: "Node.js",
    category: "Runtime",
    description: "JavaScript runtime for backend development.",
    icon: SiNodedotjs,
  },
  {
    name: "Electron.js",
    category: "Desktop Development",
    description: "Building cross-platform desktop applications.",
    icon: SiElectron,
  },
  {
    name: "HTML",
    category: "Markup",
    description: "Structuring web pages and application content.",
    icon: SiHtml5,
  },
  {
    name: "CSS",
    category: "Styling",
    description: "Styling and designing web interfaces.",
    icon: SiCss,
  },
  {
    name: "Bootstrap",
    category: "CSS Framework",
    description: "Building responsive layouts and UI components.",
    icon: SiBootstrap,
  },
  {
    name: "PHP",
    category: "Backend",
    description: "Server-side scripting and web development.",
    icon: SiPhp,
  },
  {
    name: "WordPress",
    category: "CMS",
    description: "Building and managing content-driven websites.",
    icon: SiWordpress,
  },
  {
    name: "Postman",
    category: "API Development",
    description: "Testing and debugging API endpoints.",
    icon: SiPostman,
  },
  {
    name: "MySQL",
    category: "Database",
    description: "Managing relational databases and queries.",
    icon: SiMysql,
  },
  {
    name: "Shopify Theme Development",
    category: "E-commerce Development",
    description: "Customizing themes using Liquid, HTML, CSS, and JavaScript.",
    icon: Code2,
  },
];


const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.09,
      delayChildren: 0.15,
    },
  },
};

const cardVariants = {
  hidden: (index: number) => ({
    opacity: 0,
    x: index % 2 === 0 ? -35 : 35,
    y: index % 3 === 0 ? 30 : -20,
    scale: 0.85,
    rotate: index % 2 === 0 ? -5 : 5,
  }),
  visible: {
    opacity: 1,
    x: 0,
    y: 0,
    scale: 1,
    rotate: 0,
    transition: {
      type: "spring" as const,
      stiffness: 120,
      damping: 14,
    },
  },
};

export default function TechStacks() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    document.addEventListener("keydown", handleEscape);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <section className="border-b border-border">
      <div className="mx-auto w-[calc(100%-3rem)] max-w-6xl py-7">

        {/* Section Heading */}
        <div className="mb-5 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
          <div>
            <span className="text-[10px] font-medium tracking-[0.2em] text-muted">
              TECH STACK
            </span>

            <h2 className="mt-1 text-2xl font-medium tracking-tight text-accent">
              Tools & Technologies
            </h2>
          </div>

          <p className="text-xs text-muted">
            The tools I use to build, ship, and maintain applications.
          </p>
        </div>

        {/* Technology Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8"
        >
          {technologies.map((tech, index) => {
            const Icon = tech.icon;
            const isMore = tech.name === "and more";

            const cardContent = (
              <>
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-accent/10 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                <motion.div
                  animate={{ y: [0, -3, 0] }}
                  transition={{
                    duration: 3 + index * 0.25,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: index * 0.15,
                  }}
                  className="relative z-10"
                >
                  <Icon
                    size={24}
                    className="text-accent transition-all duration-300 group-hover:scale-110 group-hover:drop-shadow-[0_0_8px_rgba(167,139,250,0.65)]"
                    aria-hidden="true"
                  />
                </motion.div>

                <span className="relative z-10 text-[10px] text-muted transition-colors duration-300 group-hover:text-foreground sm:text-xs">
                  {tech.name}
                </span>
              </>
            );

            const cardClassName =
              "group relative flex h-20 cursor-default flex-col items-center justify-center gap-2 overflow-hidden rounded-xl border border-border bg-surface transition-colors duration-300 hover:border-accent/50 hover:bg-surface-hover hover:shadow-[0_12px_35px_rgba(167,139,250,0.12)]";

            if (isMore) {
              return (
                <motion.button
                  key={tech.name}
                  type="button"
                  custom={index}
                  variants={cardVariants}
                  onClick={() => setIsOpen(true)}
                  whileHover={{
                    y: -8,
                    scale: 1.05,
                    rotate: 2,
                    transition: {
                      type: "spring",
                      stiffness: 300,
                      damping: 15,
                    },
                  }}
                  whileTap={{ scale: 0.96 }}
                  className={`${cardClassName} cursor-pointer`}
                  aria-label="View more technologies"
                >
                  {cardContent}
                </motion.button>
              );
            }

            return (
              <motion.div
                key={tech.name}
                custom={index}
                variants={cardVariants}
                whileHover={{
                  y: -8,
                  scale: 1.05,
                  rotate: index % 2 === 0 ? 2 : -2,
                  transition: {
                    type: "spring",
                    stiffness: 300,
                    damping: 15,
                  },
                }}
                whileTap={{ scale: 0.96 }}
                className={cardClassName}
              >
                {cardContent}
              </motion.div>
            );
          })}
        </motion.div>
      </div>

      {/* Additional Technologies Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/70 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, y: 25, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 15, scale: 0.97 }}
              transition={{
                type: "spring",
                stiffness: 260,
                damping: 24,
              }}
              onClick={(event) => event.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="toolkit-title"
              className="relative my-auto w-full max-w-xl overflow-hidden rounded-2xl border border-border bg-background p-5 shadow-2xl sm:p-7"
            >
              {/* Decorative Background */}
              <div className="pointer-events-none absolute -right-20 -top-24 h-56 w-56 rounded-full bg-accent/10 blur-3xl" />

              {/* Modal Header */}
              <div className="relative flex items-start justify-between">
                <div>
                  <span className="text-[10px] font-medium tracking-[0.2em] text-muted">
                    BEYOND THE BASICS
                  </span>

                  <h3
                    id="toolkit-title"
                    className="mt-2 text-xl font-medium tracking-tight text-accent sm:text-2xl"
                  >
                    More tools in my toolkit.
                  </h3>

                  <p className="mt-2 max-w-sm text-xs leading-relaxed text-muted">
                    Additional technologies and tools I use throughout
                    development, testing, and deployment.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Close modal"
                  className="rounded-lg border border-border p-2 text-muted transition-colors hover:border-accent/40 hover:bg-surface hover:text-foreground"
                >
                  <X size={17} />
                </button>
              </div>

              {/* Additional Tool List */}
              <div className="relative mt-7 grid gap-3 sm:grid-cols-2">
                {additionalTools.map((tool, index) => {
                  const Icon = tool.icon;

                  return (
                    <motion.div
                      key={tool.name}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        delay: 0.08 + index * 0.07,
                        duration: 0.35,
                      }}
                      className="flex items-start gap-3 rounded-xl border border-border bg-surface p-3 transition-colors duration-200 hover:border-accent/40 hover:bg-surface-hover"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-background">
                        <Icon size={21} className="text-accent" />
                      </div>

                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <h4 className="text-sm font-medium text-foreground">
                            {tool.name}
                          </h4>
                          <span className="text-[9px] text-muted">
                            {tool.category}
                          </span>
                        </div>

                        <p className="mt-1 text-[11px] leading-relaxed text-muted">
                          {tool.description}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              {/* Modal Footer */}
              <div className="relative mt-6 flex items-center justify-between border-t border-border pt-4">
                <span className="text-[10px] text-muted">
                  Always learning, always building.
                </span>

                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="text-xs font-medium text-accent transition-colors hover:text-foreground"
                >
                  Got it
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
