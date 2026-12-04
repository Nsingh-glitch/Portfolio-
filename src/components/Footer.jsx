import { ArrowUp } from "lucide-react";
import { FaGithub, FaLinkedin, FaInstagram, FaTwitter } from "react-icons/fa";
import { links } from "@/data/links";

export const Footer = () => {
  const scrollToTop = () => {
    document.getElementById("hero")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="w-full border-t border-border pb-24 pt-8">
      <div className="container flex flex-col items-center justify-between gap-4 sm:flex-row">
        <div className="flex items-center gap-3">
          {links.github && <a href={links.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="text-muted-foreground hover:text-primary"><FaGithub /></a>}
          {links.linkedin && <a href={links.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-muted-foreground hover:text-primary"><FaLinkedin /></a>}
          {links.instagram && <a href={links.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="text-muted-foreground hover:text-primary"><FaInstagram /></a>}
          {links.twitter && <a href={links.twitter} target="_blank" rel="noopener noreferrer" aria-label="Twitter" className="text-muted-foreground hover:text-primary"><FaTwitter /></a>}
        </div>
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