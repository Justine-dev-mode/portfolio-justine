
"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";

interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  description: string;
}

const experiences: ExperienceItem[] = [
  {
    role: "Theme Developer",
    company: "Elixir",
    period: "Nov 2026 – Present",
    description:
      "Provided technical support for Shopify themes, diagnosing issues involving Liquid, JavaScript, CSS, and HTML. Implemented targeted fixes, resolved third-party app conflicts, and maintained existing theme functionality.",
  },
  {
    role: "Web Developer",
    company: "Traffic Radius",
    period: "Oct 2025 – Nov 2026",
    description:
      "Developed and maintained responsive websites using HTML, CSS, JavaScript, and modern frameworks. Integrated APIs and third-party services, customized WordPress and Shopify sites, and resolved front-end and back-end issues across browsers and devices.",
  },
  {
    role: "Web Developer",
    company: "iPhitech Digital Solutions",
    period: "Jul 2024 – Aug 2025",
    description:
      "Developed and maintained e-commerce, advertising, WordPress, and Shopify websites. Provided ongoing site maintenance, assisted colleagues with technical challenges, and supervised web development interns.",
  },
  {
    role: "IT Intern",
    company: "iPhitech Digital Solutions",
    period: "Apr 2023 – May 2024",
    description:
      "Developed websites using various content management systems and platforms, including WordPress with Elementor and Oxygen, as well as Shopify.",
  },
];

export default function Experience() {
  const timelineRef = useRef<HTMLDivElement>(null);

  // Track scrolling progress through the timeline
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 90%", "end 90%"],
  });

  // Smooth out the progress animation
  const lineProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    mass: 0.3,
  });

  return (
    <section id="experience" className="border-b border-border">
      <div className="mx-auto grid w-[calc(100%-3rem)] max-w-6xl grid-cols-1 gap-8 py-10 md:grid-cols-[0.8fr_1.6fr] md:gap-12 md:py-8">

        {/* Section Heading */}
        <div className="md:content-center">
          <span className="text-[10px] font-medium tracking-[0.2em] text-muted">
            EXPERIENCE
          </span>

          <h2 className="mt-1 text-2xl font-medium tracking-tight text-accent">
            Work History
          </h2>

          <p className="mt-3 max-w-xs text-xs leading-relaxed text-muted">
            A background spanning technical support, financial systems,
            and Shopify development.
          </p>
        </div>

        {/* Experience Timeline */}
        <div ref={timelineRef} className="relative">

          {/* Base Timeline */}
          <div className="absolute bottom-3 left-[5px] top-2 w-px bg-border" />

          {/* Animated Timeline Fill */}
          <motion.div
            style={{
              scaleY: lineProgress,
              transformOrigin: "top",
            }}
            className="absolute bottom-3 left-[5px] top-2 w-px bg-accent shadow-[0_0_8px_rgba(180,150,255,0.5)]"
          />

          <div className="flex flex-col gap-5">
            {experiences.map((experience, index) => (
              <motion.div
                key={`${experience.company}-${experience.role}`}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.5,
                  delay: 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative pl-7"
              >
                {/* Timeline Dot */}
                <motion.div
                  initial={{ scale: 0.7 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{
                    type: "spring",
                    stiffness: 200,
                    damping: 12,
                  }}
                  className="absolute left-0 top-1 flex size-[11px] items-center justify-center rounded-full border border-accent bg-background"
                >
                  <div className="size-[5px] rounded-full bg-accent" />
                </motion.div>

                {/* Experience Content */}
                <div>
                  <h3 className="text-[13px] font-medium text-foreground">
                    {experience.role}
                  </h3>

                  <p className="mt-0.5 text-[10px] text-accent">
                    {experience.company}
                  </p>

                  <p className="mt-0.5 text-[10px] text-muted">
                    {experience.period}
                  </p>

                  <p className="mt-1 max-w-xl text-xs leading-snug text-muted">
                    {experience.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
