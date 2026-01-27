import { motion } from "framer-motion";

interface FluidDividerProps {
  variant?: "wave" | "blob" | "organic";
  flip?: boolean;
  className?: string;
}

export const FluidDivider = ({ variant = "wave", flip = false, className = "" }: FluidDividerProps) => {
  const paths = {
    wave: "M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,122.7C672,117,768,139,864,144C960,149,1056,139,1152,122.7C1248,107,1344,85,1392,74.7L1440,64L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z",
    blob: "M0,160L60,165.3C120,171,240,181,360,165.3C480,149,600,107,720,112C840,117,960,171,1080,181.3C1200,192,1320,160,1380,144L1440,128L1440,320L1380,320C1320,320,1200,320,1080,320C960,320,840,320,720,320C600,320,480,320,360,320C240,320,120,320,60,320L0,320Z",
    organic: "M0,192L48,176C96,160,192,128,288,128C384,128,480,160,576,181.3C672,203,768,213,864,197.3C960,181,1056,139,1152,128C1248,117,1344,139,1392,149.3L1440,160L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z",
  };

  return (
    <div className={`relative w-full overflow-hidden ${className}`} style={{ height: "120px" }}>
      <motion.svg
        viewBox="0 0 1440 320"
        className={`absolute w-full h-full ${flip ? "rotate-180" : ""}`}
        preserveAspectRatio="none"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <defs>
          <linearGradient id="fluidGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="hsl(var(--primary) / 0.1)" />
            <stop offset="50%" stopColor="hsl(var(--glow-secondary) / 0.15)" />
            <stop offset="100%" stopColor="hsl(var(--primary) / 0.1)" />
          </linearGradient>
        </defs>
        <motion.path
          fill="url(#fluidGradient)"
          d={paths[variant]}
          animate={{
            d: [paths[variant], paths.blob, paths.organic, paths[variant]],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </motion.svg>
    </div>
  );
};
