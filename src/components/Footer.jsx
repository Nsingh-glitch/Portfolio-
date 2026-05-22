import { ArrowUp } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="w-full py-4 border-t border-muted mt-8">
      <div className="container mx-auto flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          {" "}
          &copy;{new Date().getFullYear()} Nikhil Singh. All rights reserved.{" "}
        </p>
        <a
          href="#hero"
          className="p-2 rounded-full bg-primary/10 hover:bg-primary/20 text-primary transition-colors"
        >
          <ArrowUp />
        </a>
      </div>
    </footer>
  );
};