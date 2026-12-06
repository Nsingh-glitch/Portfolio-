import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { PipelineBeam } from "./PipelineBeam";

const focusableSelector = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

export const CaseStudyModal = ({ project, onClose }) => {
  const closeRef = useRef(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!project) return undefined;
    const previousHtmlOverflow = document.documentElement.style.overflow;
    const previousOverflow = document.body.style.overflow;
    const previouslyFocused = document.activeElement;
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }
      if (event.key !== "Tab") return;
      const dialog = closeRef.current?.closest('[role="dialog"]');
      const items = dialog?.querySelectorAll(focusableSelector);
      if (!items?.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.documentElement.style.overflow = previousHtmlOverflow;
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      if (previouslyFocused instanceof HTMLElement && previouslyFocused.isConnected) {
        previouslyFocused.focus();
      }
    };
  }, [project, onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-[220] flex items-center justify-center overscroll-contain bg-background/75 p-3 backdrop-blur-sm sm:p-6"
      data-lenis-prevent
      initial={reduceMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onMouseDown={(event) => event.target === event.currentTarget && onClose()}
    >
      <motion.article
        layoutId={`case-study-${project.id}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby={`case-study-title-${project.id}`}
        className="modal-scroll glass relative max-h-[85vh] w-full max-w-2xl overflow-y-auto overscroll-contain p-5 md:p-6"
        data-lenis-prevent
        onWheel={(event) => event.stopPropagation()}
        onTouchMove={(event) => event.stopPropagation()}
        transition={{ layout: { duration: reduceMotion ? 0 : 0.38, ease: [0.22, 1, 0.36, 1] } }}
      >
            <button ref={closeRef} type="button" onClick={onClose} className="sticky top-0 z-10 ml-auto flex size-9 items-center justify-center rounded-full border border-border bg-background/90" aria-label="Close case study">
              <X className="size-4" />
            </button>
            <div className="pr-10">
              <p className="text-xs font-medium uppercase tracking-wide text-primary">{project.categories?.join(" · ") || project.category}</p>
              <h3 id={`case-study-title-${project.id}`} className="mt-2 text-2xl font-semibold sm:text-3xl">{project.title}</h3>
            </div>
            <img
              src={project.image}
              alt={`${project.title} project preview`}
              width="1200"
              height="675"
              loading="lazy"
              decoding="async"
              className="mt-5 aspect-video max-h-60 w-full rounded-xl object-cover"
            />
            <p className="mt-5 max-w-2xl text-sm leading-relaxed text-muted-foreground md:text-base">{project.overview || project.summary}</p>
            {project.title === "LokPulse" && (
              <PipelineBeam label="Data pipeline" stages={["Apify", "Kafka", "XLM-RoBERTa", "RAG"]} />
            )}
            {project.pipelineStages && (
              <PipelineBeam label="Data pipeline" stages={project.pipelineStages} />
            )}
            {project.architectureHighlights && (
              <section className="mt-6">
                <h4 className="text-sm font-semibold">Architecture highlights</h4>
                <ul className="mt-3 space-y-3">
                  {project.architectureHighlights.map(({ title, description }) => (
                    <li key={title} className="text-sm leading-relaxed text-muted-foreground">
                      <strong className="text-foreground">{title}:</strong> {description}
                    </li>
                  ))}
                </ul>
              </section>
            )}
            {project.architectureImage && (
              <img
                src={project.architectureImage}
                alt={`${project.title} architecture diagram`}
                width="1200"
                height="675"
                loading="lazy"
                decoding="async"
                className="mt-6 aspect-video max-h-60 w-full rounded-xl object-contain"
              />
            )}
            <div className="mt-5 flex flex-wrap gap-2">
              {project.tags.map((tag) => <span key={tag} className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground">{tag}</span>)}
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              {project.demoUrl && <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="cosmic-button inline-flex items-center gap-2">Live project <ArrowUpRight className="h-4 w-4" /></a>}
              {project.githubUrl && <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-md border border-border px-5 py-2 text-sm">Source code <ArrowUpRight className="h-4 w-4" /></a>}
            </div>
      </motion.article>
    </motion.div>
  );
};
