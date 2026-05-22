import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";
import { ThemeToggle } from "./ThemeToggle";
import { Turn as Hamburger } from "hamburger-react";


const navItems = [
  { name: "Home", href: "#hero" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Navbar */}
      <nav
        className={cn(
          "fixed top-0 w-full z-[100] transition-all duration-500 ease-out",
          isScrolled ? "py-4" : "py-6"
        )}
      >
        <div
          className={cn(
            "container transition-all duration-500",
            isScrolled ? "max-w-5xl" : "max-w-7xl"
          )}
        >
          <div
            className={cn(
              "flex items-center justify-between transition-all duration-500",
              "border border-white/10 backdrop-blur-2xl",
              "bg-background/20",
              "shadow-lg shadow-black/5",
              isScrolled
                ? "px-6 py-3 rounded-2xl"
                : "px-8 py-4 rounded-3xl"
            )}
          >
            {/* Logo */}
            <a
              className="text-xl font-bold text-primary flex items-center"
              href="#hero"
            >
              <span className="relative z-10">
                <span className="text-glow text-foreground">
                  Nikhil
                </span>{" "}
                Singh
              </span>
            </a>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-8">
              {navItems.map((item, key) => (
                <a
                  key={key}
                  href={item.href}
                  className="text-foreground/80 hover:text-primary transition-colors duration-300"
                >
                  {item.name}
                </a>
              ))}

              <ThemeToggle />
            </div>

            {/* Mobile Controls */}
            <div className="flex items-center gap-3 lg:hidden relative z-[120]">
              <ThemeToggle />

              <div className="relative z-[120]">
                <Hamburger
                  toggled={isMenuOpen}
                  toggle={setIsMenuOpen}
                  size={24}
                  rounded
                  distance="sm"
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
    </>
  );
};