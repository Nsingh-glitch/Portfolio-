import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";
import { ThemeToggle } from "./ThemeToggle";
import { Turn as Hamburger } from "hamburger-react";
import { lazy, Suspense } from "react";

const CommandPalette = lazy(() => import("./CommandPalette").then((module) => ({ default: module.CommandPalette })));


const navItems = [
  { name: "Home", href: "#hero" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Timeline", href: "#timeline" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

export const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("#hero");
  const [paletteOpen, setPaletteOpen] = useState(false);
  useEffect(() => {
    const handleKey = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setPaletteOpen(true);
      }
      if (event.key === "Escape") setIsMenuOpen(false);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveSection(`#${visible.target.id}`);
      },
      { rootMargin: "-25% 0px -55%", threshold: [0.1, 0.25, 0.5] }
    );
    navItems.forEach((item) => {
      const section = document.querySelector(item.href);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <nav
        className="fixed top-0 z-[100] w-full border-b border-border bg-background/95 py-3 backdrop-blur"
      >
        <div className="container">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a
              className="flex items-center text-xl font-bold leading-none text-primary"
              href="#hero"
            >
              <span className="relative z-10">
                <span className="text-foreground">
                  Nikhil
                </span>{" "}
                Singh
              </span>
            </a>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-8">
              {navItems.map((item, key) => (
                <a key={key} href={item.href} className="relative py-2 text-sm text-foreground/80 hover:text-primary">
                  {item.name}
                  {activeSection === item.href && <span className="absolute -bottom-1 left-0 h-0.5 w-full bg-primary" />}
                </a>
              ))}
              <button type="button" onClick={() => setPaletteOpen(true)} className="rounded-md border border-border px-2.5 py-1.5 text-xs text-muted-foreground" aria-label="Open command palette">
                Ctrl K
              </button>
              <ThemeToggle />
            </div>

            {/* Mobile Controls */}
            <div className="flex items-center gap-3 lg:hidden relative z-[120]">
              <ThemeToggle />

              <div className="relative z-[120]">
                <Hamburger
                  toggled={isMenuOpen}
                  toggle={setIsMenuOpen}
                  duration={0.4}
                  color="currentColor"
                />
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={cn(
          "fixed inset-0 z-[90] lg:hidden",
          "bg-background/95 backdrop-blur-md",
          "flex flex-col items-center justify-center",
          "transition-all duration-300",
          isMenuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        )}
      >
        <div className="flex flex-col items-center space-y-8 text-xl">
          {navItems.map((item, key) => (
            <a
              key={key}
              href={item.href}
              className="text-foreground/80 hover:text-primary transition-colors duration-300"
              onClick={() => setIsMenuOpen(false)}
            >
              {item.name}
            </a>
          ))}
        </div>
      </div>
      <Suspense fallback={null}>
        <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
      </Suspense>
    </>
  );
};