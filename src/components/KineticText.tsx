import { motion, useScroll, useTransform, useMotionValue, useSpring } from "framer-motion";
import { useRef, useEffect } from "react";

interface KineticTextProps {
  children: string;
  className?: string;
  as?: "h1" | "h2" | "h3" | "span";
  gradient?: boolean;
}

export const KineticText = ({ 
  children, 
  className = "", 
  as: Component = "h2",
  gradient = false 
}: KineticTextProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.85, 1, 0.95]);
  const rotateX = useTransform(scrollYProgress, [0, 0.5, 1], [5, 0, -5]);
  
  const springMouseX = useSpring(mouseX, { stiffness: 150, damping: 15 });
  const springMouseY = useSpring(mouseY, { stiffness: 150, damping: 15 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      
      mouseX.set((e.clientX - centerX) / rect.width * 10);
      mouseY.set((e.clientY - centerY) / rect.height * 10);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  const MotionComponent = motion[Component];

  return (
    <motion.div ref={ref} style={{ perspective: 1000 }} className="inline-block">
      <MotionComponent
        className={`${className} ${gradient ? "text-gradient" : ""}`}
        style={{
          scale,
          rotateX,
          rotateY: springMouseX,
          rotateZ: useTransform(springMouseY, (y) => y * 0.05),
          transformStyle: "preserve-3d",
        }}
      >
        {children.split("").map((char, index) => (
          <motion.span
            key={index}
            className="inline-block"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.02, duration: 0.3 }}
            viewport={{ once: true }}
            whileHover={{ 
              scale: 1.1, 
              color: "hsl(var(--primary))",
              transition: { duration: 0.1 } 
            }}
          >
            {char === " " ? "\u00A0" : char}
          </motion.span>
        ))}
      </MotionComponent>
    </motion.div>
  );
};
