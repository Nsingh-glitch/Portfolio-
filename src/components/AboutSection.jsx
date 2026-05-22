import { Briefcase, Code2, Sparkles } from "lucide-react";

export const AboutSection = () => {
  return (
    <section id="about" className="py-25 px-4 relative overflow-hidden">
      {/* Background Blur Effects */}
      <div className="absolute top-20 left-10 w-52 h-52 bg-primary/10 blur-3xl rounded-full pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-52 h-52 bg-primary/5 blur-3xl rounded-full pointer-events-none" />

      <div className="container mx-auto max-w-4xl relative z-10">
        {/* Heading */}
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-bold">
            About <span className="text-primary">Me</span>
          </h2>
        </div>

        {/* Main Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.02fr_0.98fr] gap-4 xl:gap-5 items-stretch">

          {/* LEFT CARD */}
          <div className="h-full">
            <div className="h-full backdrop-blur-sm bg-background/40 border border-border/50 rounded-2xl p-4 md:p-5 shadow-lg flex flex-col justify-between">

              {/* Top Content */}
              <div>
                <h3 className="text-[1.4rem] font-semibold leading-snug mb-3 text-left">
                  Aspiring Software Engineer & Full-Stack Developer
                </h3>

                <p className="text-muted-foreground leading-6 text-sm text-left">
                  I'm a Computer Science undergraduate at NSUT Delhi passionate
                  about building scalable web applications, automation systems,
                  and modern software solutions.
                </p>

                <p className="text-muted-foreground leading-6 text-sm mt-3 text-left">
                  I enjoy transforming ideas into practical and user-focused
                  products while continuously exploring software engineering,
                  cloud technologies, and intelligent workflows.
                </p>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-2.5 mt-5">
                  <div className="rounded-xl border border-border/50 bg-background/50 p-2.5 text-center">
                    <h4 className="text-base font-bold text-primary">500+</h4>
                    <p className="text-[11px] text-muted-foreground mt-1">
                      LeetCode
                    </p>
                  </div>

                  <div className="rounded-xl border border-border/50 bg-background/50 p-2.5 text-center">
                    <h4 className="text-base font-bold text-primary">10+</h4>
                    <p className="text-[11px] text-muted-foreground mt-1">
                      Projects
                    </p>
                  </div>

                  <div className="rounded-xl border border-border/50 bg-background/50 p-2.5 text-center">
                    <h4 className="text-base font-bold text-primary">Top 10</h4>
                    <p className="text-[11px] text-muted-foreground mt-1">
                      Hackathon
                    </p>
                  </div>
                </div>
              </div>

              {/* Buttons */}
              <div className="flex flex-wrap gap-3 pt-5">
                <a
                  href="#contact"
                  className="cosmic-button min-w-[135px] text-center text-sm"
                >
                  Get In Touch
                </a>

                <a
                  href="https://drive.google.com/file/d/1kyJ4V7Fsa0WDl4lx-bucuy3JBauA-rT1/view?usp=sharing"
                  className="min-w-[135px] px-4 py-2 rounded-full border border-primary/30 text-primary hover:bg-primary/10 transition-all duration-300 text-center text-sm"
                >
                  Download CV
                </a>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="grid grid-cols-1 gap-4 h-full">

            {/* Card 1 */}
            <div className="group relative overflow-hidden rounded-2xl border border-border/50 bg-background/50 backdrop-blur-sm px-4 py-5 flex items-center min-h-[125px] hover:border-primary/30 transition-all duration-500 hover:-translate-y-1">

              <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="relative flex items-center gap-3.5 w-full">
                <div className="p-2.5 rounded-xl bg-primary/10 border border-primary/20 shrink-0">
                  <Code2 className="h-4.5 w-4.5 text-primary" />
                </div>

                <div>
                  <h4 className="font-semibold text-base mb-1">
                    Full-Stack Development
                  </h4>

                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Building scalable web applications using modern frameworks,
                    REST APIs, and backend technologies.
                  </p>
                </div>
              </div>
            </div>

            {/* Card 2 */}
            <div className="group relative overflow-hidden rounded-2xl border border-border/50 bg-background/50 backdrop-blur-sm px-4 py-5 flex items-center min-h-[125px] hover:border-primary/30 transition-all duration-500 hover:-translate-y-1">

              <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="relative flex items-center gap-3.5 w-full">
                <div className="p-2.5 rounded-xl bg-primary/10 border border-primary/20 shrink-0">
                  <Sparkles className="h-4.5 w-4.5 text-primary" />
                </div>

                <div>
                  <h4 className="font-semibold text-base mb-1">
                    Automation Systems
                  </h4>

                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Developing automation workflows and scalable systems using
                    modern technologies and intelligent tools.
                  </p>
                </div>
              </div>
            </div>

            {/* Card 3 */}
            <div className="group relative overflow-hidden rounded-2xl border border-border/50 bg-background/50 backdrop-blur-sm px-4 py-5 flex items-center min-h-[125px] hover:border-primary/30 transition-all duration-500 hover:-translate-y-1">

              <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="relative flex items-center gap-3.5 w-full">
                <div className="p-2.5 rounded-xl bg-primary/10 border border-primary/20 shrink-0">
                  <Briefcase className="h-4.5 w-4.5 text-primary" />
                </div>

                <div>
                  <h4 className="font-semibold text-base mb-1">
                    Problem Solving
                  </h4>

                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Solving coding challenges and building efficient,
                    real-world software solutions.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};