import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { House, FolderKanban, FileText } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { links } from "@/data/links";

const DockItem = ({ href, label, icon: Icon, external = false }) => {
  const reduceMotion = useReducedMotion();
  return (
    <motion.a
      href={href}
      aria-label={label}
      title={label}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      whileHover={reduceMotion ? undefined : { scale: 1.12, y: -2 }}
      className="flex h-8 w-8 items-center justify-center rounded-xl text-muted-foreground transition-colors hover:bg-primary/10 hover:text-primary focus-visible:text-primary"
    >
      <Icon className="h-4 w-4" aria-hidden="true" />
    </motion.a>
  );
};

export const BottomDock = () => {
  const [heroVisible, setHeroVisible] = useState(true);

  useEffect(() => {
    const hero = document.querySelector("#hero");
    if (!hero) return undefined;

    const observer = new IntersectionObserver(([entry]) => {
      setHeroVisible(entry.intersectionRatio > 0.6);
    }, { threshold: 0.6 });

    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  const visibilityClasses = heroVisible
    ? "opacity-0 pointer-events-none translate-y-4"
    : "opacity-100";
  const transitionClasses =
    "transition-all duration-300 motion-reduce:transition-none";

  return (
    <nav aria-label="Quick navigation" className={`fixed bottom-[max(0.75rem,env(safe-area-inset-bottom))] left-1/2 z-[100] flex -translate-x-1/2 items-center gap-3 rounded-2xl border border-border bg-background/90 p-[6px_12px] shadow-lg backdrop-blur-md ${visibilityClasses} ${transitionClasses}`}>
      <DockItem href="#hero" label="Home" icon={House} />
      <DockItem href="#projects" label="Projects" icon={FolderKanban} />
      {links.github && <DockItem href={links.github} label="GitHub" icon={FaGithub} external />}
      {links.linkedin && <DockItem href={links.linkedin} label="LinkedIn" icon={FaLinkedin} external />}
      {links.resume && <DockItem href={links.resume} label="Resume" icon={FileText} external />}
    </nav>
  );
};
