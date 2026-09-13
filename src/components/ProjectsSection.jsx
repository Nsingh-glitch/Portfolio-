import { ArrowRight, ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";

const projects = [
  {
    id: 1,
    title: "LokPulse",
    description:
      "AI-powered co-pilot for politicians offering hyperlocal insights, voter sentiment analysis, and data-driven recommendations.",
    image: "/projects/lokpulse.png",
    tags: ["React", "Node.js", "Supabase"],
    demoUrl: "https://india-innovation-tau.vercel.app/",
    githubUrl: "https://github.com/Nsingh-glitch/india-innovation.git",
  },
  {
    id: 2,
    title: "SnapCut AI",
    description:
      "AI-based background removal tool that instantly extracts subjects from images with a fast and intuitive user experience.",
    image: "/projects/Snapcut.png",
    tags: ["TypeScript", "JavaScript", "CSS"],
    demoUrl: "https://snapcut-ai-c5mc.vercel.app/",
    githubUrl: "https://github.com/Nsingh-glitch/snapcut-ai.git",
  },
  {
    id: 3,
    title: "NeuroNexus",
    description:
      "Interactive EdTech platform that generates AI-powered quizzes and personalized learning experiences for students.",
    image:
      "/projects/Neuronexus.png",
    tags: ["React", "Django", "Python"],
    demoUrl: "#",
    githubUrl: "https://github.com/Nsingh-glitch/EdTech.git",
  },
  {
    id: 4,
    title: "Calculator",
    description: "Scientific calculator with advanced functions and a modern UI.",
    image: "/projects/calculator.png",
    tags: [ "JavaScript", "CSS"],
    demoUrl: "https://calculator-two-tau-16.vercel.app/",
    githubUrl: "https://github.com/Nsingh-glitch/Calculator"
  },


];

export const ProjectsSection = () => {
  return (
    <section id="projects" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          {" "}
          Featured <span className="text-primary"> Projects </span>
        </h2>

        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Here are some of my recent projects. Each project was carefully
          crafted with attention to detail, performance, and user experience.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className="group bg-card rounded-lg overflow-hidden shadow-xs card-hover"
            >
              <div className="h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>

              <div className="p-6">
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 text-xs font-medium border rounded-full bg-primary/20 text-secondary-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 className="text-xl font-semibold mb-1"> {project.title}</h3>
                <p className="text-muted-foreground text-sm mb-4">
                  {project.description}
                </p>
                <div className="flex justify-between items-center">
                  <div className="flex space-x-3">
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-foreground/80 hover:text-primary transition-colors duration-300"
                    >
                      <ExternalLink size={20} />
                    </a>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-foreground/80 hover:text-primary transition-colors duration-300"
                    >
                      <FaGithub size={20} />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            className="cosmic-button w-fit flex items-center mx-auto gap-2"
            target="_blank"
            rel="noopener noreferrer"
            href="https://github.com/Nsingh-glitch"
          >
            Check My Github <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
};