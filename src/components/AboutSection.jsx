import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowRight, Code2, Trophy, GraduationCap, PackageCheck, Target } from "lucide-react";
import { achievements } from "@/data/achievements";
import { links } from "@/data/links";
import { skillGroups } from "@/data/skills";
import { projects } from "@/data/projects";
import { GlowCard } from "./GlowCard";

const CountUp = ({ value }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  const reduceMotion = useReducedMotion();
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!inView || reduceMotion) return undefined;
    let frame;
    const started = performance.now();
    const tick = (now) => {
      const progress = Math.min((now - started) / 900, 1);
      setCount(Math.round(progress * 500));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, reduceMotion]);
  return (
    <motion.span ref={ref} initial={reduceMotion ? false : { opacity: 0 }} animate={inView ? { opacity: 1 } : {}}>
      {reduceMotion ? value : `${count}+`}
    </motion.span>
  );
};

export const AboutSection = () => {
  return (
    <section id="about" className="relative py-20 md:py-24">
      <div className="container">
        <motion.h2 initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }} className="mb-10 text-center text-3xl font-bold md:text-4xl">
          About <span className="text-primary">Me</span>
        </motion.h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <GlowCard className="p-5 md:col-span-2 lg:row-span-2">
            <Code2 className="mb-5 h-6 w-6 text-primary" />
            <h3 className="text-xl font-semibold">Full-stack &amp; AI developer</h3>
            <p className="mt-3 max-w-xl text-sm leading-7 text-muted-foreground">Computer Science undergraduate at NSUT Delhi focused on practical software, intelligent systems, and production web experiences. I turn ideas into user-focused products with modern full-stack tools.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              {links.resume && <a href={links.resume} target="_blank" rel="noopener noreferrer" className="cosmic-button text-sm">Download CV</a>}
              <a href="#contact" className="rounded-full border border-primary/30 px-5 py-2 text-sm text-primary transition-colors hover:bg-primary/10">Get in touch</a>
            </div>
          </GlowCard>

          <GlowCard className="p-5">
            <Target className="mb-4 h-5 w-5 text-primary" />
            <p className="text-3xl font-bold text-primary"><CountUp value="500+" /></p>
            <p className="mt-1 text-sm text-muted-foreground">LeetCode solved</p>
            {links.leetcode && <a href={links.leetcode} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-1 text-xs text-primary">View profile <ArrowRight className="h-3 w-3" /></a>}
          </GlowCard>

          <GlowCard className="p-5">
            <Trophy className="mb-4 h-5 w-5 text-primary" />
            <h3 className="font-semibold">Hackathons</h3>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">{achievements.map((item) => <li key={item}>{item}</li>)}</ul>
          </GlowCard>

          <GlowCard className="p-5 md:col-span-2">
            <h3 className="mb-4 font-semibold">Top stack</h3>
            <div className="flex flex-wrap gap-2">{skillGroups.flatMap((group) => group.items).slice(0, 8).map((item) => <span key={item} className="rounded-full border border-primary/15 bg-secondary/50 px-3 py-1.5 text-xs">{item}</span>)}</div>
            <a href="#skills" className="mt-5 inline-flex items-center gap-1 text-sm text-primary">See all <ArrowRight className="h-4 w-4" /></a>
          </GlowCard>

          {projects.find((project) => project.title === "SnapCut AI") && (
            <GlowCard className="p-5 md:col-span-2">
              <PackageCheck className="mb-4 h-5 w-5 text-primary" />
              <div className="flex items-center justify-between gap-3"><h3 className="font-semibold">SnapCut AI</h3><span className="flex items-center gap-2 text-xs text-muted-foreground"><span className="h-2 w-2 rounded-full bg-emerald-400" /> Live</span></div>
              {projects.find((project) => project.title === "SnapCut AI").demoUrl && <a href={projects.find((project) => project.title === "SnapCut AI").demoUrl} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-1 text-sm text-primary">Open project <ArrowRight className="h-4 w-4" /></a>}
            </GlowCard>
          )}

          <GlowCard className="p-5 md:col-span-2 lg:col-span-2">
            <GraduationCap className="mb-4 h-5 w-5 text-primary" />
            <h3 className="font-semibold">NSUT Delhi</h3>
            <p className="mt-1 text-sm text-muted-foreground">B.Tech Computer Science</p>
            <p className="mt-2 text-xs text-muted-foreground">// TODO(nikhil): add years/CGPA if desired</p>
          </GlowCard>
        </div>
      </div>
    </section>
  );
};