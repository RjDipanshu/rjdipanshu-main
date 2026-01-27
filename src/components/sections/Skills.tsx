import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { skills } from "@/data/portfolio";

export const Skills = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const categories = Object.entries(skills);

  return (
    <section
      id="skills"
      ref={ref}
      className="section-padding bg-surface-elevated relative"
    >
      <div className="container px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          {/* Section header */}
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-bright mb-4">
              Skills & Technologies
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              A comprehensive toolkit for building modern, scalable applications
            </p>
          </div>

          {/* Skills grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {categories.map(([category, skillList], categoryIndex) => (
              <motion.article
                key={category}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.1 * categoryIndex }}
                className="p-6 rounded-xl bg-card border border-border card-hover"
              >
                <h3 className="text-lg font-semibold text-bright mb-4">
                  {category}
                </h3>
                <ul className="flex flex-wrap gap-2">
                  {skillList.map((skill) => (
                    <li
                      key={skill}
                      className="px-3 py-1.5 text-sm bg-secondary text-secondary-foreground rounded-md border border-border hover:border-primary/50 transition-colors"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </motion.article>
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
        </motion.div>
      </div>
    </section>
  );
};
