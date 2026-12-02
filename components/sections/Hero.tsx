
"use client";

import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import Image from "next/image";
import { motion } from "motion/react";

import FadeIn from "@/components/animations/FadeIn";
import StaggerContainer from "@/components/animations/StaggerContainer";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative border-b border-border"
    >
      <div className="relative mx-auto grid min-h-[380px] w-[calc(100%-3rem)] max-w-6xl grid-cols-1 items-center gap-8 py-12 md:grid-cols-[1.1fr_0.9fr] md:gap-4 md:py-10 lg:min-h-[460px] lg:py-8">

        {/* Hero Content */}
        <StaggerContainer
          staggerDelay={0.13}
          initial="hidden"
          animate="visible"
          className="relative z-10 flex flex-col items-start"
        >
          <FadeIn trigger="load" delay={0.15}>
            <span className="mb-3 text-[10px] font-medium tracking-[0.2em] text-muted">
              HELLO, I'M
            </span>
          </FadeIn>

          <FadeIn trigger="load" delay={0.28}>
            <h1 className="text-3xl font-medium tracking-tight text-accent sm:text-4xl lg:text-5xl">
              Justine Castro
            </h1>
          </FadeIn>

          <FadeIn trigger="load" delay={0.4}>
            <h2 className="mt-1 text-xl font-normal tracking-tight text-muted sm:text-2xl">
              Web Developer
            </h2>
          </FadeIn>

          <FadeIn trigger="load" delay={0.52}>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
              A dedicated and adaptable developer with a strong willingness to learn, grow, and take on new challenges. Focused on building meaningful solutions, continuously improving technical skills, and contributing to the success of every project and team.
            </p>
          </FadeIn>

          {/* CTA Buttons */}
          <FadeIn trigger="load" delay={0.65}>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <Link
                href="#projects"
                className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-xs font-semibold text-background transition-colors hover:bg-accent-hover"
              >
                View Projects
                <ArrowRight size={15} />
              </Link>

              <Link
                href="#contact"
                className="inline-flex items-center gap-2 rounded-lg border border-muted/60 px-4 py-2.5 text-xs font-medium text-foreground transition-colors hover:border-accent hover:bg-surface"
              >
                Get in Touch
              </Link>
            </div>
          </FadeIn>

          {/* Social Links */}
          <FadeIn trigger="load" delay={0.78}>
            <div className="mt-5 flex items-center gap-5">
              <a
                href="https://github.com/Justine-dev-mode"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="text-muted transition-colors hover:text-accent"
              >
                <FaGithub size={18} />
              </a>

              <a
                href="https://linkedin.com/in/justine-castro-193366306"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="text-muted transition-colors hover:text-accent"
              >
                <FaLinkedin size={18} />
              </a>

              <Link
                href="#contact"
                aria-label="Contact me"
                className="text-muted transition-colors hover:text-accent"
              >
                <ArrowUpRight size={18} />
              </Link>
            </div>
          </FadeIn>
        </StaggerContainer>

        {/* Hero Artwork */}
        <FadeIn
          trigger="load"
          delay={0.4}
          duration={1.2}
          className="relative hidden h-[300px] w-full items-center justify-center overflow-hidden sm:flex md:h-[320px] lg:-ml-[8%] lg:h-[460px] lg:w-[116%] lg:overflow-visible"
        >
          <Image
            src="/images/hero/ribbon.png"
            alt=""
            fill
            priority
            sizes="(max-width: 1023px) 45vw, 65vw"
            className="scale-100 object-contain lg:scale-125"
          />
        </FadeIn>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 lg:block"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.3, duration: 0.8 }}
        >
          <motion.div
            animate={{ y: [0, 5, 0] }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <Link
              href="#about"
              aria-label="Scroll to About section"
              className="text-foreground"
            >
              <ChevronDown size={19} strokeWidth={1.5} />
            </Link>
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
}
