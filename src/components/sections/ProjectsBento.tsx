import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ExternalLink, Github, Lightbulb, Wrench, Trophy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { projects } from "@/data/portfolio";
import { GlassCard } from "@/components/GlassCard";
import { KineticText } from "@/components/KineticText";

const bentoClasses = [
  "lg:col-span-2 lg:row-span-2",
  "lg:col-span-1 lg:row-span-1",
  "lg:col-span-1 lg:row-span-2",
  "lg:col-span-2 lg:row-span-1",
];

export const ProjectsBento = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const featuredProjects = projects.filter((p) => p.featured);

  return (
    <section id="projects" ref={ref} className="section-padding bg-background relative overflow-hidden">
      <div className="container px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <KineticText
            as="h2"
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-bright mb-4"
          >
            Featured Projects
          </KineticText>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="text-muted-foreground max-w-2xl mx-auto"
          >
            Real-world applications showcasing problem-solving and engineering excellence
          </motion.p>
        </div>

        {/* Bento Projects Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto auto-rows-[minmax(280px,auto)]">
          {featuredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 40, rotateX: 10 }}
              animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
              transition={{ delay: 0.15 * index, duration: 0.6 }}
              className={bentoClasses[index % bentoClasses.length]}
              style={{ perspective: 1000 }}
            >
              <GlassCard className="h-full p-6 flex flex-col group" glow={index === 0}>
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-xl font-semibold text-bright group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <motion.a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg bg-white/5 text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    aria-label={`View ${project.title} on GitHub`}
                  >
                    <Github size={20} />
                  </motion.a>
                </div>

                {/* Problem */}
                <div className="mb-3">
                  <div className="flex items-center gap-2 text-sm text-primary/80 mb-1">
                    <Lightbulb size={14} />
                    <span>Problem</span>
                  </div>
                  <p className="text-sm text-foreground/80 line-clamp-2">{project.problem}</p>
                </div>

                {/* Solution - visible on larger cards */}
                <div className={`mb-3 ${index === 0 ? "" : "hidden lg:block"}`}>
                  <div className="flex items-center gap-2 text-sm text-primary/80 mb-1">
                    <Wrench size={14} />
                    <span>Solution</span>
                  </div>
                  <p className="text-sm text-foreground/80 line-clamp-2">{project.solution}</p>
                </div>

                {/* Outcome */}
                <div className="mb-4">
                  <div className="flex items-center gap-2 text-sm text-primary/80 mb-1">
                    <Trophy size={14} />
                    <span>Outcome</span>
                  </div>
                  <p className="text-sm text-foreground/80 line-clamp-2">{project.outcome}</p>
                </div>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mt-auto pt-4 border-t border-white/10">
                  {project.technologies.slice(0, 4).map((tech) => (
                    <motion.span
                      key={tech}
                      className="px-2 py-1 text-xs bg-white/5 text-muted-foreground rounded-md border border-white/10"
                      whileHover={{ scale: 1.05, borderColor: "hsl(var(--primary) / 0.5)" }}
                    >
                      {tech}
                    </motion.span>
                  ))}
                  {project.technologies.length > 4 && (
                    <span className="px-2 py-1 text-xs text-muted-foreground">
                      +{project.technologies.length - 4} more
                    </span>
                  )}
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>

        {/* View more */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
          className="text-center mt-12"
        >
          <Button variant="heroOutline" size="lg" asChild>
            <a href="https://github.com/RjDipanshu" target="_blank" rel="noopener noreferrer">
              <Github className="mr-2 h-4 w-4" />
              View All Projects on GitHub
              <ExternalLink className="ml-2 h-4 w-4" />
            </a>
          </Button>
        </motion.div>
      </div>
    </section>
  );
};
