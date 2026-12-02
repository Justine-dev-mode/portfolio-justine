
"use client";

import Image from "next/image";
import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="relative z-50 w-full">
      <div className="relative mx-auto flex h-16 w-[calc(100%-3rem)] max-w-7xl items-center justify-between">

        {/* Logo */}
        <Link
          href="#home"
          onClick={() => setIsOpen(false)}
          className="text-xl font-medium tracking-tight text-foreground"
        >
          <Image
            src="/JPC-16-white.png"
            alt="JPC Logo"
            width={50}
            height={50}
            priority
            className="h-12 w-12 object-contain"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-8 md:flex">
          {navLinks.map((link, index) => (
            <Link
              key={link.label}
              href={link.href}
              className={`relative py-2 text-sm transition-colors duration-200 hover:text-foreground ${
                index === 0
                  ? "text-foreground after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:bg-accent"
                  : "text-muted"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Desktop Resume */}
        <a
          href="/jc_cv.pdf"
          download="jc_cv.pdf"
          className="hidden items-center gap-1.5 rounded-lg border border-muted/50 px-3.5 py-1.5 text-xs font-medium text-foreground transition-all duration-200 hover:border-accent hover:bg-surface md:flex"
        >
          Resume
          <ArrowUpRight size={14} />
        </a>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
          className="flex items-center justify-center rounded-lg border border-border p-2 text-foreground transition-colors hover:bg-surface md:hidden"
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <nav
          id="mobile-navigation"
          className="absolute left-0 top-full w-full border-b border-border bg-background px-6 py-5 shadow-xl md:hidden"
        >
          <div className="mx-auto flex max-w-5xl flex-col gap-2">
            {navLinks.map((link, index) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`rounded-lg px-4 py-3 text-sm transition-colors hover:bg-surface hover:text-foreground ${
                  index === 0 ? "text-accent" : "text-muted"
                }`}
              >
                {link.label}
              </Link>
            ))}

            <div className="my-2 border-t border-border" />
            <a
              href="/jc_cv.pdf"
              download="jc_cv.pdf"
              className="flex items-center justify-between rounded-lg px-4 py-3 text-sm text-foreground transition-colors hover:bg-surface"
            >
              View Resume
              <ArrowUpRight size={16} />
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
