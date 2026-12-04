import { useState } from "react";
import { Download } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import { FaReact, FaPython, FaAws, FaDatabase } from "react-icons/fa";
import { SiDjango, SiSpringboot } from "react-icons/si";
import { links } from "@/data/links";

const roles = ["Full-Stack Developer", "AI & Automation Engineer", "Problem Solver"];

const tech = [
  { name: "React", icon: FaReact },
  { name: "Python", icon: FaPython },
  { name: "Django", icon: SiDjango },
  { name: "Spring Boot", icon: SiSpringboot },
  { name: "SQL", icon: FaDatabase },
  { name: "AWS", icon: FaAws },
];

export const HeroSection = () => {
  const [profileMissing, setProfileMissing] = useState(false);

  return (
    <section
      id="hero"
      className="relative flex min-h-svh flex-col justify-center pt-28 pb-40 sm:pb-36 lg:pb-32"
    >
      <div className="container relative z-10">
        <div className="grid items-center gap-12 lg:grid-cols-[1.08fr_.92fr]">
          <div className="order-2 text-left lg:order-1">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm text-muted-foreground">
              <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
              Open to SWE &amp; AI Engineering roles
            </div>

            <h1 className="text-[clamp(2.25rem,4.5vw,4.5rem)] font-bold leading-[1.05] tracking-tight">
              Hi, I'm Nikhil <span className="text-primary">Singh</span>
            </h1>

            <p className="mt-5 font-medium text-foreground sm:text-lg">
              {roles[0]} <span className="px-1 text-muted-foreground">|</span> {roles[1]}
            </p>

            <p className="mt-5 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
              {/* TODO(nikhil): edit this positioning to taste */}
              Full-stack and AI developer building production web apps, RAG systems and automation workflows.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#projects" className="cosmic-button relative z-[1] inline-flex items-center gap-2">View Projects</a>
              {links.resume && (
                <a href={links.resume} target="_blank" rel="noopener noreferrer" aria-label="Open resume" className="inline-flex items-center gap-2 rounded-full border border-primary/30 px-6 py-2 font-medium text-primary transition-colors hover:bg-primary/10">
                  <Download className="h-4 w-4" /> Resume
                </a>
              )}
            </div>

            <div className="mt-6 flex items-center gap-3">
              {links.github && (
                <a href={links.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" className="rounded-full border border-border p-3 text-muted-foreground transition-colors hover:text-primary">
                  <FaGithub className="h-5 w-5" />
                </a>
              )}
              {links.linkedin && (
                <a href={links.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" className="rounded-full border border-border p-3 text-muted-foreground transition-colors hover:text-primary">
                  <FaLinkedin className="h-5 w-5" />
                </a>
              )}
              {links.leetcode && (
                <a href={links.leetcode} target="_blank" rel="noopener noreferrer" aria-label="LeetCode profile" className="rounded-full border border-border p-3 text-muted-foreground transition-colors hover:text-primary">
                  <SiLeetcode className="h-5 w-5" />
                </a>
              )}
            </div>
          </div>

          <div className="order-1 mx-auto flex justify-center lg:order-2">
            <div className="relative h-[220px] w-[220px] sm:h-[280px] sm:w-[280px] lg:h-[350px] lg:w-[350px] xl:h-[380px] xl:w-[380px]">
              <div className="relative h-full w-full rounded-full border border-border p-1">
                {!profileMissing ? (
                  <img
                    src="/projects/Nsingh.png"
                    alt="Nikhil Singh"
                    width="380"
                    height="380"
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                    onError={() => setProfileMissing(true)}
                    className="h-full w-full rounded-full object-cover object-center"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center rounded-full bg-secondary text-7xl font-semibold text-primary">NS</div>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12">
          <p className="mb-4 text-center text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">Tech I work with</p>
          <div className="flex gap-3 overflow-x-auto pb-2 lg:grid lg:grid-cols-6 lg:overflow-visible">
            {tech.map(({ name, icon: Icon }) => (
              <div key={name} className="flex min-w-[138px] items-center justify-center gap-2 border border-border px-4 py-3 text-sm text-muted-foreground lg:min-w-0">
                <Icon className="h-5 w-5" />
                {name}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};