import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { GraduationCap, Lightbulb, Code, Rocket } from "lucide-react";
import { aboutContent } from "@/data/portfolio";
import { GlassCard } from "@/components/GlassCard";
import { KineticText } from "@/components/KineticText";

const highlightIcons = [Lightbulb, Code, Rocket, GraduationCap];

export const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" ref={ref} className="section-padding bg-background relative overflow-hidden">
      <div className="container px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="max-w-5xl mx-auto"
        >
          {/* Section header */}
          <div className="text-center mb-16">
            <KineticText
              as="h2"
              className="text-3xl sm:text-4xl md:text-5xl font-bold text-bright mb-4"
            >
              About Me
            </KineticText>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 }}
              className="text-muted-foreground max-w-2xl mx-auto"
            >
              A passionate engineer building the future with code and AI
            </motion.p>
          </div>

          {/* Content grid */}
          <div className="grid md:grid-cols-2 gap-12 items-start">
            {/* Left: Summary */}
            <div>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.3 }}
                className="text-lg text-foreground/90 leading-relaxed mb-6"
              >
                {aboutContent.summary}
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.4 }}
                className="text-muted-foreground leading-relaxed mb-8"
              >
                {aboutContent.details}
              </motion.p>

              {/* Education card */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.5 }}
              >
                <GlassCard className="p-6" glow>
                  <div className="flex items-start gap-4">
                    <motion.div
                      className="p-3 rounded-xl bg-primary/10 text-primary"
                      whileHover={{ scale: 1.1, rotate: 5 }}
                    >
                      <GraduationCap size={24} />
                    </motion.div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-bright mb-3">Education</h3>
                      <div className="space-y-3">
                        {aboutContent.educationHistory.map((edu, index) => (
                          <div
                            key={edu.degree}
                            className={index > 0 ? "pt-3 border-t border-white/10" : ""}
                          >
                            <p className="text-sm text-foreground font-medium">
                              {edu.degree}
                            </p>
                            <p className="text-sm text-muted-foreground">
                              {edu.institution}
                            </p>
                            <p className="text-sm text-muted-foreground">
                              {edu.period} • {edu.scoreLabel}:{" "}
                              <span className="text-primary">{edu.score}</span>
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            </div>

            {/* Right: Highlights */}
            <div className="space-y-4">
              <motion.h3
                initial={{ opacity: 0, x: 20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.3 }}
                className="text-xl font-semibold text-bright mb-6"
              >
                What I bring to the table
              </motion.h3>
              {aboutContent.highlights.map((highlight, index) => {
                const Icon = highlightIcons[index];
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: 30 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.4 + index * 0.1 }}
                  >
                    <GlassCard className="p-4 flex items-start gap-4 group">
                      <motion.div
                        className="p-2 rounded-lg bg-primary/10 text-primary shrink-0"
                        whileHover={{ scale: 1.1, rotate: -5 }}
                      >
                        <Icon size={18} />
                      </motion.div>
                      <p className="text-foreground/90 group-hover:text-foreground transition-colors">
                        {highlight}
                      </p>
                    </GlassCard>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
