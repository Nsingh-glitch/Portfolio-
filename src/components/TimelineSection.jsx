import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { timeline } from "@/data/timeline";
import { GlowCard } from "./GlowCard";

export const TimelineSection = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="timeline" className="py-20 md:py-24" ref={ref}>
      <div className="container">
        <motion.h2 initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }} className="mb-12 text-center text-3xl font-bold md:text-4xl">
          Journey
        </motion.h2>
        <div className="mx-auto max-w-4xl">
          <div className="relative">
            <motion.div className="absolute bottom-0 left-3 top-0 w-px origin-top bg-primary md:left-1/2" style={{ scaleY }} />
            {timeline.map((item, index) => (
              <motion.div key={`${item.title}-${item.date}`} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.4, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }} className={`relative mb-8 pl-10 md:w-1/2 md:pl-0 ${index % 2 ? "md:ml-auto md:pl-10" : "md:pr-10"}`}>
                <span className={`absolute left-1.5 top-7 h-3 w-3 rounded-full border-2 border-background bg-primary ${index % 2 ? "md:left-[-6px]" : "md:left-auto md:right-[-6px]"}`} />
                <GlowCard className="p-5">
                  <span className="text-xs font-semibold uppercase tracking-wider text-primary">{item.date}</span>
                  <h3 className="mt-2 font-semibold">{item.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{item.subtitle}</p>
                  <p className="mt-2 text-xs text-muted-foreground">{item.detail}</p>
                </GlowCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
