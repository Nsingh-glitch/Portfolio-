import { ArrowUp } from "lucide-react";

export const Footer = () => {
  const scrollToTop = () => {
    document.getElementById("hero")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="w-full py-4 border-t border-muted mt-8">
      <div className="container mx-auto flex items-center justify-between">
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Scroll to top"
          className="p-2 rounded-full bg-primary/10 hover:bg-primary/20 text-primary transition-colors"
        >
          <ArrowUp size={20} />
        </button>
        <p className="text-sm text-muted-foreground">
          {" "}
          &copy;{new Date().getFullYear()} Nikhil Singh. All rights reserved.{" "}
        </p>
      </div>
    </footer>
  );
};