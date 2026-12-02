
import Link from "next/link";
import { ArrowUp } from "lucide-react";
import Image from "next/image";

const navigation = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex w-[calc(100%-3rem)] max-w-6xl items-center justify-between py-5">

        {/* Logo */}
        <Link
          href="#home"
          className="text-lg font-medium tracking-tight text-accent transition-opacity hover:opacity-70"
        >
                    <Image
                      src="/JPC-16-white.png"
                      alt="JPC Logo"
                      width={50}
                      height={50}
                      priority
                      className="h-10 w-10 object-contain"
                    />
        </Link>

        {/* Navigation */}
        <nav className="hidden items-center gap-6 sm:flex">
          {navigation.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-[11px] text-muted transition-colors hover:text-accent"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Back to Top */}
        <Link
          href="#home"
          aria-label="Back to top"
          className="flex size-8 items-center justify-center rounded-full bg-surface text-muted transition-all duration-200 hover:bg-accent hover:text-background"
        >
          <ArrowUp size={15} />
        </Link>

      </div>
    </footer>
  );
}
