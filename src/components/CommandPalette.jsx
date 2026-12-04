import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Check, Copy, Mail, FileText } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { links } from "@/data/links";

const sections = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Timeline", href: "#timeline" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export const CommandPalette = ({ open, onClose }) => {
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef(null);

  const actions = useMemo(() => [
    ...sections.map((item) => ({ ...item, kind: "Jump" })),
    links.email ? { label: "Copy email", kind: "Action", action: "copy" } : null,
    links.github ? { label: "Open GitHub", kind: "Link", href: links.github } : null,
    links.linkedin ? { label: "Open LinkedIn", kind: "Link", href: links.linkedin } : null,
    links.resume ? { label: "Open Resume", kind: "Link", href: links.resume } : null,
  ].filter(Boolean), []);

  const filtered = useMemo(
    () => actions.filter((item) => `${item.label} ${item.kind}`.toLowerCase().includes(query.toLowerCase())),
    [actions, query]
  );

  const runAction = useCallback((item) => {
    if (item.action === "copy") {
      navigator.clipboard?.writeText(links.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1200);
    } else if (item.href) {
      if (item.href.startsWith("#")) document.querySelector(item.href)?.scrollIntoView({ behavior: "smooth" });
      else window.open(item.href, "_blank", "noopener,noreferrer");
    }
    if (item.action !== "copy") onClose();
  }, [onClose]);

  useEffect(() => {
    if (!open) return undefined;
    const resetTimer = window.setTimeout(() => {
      setQuery("");
      setIndex(0);
      inputRef.current?.focus();
    }, 0);
    return () => window.clearTimeout(resetTimer);
  }, [open]);

  useEffect(() => {
    if (!open) return undefined;
    const handleKey = (event) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowDown") {
        event.preventDefault();
        setIndex((value) => (value + 1) % Math.max(filtered.length, 1));
      }
      if (event.key === "ArrowUp") {
        event.preventDefault();
        setIndex((value) => (value - 1 + Math.max(filtered.length, 1)) % Math.max(filtered.length, 1));
      }
      if (event.key === "Enter" && filtered[index]) runAction(filtered[index]);
    };
    window.addEventListener("keydown", handleKey);
    return () => {
      window.removeEventListener("keydown", handleKey);
    };
  }, [open, index, filtered, onClose, runAction]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[200] flex items-start justify-center px-4 pt-[15vh]" role="dialog" aria-modal="true" aria-label="Command palette" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <div className="glass w-full max-w-xl overflow-hidden p-2">
        <input ref={inputRef} value={query} onChange={(event) => { setQuery(event.target.value); setIndex(0); }} placeholder="Jump to a section or action..." className="w-full rounded-xl border-0 bg-background/40 px-4 py-3 outline-none" />
        <div className="mt-2 max-h-80 overflow-y-auto">
          {filtered.map((item, itemIndex) => {
            const Icon = item.action === "copy" ? (copied ? Check : Copy) : item.href?.startsWith("http") ? (item.label.includes("GitHub") ? FaGithub : item.label.includes("LinkedIn") ? FaLinkedin : FileText) : item.label === "Contact" ? Mail : null;
            return (
              <button key={`${item.label}-${item.kind}`} type="button" onClick={() => runAction(item)} className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left ${itemIndex === index ? "bg-primary/15 text-primary" : "hover:bg-secondary/60"}`}>
                {Icon && <Icon className="h-4 w-4" />}
                <span className="flex-1">{item.label}</span>
                <span className="text-xs text-muted-foreground">{item.kind}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
