
import Image from "next/image";
import { Code2, Layers3, Rocket } from "lucide-react";
import FadeIn from "@/components/animations/FadeIn";
import StaggerContainer from "@/components/animations/StaggerContainer";

const capabilities = [
  {
    icon: Code2,
    title: "Frontend",
    description: "UI, UX, Performance",
  },
  {
    icon: Layers3,
    title: "Backend",
    description: "APIs, Databases",
  },
  {
    icon: Rocket,
    title: "Product",
    description: "Build, Iterate, Improve",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="border-b border-border"
    >
      <div className="mx-auto grid w-[calc(100%-3rem)] max-w-6xl grid-cols-1 items-center gap-8 py-10 md:grid-cols-2 md:gap-14 md:py-8">

        {/* About Image */}
        <FadeIn
          direction="right"
          distance={30}
          duration={0.8}
          className="relative aspect-[5/3] w-full overflow-hidden rounded-xl"
        >
          <Image
            src="/images/about/about-photo.jpg"
            alt="Cherry blossoms against a modern architectural building"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </FadeIn>

        {/* About Content */}
        <StaggerContainer
          staggerDelay={0.15}
          className="flex flex-col justify-center"
        >
          <FadeIn delay={0.1}>
            <span className="mb-3 text-[10px] font-medium tracking-[0.2em] text-muted">
              ABOUT ME
            </span>
          </FadeIn>

          <FadeIn delay={0.2}>
            <h2 className="max-w-lg text-2xl font-medium leading-tight tracking-tight text-accent sm:text-3xl">
              A developer who enjoys turning ideas into products.
            </h2>
          </FadeIn>

          <FadeIn delay={0.3}>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-muted">
              I'm a developer with experience building and maintaining
              web applications, from frontend interfaces to backend
              systems. I focus on writing clean, maintainable code
              and delivering practical solutions.
            </p>
          </FadeIn>

          {/* Capabilities */}
          <StaggerContainer
            staggerDelay={0.12}
            className="mt-7 grid grid-cols-3 divide-x divide-border"
          >
            {capabilities.map((item) => {
              const Icon = item.icon;

              return (
                <FadeIn
                  key={item.title}
                  delay={0}
                  distance={16}
                  className="flex flex-col gap-2 px-7 first:pl-0 last:pr-0"
                >
                  <Icon
                    size={21}
                    strokeWidth={1.5}
                    className="text-accent"
                  />

                  <div>
                    <h3 className="text-xs font-semibold text-foreground">
                      {item.title}
                    </h3>

                    <p className="mt-1 text-[10px] leading-relaxed text-muted sm:text-xs">
                      {item.description}
                    </p>
                  </div>
                </FadeIn>
              );
            })}
          </StaggerContainer>
        </StaggerContainer>
      </div>
    </section>
  );
}
