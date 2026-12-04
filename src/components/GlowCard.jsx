import { useReducedMotion } from "framer-motion";

export const GlowCard = ({ as: Component = "div", className = "", children, ...props }) => {
  const reduceMotion = useReducedMotion();

  const handleMouseMove = (event) => {
    if (reduceMotion || window.matchMedia("(hover: none)").matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty("--my", `${event.clientY - rect.top}px`);
  };

  return (
    <Component
      className={`glow-card glass glass-hover ${className}`}
      onMouseMove={handleMouseMove}
      {...props}
    >
      {children}
    </Component>
  );
};
