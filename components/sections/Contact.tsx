
"use client";

import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";
import { motion } from "motion/react";

export default function Contact() {
  return (
    <section
      id="contact"
      className="mx-auto w-[calc(100%-3rem)] max-w-6xl py-8"
    >
      <div className="group relative overflow-hidden rounded-2xl border border-border bg-gradient-to-br from-[#1B1922] via-[#211E2A] to-[#302B3B] p-6 sm:p-8">

        {/* Animated Background Glow */}
        <motion.div
          animate={{
            x: [0, -35, 0],
            y: [0, 25, 0],
            scale: [1, 1.15, 1],
            opacity: [0.5, 0.85, 0.5],
          }}
          transition={{
            duration: 9,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="pointer-events-none absolute -right-20 -top-32 size-72 rounded-full bg-[#A99ACB]/10 blur-3xl"
        />

        {/* Subtle Moving Highlight */}
        <motion.div
          animate={{ x: ["-100%", "200%"] }}
          transition={{
            duration: 8,
            repeat: Infinity,
            repeatDelay: 3,
            ease: "easeInOut",
          }}
          className="pointer-events-none absolute -top-20 h-[300px] w-24 rotate-12 bg-gradient-to-r from-transparent via-white/[0.025] to-transparent blur-2xl"
        />

        <div className="relative flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">

          {/* Contact Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{
              duration: 0.7,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="flex flex-col gap-1.5"
          >
            <motion.span
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15, duration: 0.5 }}
              className="text-[10px] font-medium tracking-[0.2em] text-muted"
            >
              GET IN TOUCH
            </motion.span>

            <h2 className="text-2xl font-medium tracking-tight text-accent sm:text-3xl">
              Let's build something together.
            </h2>

            <p className="max-w-lg text-xs leading-relaxed text-muted sm:text-sm">
              Have a project, opportunity, or just want to chat?
              Feel free to reach out.
            </p>
          </motion.div>

          {/* Contact Button */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{
              delay: 0.2,
              duration: 0.6,
              ease: [0.22, 1, 0.36, 1],
            }}
            whileHover={{ scale: 1.04, y: -3 }}
            whileTap={{ scale: 0.96 }}
            className="shrink-0"
          >
            <Link
              href="mailto:castrojustinep@gmail.com"
              className="group/button inline-flex items-center gap-2 rounded-lg border border-[#A99ACB]/60 px-4 py-2.5 text-xs font-medium text-foreground transition-all duration-300 hover:border-accent hover:bg-white/5 hover:shadow-[0_0_20px_rgba(169,154,203,0.12)]"
            >
              <Mail size={15} />

              Contact Me

              <motion.span
                animate={{ x: [0, 3, 0] }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <ArrowRight
                  size={14}
                  className="transition-colors group-hover/button:text-accent"
                />
              </motion.span>
            </Link>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
