
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  Layers3,
  X,
  Image as ImageIcon,
} from "lucide-react";

import { projects, type Project } from "@/data/projects";
import ProjectCard from "@/components/ui/ProjectCard";

export default function Projects() {
  const [selectedProject, setSelectedProject] =
    useState<Project | null>(null);
  const [activeImage, setActiveImage] = useState(0);

  const selectedIndex = selectedProject
    ? projects.findIndex(
        (project) => project.title === selectedProject.title
      )
    : -1;

  const images = selectedProject?.images ?? [];
  const hasImages = images.length > 0;

  const closeShowcase = () => {
    setSelectedProject(null);
    setActiveImage(0);
  };

  const openShowcase = (project: Project) => {
    setActiveImage(0);
    setSelectedProject(project);
  };

  const showNextImage = () => {
    setActiveImage((current) => (current + 1) % images.length);
  };

  const showPreviousImage = () => {
    setActiveImage(
      (current) => (current - 1 + images.length) % images.length
    );
  };

  useEffect(() => {
    if (!selectedProject) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeShowcase();

      if (images.length > 1 && event.key === "ArrowRight") {
        setActiveImage((current) => (current + 1) % images.length);
      }

      if (images.length > 1 && event.key === "ArrowLeft") {
        setActiveImage(
          (current) => (current - 1 + images.length) % images.length
        );
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedProject, images.length]);

  return (
    <section id="projects" className="border-b border-border">
      <div className="mx-auto w-[calc(100%-3rem)] max-w-6xl py-7">

        {/* Section Heading */}
        <div className="mb-4 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
          <div>
            <span className="text-[10px] font-medium tracking-[0.2em] text-muted">
              FEATURED PROJECTS
            </span>

            <h2 className="mt-1 text-2xl font-medium tracking-tight text-accent">
              Selected Work
            </h2>
          </div>

          <p className="text-xs text-muted">
            A few projects I've built, from personal ideas to real-world solutions.
          </p>
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard
              key={project.title}
              project={project}
              onSelect={openShowcase}
            />
          ))}
        </div>
      </div>

      {/* Project Showcase */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            key="project-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={closeShowcase}
            className="fixed inset-0 z-50 overflow-y-auto bg-background/95 backdrop-blur-xl"
          >
            <motion.div
              initial={{ opacity: 0, y: 35, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.98 }}
              transition={{
                type: "spring",
                stiffness: 100,
                damping: 20,
              }}
              onClick={(event) => event.stopPropagation()}
              className="relative mx-auto min-h-full w-full max-w-7xl px-6 py-8 sm:px-10 lg:px-14 lg:py-10"
            >
              {/* Showcase Header */}
              <div className="mb-10 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Layers3 size={16} className="text-accent" />
                  <span className="text-[10px] font-medium tracking-[0.2em] text-muted">
                    PROJECT SHOWCASE
                  </span>
                </div>

                <button
                  type="button"
                  onClick={closeShowcase}
                  aria-label="Close project showcase"
                  className="group flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted transition-all duration-300 hover:rotate-90 hover:border-accent/50 hover:bg-surface hover:text-accent"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Project Content */}
              <div className="grid items-start gap-10 lg:grid-cols-[1.35fr_0.65fr] lg:gap-16">

                {/* Image Gallery */}
                <motion.div
                  initial={{ opacity: 0, x: -25 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.15, duration: 0.6 }}
                  className="min-w-0"
                >
                  <div className="mb-3 flex items-center justify-between">
                    <span className="text-[10px] tracking-[0.15em] text-muted">
                      VISUAL PREVIEW
                    </span>

                    <span className="font-mono text-[10px] text-muted">
                      {hasImages
                        ? `${String(activeImage + 1).padStart(2, "0")} / ${String(images.length).padStart(2, "0")}`
                        : "NO PREVIEW"}
                    </span>
                  </div>

                  <div className="relative aspect-[16/11] w-full overflow-hidden border border-border bg-surface">
                    {hasImages ? (
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={images[activeImage]}
                          initial={{ opacity: 0, scale: 1.025 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.985 }}
                          transition={{ duration: 0.25 }}
                          className="absolute inset-0"
                        >
                          <Image
                            src={images[activeImage]}
                            alt={`${selectedProject.title} screenshot ${activeImage + 1}`}
                            fill
                            priority
                            sizes="(max-width: 1024px) 100vw, 65vw"
                            className="object-contain"
                          />
                        </motion.div>
                      </AnimatePresence>
                    ) : (
                      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-muted">
                        <ImageIcon size={42} strokeWidth={1} />
                        <span className="text-[10px] tracking-[0.2em]">
                          PREVIEW UNAVAILABLE
                        </span>
                      </div>
                    )}

                    {/* Gallery Controls */}
                    {images.length > 1 && (
                      <>
                        <button
                          type="button"
                          onClick={showPreviousImage}
                          aria-label="Previous screenshot"
                          className="absolute left-3 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/10 bg-background/70 text-foreground backdrop-blur-md transition hover:border-accent/50 hover:text-accent"
                        >
                          <ArrowLeft size={16} />
                        </button>

                        <button
                          type="button"
                          onClick={showNextImage}
                          aria-label="Next screenshot"
                          className="absolute right-3 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/10 bg-background/70 text-foreground backdrop-blur-md transition hover:border-accent/50 hover:text-accent"
                        >
                          <ArrowRight size={16} />
                        </button>
                      </>
                    )}
                  </div>

                  {/* Screenshot Thumbnails */}
                  {images.length > 1 && (
                    <div className="mt-3 grid grid-cols-4 gap-2 sm:grid-cols-5">
                      {images.map((image, index) => (
                        <button
                          key={image}
                          type="button"
                          onClick={() => setActiveImage(index)}
                          aria-label={`View screenshot ${index + 1}`}
                          aria-pressed={activeImage === index}
                          className={`relative aspect-[16/10] overflow-hidden border transition-all duration-300 ${
                            activeImage === index
                              ? "border-accent opacity-100"
                              : "border-border opacity-50 hover:opacity-100"
                          }`}
                        >
                          <Image
                            src={image}
                            alt=""
                            fill
                            sizes="150px"
                            className="object-cover"
                          />
                        </button>
                      ))}
                    </div>
                  )}

                  <div className="mt-4 flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                    <span className="text-[10px] tracking-wider text-muted">
                      {hasImages
                        ? `${images.length} PROJECT SCREENSHOTS`
                        : "PROJECT DETAILS"}
                    </span>
                  </div>
                </motion.div>

                {/* Project Details */}
                <motion.div
                  initial={{ opacity: 0, x: 25 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.25, duration: 0.6 }}
                  className="flex flex-col"
                >
                  <span className="text-[10px] font-medium tracking-[0.2em] text-accent">
                    PROJECT {String(selectedIndex + 1).padStart(2, "0")}
                  </span>

                  <h2 className="mt-4 text-3xl font-medium tracking-tight text-foreground sm:text-4xl lg:text-5xl">
                    {selectedProject.title}
                  </h2>

                  <div className="my-6 h-px w-full bg-border" />

                  <p className="text-sm leading-7 text-muted">
                    {selectedProject.description}
                  </p>

                  {/* Technologies */}
                  <div className="mt-10">
                    <span className="text-[10px] font-medium tracking-[0.2em] text-muted">
                      BUILT WITH
                    </span>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {selectedProject.technologies.map(
                        (technology, index) => (
                          <motion.span
                            key={technology}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.35 + index * 0.08 }}
                            className="border border-border bg-surface px-3 py-2 text-xs text-foreground/80"
                          >
                            {technology}
                          </motion.span>
                        )
                      )}
                    </div>
                  </div>

                  <div className="mt-12 flex items-center gap-2 text-xs text-muted">
                    <ArrowRight size={14} className="text-accent" />
                    <span>Explore the project screenshots</span>
                  </div>
                </motion.div>
              </div>

              {/* Showcase Footer */}
              <div className="mt-16 flex items-center justify-between border-t border-border pt-5">
                <span className="text-[9px] tracking-[0.2em] text-muted">
                  SELECTED WORK / PORTFOLIO
                </span>

                <span className="font-mono text-[10px] text-muted">
                  {String(selectedIndex + 1).padStart(2, "0")} — {String(projects.length).padStart(2, "0")}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
