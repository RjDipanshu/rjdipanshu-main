import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Briefcase, Award, Calendar, ExternalLink, X } from "lucide-react";
import { experience, certifications } from "@/data/portfolio";
import { GlassCard } from "@/components/GlassCard";
import { KineticText } from "@/components/KineticText";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export const Experience = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [selectedCert, setSelectedCert] = useState<{
    name: string;
    url: string;
    isImage: boolean;
  } | null>(null);

  const openCertificate = (name: string, url: string) => {
    const isImage = url.endsWith('.jpeg') || url.endsWith('.jpg') || url.endsWith('.png');
    setSelectedCert({ name, url, isImage });
  };

  return (
    <>
      <section id="experience" ref={ref} className="section-padding bg-surface-elevated relative overflow-hidden">
        <div className="container px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            {/* Section header */}
            <div className="text-center mb-16">
              <KineticText
                as="h2"
                className="text-3xl sm:text-4xl md:text-5xl font-bold text-bright mb-4"
              >
                Experience & Certifications
              </KineticText>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.2 }}
                className="text-muted-foreground max-w-2xl mx-auto"
              >
                Continuous learning and professional growth
              </motion.p>
            </div>

            <div className="max-w-5xl mx-auto">
              {/* Experience */}
              <div className="mb-16">
                <motion.div
                  className="flex items-center gap-3 mb-8"
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.3 }}
                >
                  <motion.div
                    className="p-2 rounded-xl bg-primary/10 text-primary"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                  >
                    <Briefcase size={20} />
                  </motion.div>
                  <h3 className="text-2xl font-semibold text-bright">Professional Experience</h3>
                </motion.div>

                <div className="space-y-6">
                  {experience.map((exp, index) => (
                    <motion.article
                      key={index}
                      initial={{ opacity: 0, x: -30 }}
                      animate={isInView ? { opacity: 1, x: 0 } : {}}
                      transition={{ delay: 0.4 + index * 0.1 }}
                      className="relative pl-8 pb-6"
                    >
                      {/* Timeline line */}
                      <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-primary/50 to-transparent" />
                      {/* Timeline dot */}
                      <motion.div
                        className="absolute -left-1.5 top-0 w-4 h-4 rounded-full bg-primary border-4 border-background shadow-[0_0_10px_hsl(var(--primary)/0.5)]"
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      />

                      <GlassCard className="p-5" glow>
                        <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                          <h4 className="text-lg font-semibold text-bright">{exp.title}</h4>
                          <div className="flex items-center gap-1 text-sm text-muted-foreground glass-card px-2 py-1 rounded-lg">
                            <Calendar size={14} />
                            {exp.period}
                          </div>
                        </div>
                        <p className="text-primary font-medium mb-2">{exp.company}</p>
                        <p className="text-sm text-muted-foreground mb-3">{exp.description}</p>
                        <ul className="space-y-1">
                          {exp.highlights.map((highlight, i) => (
                            <li key={i} className="text-sm text-foreground/80 flex items-start gap-2">
                              <span className="text-primary mt-1">•</span>
                              {highlight}
                            </li>
                          ))}
                        </ul>
                      </GlassCard>
                    </motion.article>
                  ))}
                </div>
              </div>

              {/* Certifications */}
              <div>
                <motion.div
                  className="flex items-center gap-3 mb-8"
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.5 }}
                >
                  <motion.div
                    className="p-2 rounded-xl bg-primary/10 text-primary"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                  >
                    <Award size={20} />
                  </motion.div>
                  <h3 className="text-2xl font-semibold text-bright">Certifications</h3>
                </motion.div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {certifications.map((cert, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20, scale: 0.95 }}
                      animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
                      transition={{ delay: 0.6 + index * 0.05 }}
                    >
                      {cert.certificateUrl ? (
                        <button
                          onClick={() => openCertificate(cert.name, cert.certificateUrl!)}
                          className="block h-full w-full text-left group"
                        >
                          <GlassCard className="p-4 h-full transition-all duration-300 group-hover:border-primary/50 group-hover:shadow-[0_0_20px_hsl(var(--primary)/0.2)]">
                            <div className="flex items-start justify-between mb-2">
                              <span className="px-2 py-1 text-xs bg-primary/10 text-primary rounded-lg">
                                {cert.type}
                              </span>
                              <div className="flex items-center gap-2">
                                <span className="text-xs text-muted-foreground">{cert.date}</span>
                                <ExternalLink size={12} className="text-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                              </div>
                            </div>
                            <h4 className="font-semibold text-foreground mb-1 group-hover:text-primary transition-colors">{cert.name}</h4>
                            <p className="text-sm text-muted-foreground">{cert.issuer}</p>
                            {cert.score && (
                              <p className="text-xs text-primary mt-2">Score: {cert.score}</p>
                            )}
                            <p className="text-xs text-primary/70 mt-2 opacity-0 group-hover:opacity-100 transition-opacity">Click to view certificate →</p>
                          </GlassCard>
                        </button>
                      ) : (
                        <GlassCard className="p-4 h-full">
                          <div className="flex items-start justify-between mb-2">
                            <span className="px-2 py-1 text-xs bg-primary/10 text-primary rounded-lg">
                              {cert.type}
                            </span>
                            <span className="text-xs text-muted-foreground">{cert.date}</span>
                          </div>
                          <h4 className="font-semibold text-foreground mb-1">{cert.name}</h4>
                          <p className="text-sm text-muted-foreground">{cert.issuer}</p>
                          {cert.score && (
                            <p className="text-xs text-primary mt-2">Score: {cert.score}</p>
                          )}
                        </GlassCard>
                      )}
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Certificate Modal */}
      <Dialog open={!!selectedCert} onOpenChange={() => setSelectedCert(null)}>
        <DialogContent className="max-w-4xl w-[95vw] h-[90vh] p-0 overflow-hidden bg-background/95 backdrop-blur-xl border-primary/20">
          <DialogHeader className="p-4 border-b border-border/50">
            <DialogTitle className="text-lg font-semibold text-foreground pr-8">
              {selectedCert?.name}
            </DialogTitle>
          </DialogHeader>
          <div className="flex-1 w-full h-[calc(90vh-80px)] overflow-auto">
            {selectedCert?.isImage ? (
              <img
                src={selectedCert.url}
                alt={selectedCert.name}
                className="w-full h-full object-contain"
              />
            ) : (
              <iframe
                src={selectedCert?.url}
                className="w-full h-full"
                title={selectedCert?.name}
              />
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};
