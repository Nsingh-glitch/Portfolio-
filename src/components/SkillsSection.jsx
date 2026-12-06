import { motion } from "framer-motion";
import { Code2, Database, BrainCircuit, Cloud } from "lucide-react";
import { skillGroups } from "@/data/skills";
import { GlowCard } from "./GlowCard";

const icons = [Code2, Database, BrainCircuit, Cloud];

export const SkillsSection = () => {
  return (
    <section id="skills" className="relative py-20 md:py-24">
      <div className="container">
        <motion.h2 initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }} className="mb-12 text-center text-3xl md:text-4xl font-bold">
          My <span className="text-primary">Skills</span>
        </motion.h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {skillGroups.map((group, groupIndex) => {
            const Icon = icons[groupIndex];
            return (
              <GlowCard key={group.title} className="p-6">
                <div className="mb-5 flex items-center gap-3"><span className="rounded-xl bg-primary/10 p-2.5"><Icon className="h-5 w-5 text-primary" /></span><h3 className="text-lg font-semibold">{group.title}</h3></div>
                <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={{ visible: { transition: { staggerChildren: 0.08 } } }} className="flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <motion.span key={skill} variants={{ hidden: { opacity: 0, y: 8 }, visible: { opacity: 1, y: 0 } }} transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }} className="rounded-full border border-primary/15 bg-secondary/50 px-3 py-2 text-sm">
                      {skill}
                    </motion.span>
                  ))}
                </motion.div>
              </GlowCard>
            );
          })}
        </div>
        <div className="mt-4 text-center text-sm text-muted-foreground">
          Currently learning: <span className="text-foreground">Distributed Systems, Production RAG &amp; Cloud Architecture</span>
        </div>
      </div>
    </section>
  );
};