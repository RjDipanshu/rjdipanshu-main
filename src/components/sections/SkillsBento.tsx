import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Code, Brain, Cloud, Database, Smartphone, Wrench } from "lucide-react";
import { skills } from "@/data/portfolio";
import { GlassCard } from "@/components/GlassCard";
import { KineticText } from "@/components/KineticText";

const categoryIcons: Record<string, React.ReactNode> = {
  "Programming Languages": <Code className="w-6 h-6" />,
  "Frontend Technologies": <Smartphone className="w-6 h-6" />,
  "Backend & Databases": <Database className="w-6 h-6" />,
  "AI & Machine Learning": <Brain className="w-6 h-6" />,
  "Cloud & DevOps": <Cloud className="w-6 h-6" />,
  "Tools & Platforms": <Wrench className="w-6 h-6" />,
};


export const SkillsBento = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const categories = Object.entries(skills);

  return (
    <section
      id="skills"
      ref={ref}
      className="section-padding bg-surface-elevated relative overflow-hidden"
    >
      <div className="container px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <KineticText
            as="h2"
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-bright mb-4"
          >
            Skills & Technologies
          </KineticText>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="text-muted-foreground max-w-2xl mx-auto"
          >
            A comprehensive toolkit for building modern, scalable applications
          </motion.p>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {categories.map(([category, skillList], index) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ delay: 0.1 * index, duration: 0.5 }}
            >
              <GlassCard className="p-6" glow={index === 0}>
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 rounded-lg bg-primary/10 text-primary">
                    {categoryIcons[category]}
                  </div>
                  <h3 className="text-lg font-semibold text-bright">{category}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {skillList.map((skill, skillIndex) => (
                    <motion.span
                      key={skill}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={isInView ? { opacity: 1, scale: 1 } : {}}
                      transition={{ delay: 0.1 * index + 0.03 * skillIndex }}
                      className="px-3 py-1.5 text-sm bg-white/5 text-foreground rounded-lg border border-white/10 hover:border-primary/50 hover:bg-primary/10 transition-all cursor-default"
                      whileHover={{ scale: 1.05, y: -2 }}
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>

        {/* ATS-friendly text */}
        <div className="sr-only">
          <h3>Technical Skills Summary</h3>
          <p>
            Programming Languages: Java, Python, Dart, SQL. 
            Frontend Technologies: Flutter, React, HTML, CSS, Streamlit. 
            Backend and Databases: MySQL, REST APIs, Firebase. 
            AI and Machine Learning: Machine Learning, LSTM Networks, Transformers, Generative AI, Computer Vision, LangChain, MediaPipe. 
            Cloud and DevOps: AWS Certified Developer Associate, Git, GitHub, Google Colab. 
            Tools and Platforms: VS Code, Android Studio, Jupyter Notebooks.
          </p>
        </div>
      </div>
    </section>
  );
};
