import { useState } from "react";
import { cn } from "@/lib/utils";

const skills = [
  // Frontend
  { name: "HTML/CSS", level: 90, category: "frontend" },
  { name: "JavaScript", level: 85, category: "frontend" },
  { name: "React", level: 75, category: "frontend" },

  // Backend
  { name: "Python", level: 90, category: "backend" },
  { name: "Django", level: 88, category: "backend" },
  { name: "Flask", level: 75, category: "backend" },
  { name: "Spring Boot", level: 70, category: "backend" },
  { name: "REST APIs", level: 85, category: "backend" },
  { name: "SQL", level: 80, category: "backend" },
  { name: "MongoDB", level: 72, category: "backend" },
  { name: "SQLite", level: 82, category: "backend" },
  { name: "Oracle DB", level: 65, category: "backend" },

  // AI & Automation
  { name: "Agentic AI", level: 82, category: "ai" },
  { name: "RAG/CRAG", level: 78, category: "ai" },
  { name: "LangChain", level: 72, category: "ai" },
  { name: "n8n", level: 80, category: "ai" },
  { name: "Workflow Automation", level: 84, category: "ai" },

  // Tools & Cloud
  { name: "Git/GitHub", level: 88, category: "tools" },
  { name: "Linux", level: 78, category: "tools" },
  { name: "AWS EC2", level: 72, category: "tools" },
  { name: "AWS S3", level: 70, category: "tools" },
  { name: "Postman", level: 85, category: "tools" },
  { name: "VS Code", level: 92, category: "tools" },
  { name: "IntelliJ", level: 72, category: "tools" },
];

const categories = ["all", "frontend", "backend", "ai", "tools"];

export const SkillsSection = () => {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredSkills = skills.filter(
    (skill) => activeCategory === "all" || skill.category === activeCategory
  );

  return (
    <section
      id="skills"
      className="pt-24 pb-24 px-4 relative bg-secondary/30"
    >
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
          My <span className="text-primary">Skills</span>
        </h2>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category, key) => (
            <button
              key={key}
              onClick={() => setActiveCategory(category)}
              className={cn(
                "px-5 py-2 rounded-full transition-colors duration-300 capitalize",
                activeCategory === category
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary/70 text-foreground hover:bg-secondary"
              )}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSkills.map((skill, key) => (
            <div
              key={key}
              className="bg-card p-6 rounded-lg shadow-xs card-hover border border-border/50"
            >
              <div className="text-left mb-4">
                <h3 className="font-semibold text-lg">{skill.name}</h3>
              </div>

              <div className="w-full bg-secondary/50 h-2 rounded-full overflow-hidden">
                <div
                  className="bg-primary h-2 rounded-full origin-left animate-[grow_1.5s_ease-out]"
                  style={{ width: skill.level + "%" }}
                />
              </div>

              <div className="text-right mt-2">
                <span className="text-sm text-muted-foreground">
                  {skill.level}%
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};