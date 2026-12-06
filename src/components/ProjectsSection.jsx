import { useCallback, useState, lazy, Suspense } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { projects } from "@/data/projects";
import { links } from "@/data/links";
import { GlowCard } from "./GlowCard";

const CaseStudyModal = lazy(() => import("./CaseStudyModal").then((module) => ({ default: module.CaseStudyModal })));

const categories = ["All", "AI & ML", "Full-Stack", "Frontend"];

export const ProjectsSection = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [modalProject, setModalProject] = useState(null);
  const reduceMotion = useReducedMotion();
  const sortedProjects = [...projects].sort((a, b) => Number(b.featured) - Number(a.featured));
  const visibleProjects = activeCategory === "All" ? sortedProjects : sortedProjects.filter((project) => project.category === activeCategory || project.categories?.includes(activeCategory));
  const closeModal = useCallback(() => setModalProject(null), []);

  return (
    <section id="projects" className="relative py-20 md:py-24">
      <div className="container">
        <motion.h2 initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }} className="text-center text-3xl font-bold md:text-4xl">
          Featured <span className="text-primary">Projects</span>
        </motion.h2>
        <div className="mt-8 flex gap-2 overflow-x-auto pb-2">
          {categories.map((category) => (
            <button key={category} type="button" onClick={() => setActiveCategory(category)} className="relative shrink-0 rounded-full px-4 py-2 text-sm">
              {activeCategory === category && <motion.span layoutId="project-filter" className="absolute inset-0 rounded-full bg-primary" transition={{ type: "spring", stiffness: 400, damping: 30 }} />}
              <span className={`relative ${activeCategory === category ? "text-primary-foreground" : "text-muted-foreground"}`}>{category}</span>
            </button>
          ))}
        </div>
        <motion.div layout className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project) => (
              <motion.div key={project.id} layoutId={`case-study-${project.id}`} layout initial={reduceMotion ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}>
                <GlowCard className={`h-full ${project.spotlight ? "border-beam-card" : ""}`}>
                  <button type="button" onClick={() => setModalProject(project)} aria-label={`Open ${project.title} case study`} className="absolute inset-0 z-0 rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary" />
                  <div className={`project-card-inner pointer-events-none ${project.spotlight ? "spotlight-card-inner" : "relative z-10"}`}>
                  <div className="h-40 w-full overflow-hidden rounded-t-[1rem]">
                    <img src={project.image} alt={`${project.title} project preview`} width="1200" height="675" loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  </div>
                  <div className="project-card-body flex flex-1 flex-col p-4 sm:p-5">
                    {project.featured && <span className="mb-3 inline-block rounded-full bg-primary/15 px-2.5 py-1 text-xs font-semibold text-primary">Featured</span>}
                    <h3 className="text-xl font-semibold">{project.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">{project.summary}</p>
                    {project.impact && <p className="project-impact mt-3 text-xs text-muted-foreground">{project.impact}</p>}
                    <div className="mt-4 flex flex-wrap gap-2">
                      {project.tags.slice(0, 4).map((tag) => <span key={tag} className="rounded-full border border-primary/15 bg-secondary/50 px-2.5 py-1 text-xs">{tag}</span>)}
                      {project.tags.length > 4 && <span className="rounded-full border border-primary/15 bg-secondary/50 px-2.5 py-1 text-xs">+{project.tags.length - 4}</span>}
                    </div>
                    <div className="project-card-actions mt-auto flex flex-wrap gap-2 pt-5">
                      <button type="button" onClick={() => setModalProject(project)} className="pointer-events-auto rounded-full border border-border px-3 py-1.5 text-[12.5px] transition-colors hover:border-primary/40 hover:text-primary">View case study</button>
                      {project.demoUrl && <a href={project.demoUrl} onClick={(event) => event.stopPropagation()} target="_blank" rel="noopener noreferrer" aria-label={`Open ${project.title} live demo`} className="pointer-events-auto inline-flex items-center gap-1 rounded-full bg-primary px-3 py-1.5 text-[12.5px] text-primary-foreground"><ExternalLink className="h-4 w-4" /> Live</a>}
                      {project.githubUrl && <a href={project.githubUrl} onClick={(event) => event.stopPropagation()} target="_blank" rel="noopener noreferrer" aria-label={`View ${project.title} code`} className="pointer-events-auto inline-flex items-center gap-1 rounded-full border border-primary/30 px-3 py-1.5 text-[12.5px] text-primary"><FaGithub /> Code</a>}
                    </div>
                  </div>
                  </div>
                </GlowCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
        {links.github && (
          <div className="mt-12 text-center"><a className="cosmic-button inline-flex items-center gap-2" target="_blank" rel="noopener noreferrer" href={links.github}>Check my GitHub <ArrowRight className="h-4 w-4" /></a></div>
        )}
        <Suspense fallback={null}>
          <AnimatePresence initial={false}>
            {modalProject && <CaseStudyModal key={modalProject.id} project={modalProject} onClose={closeModal} />}
          </AnimatePresence>
        </Suspense>
      </div>
    </section>
  );
};