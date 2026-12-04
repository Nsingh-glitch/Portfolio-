import { motion, useReducedMotion } from "framer-motion";

export const PipelineBeam = ({ stages, label }) => {
  const reduceMotion = useReducedMotion();

  return (
    <div className="mt-5">
      <p className="mb-3 text-xs font-medium uppercase tracking-wide text-muted-foreground">{label}</p>
      <div className="overflow-x-auto pb-2">
        <div className="flex min-w-max items-center">
          {stages.map((stage, index) => (
            <div key={stage} className="flex items-center">
              <span className="rounded-md border border-border bg-background/70 px-3 py-2 text-xs font-medium">{stage}</span>
              {index < stages.length - 1 && (
                <span className="relative mx-1 h-px w-10 overflow-hidden bg-primary/25" aria-hidden="true">
                  <motion.span
                    className="absolute left-0 top-[-1px] h-[3px] w-3 rounded-full bg-primary"
                    animate={reduceMotion ? undefined : { x: [0, 40, 0], opacity: [0.35, 1, 0.35] }}
                    transition={reduceMotion ? undefined : { duration: 2.2, ease: [0.22, 1, 0.36, 1], repeat: Infinity, delay: index * 0.2 }}
                  />
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
