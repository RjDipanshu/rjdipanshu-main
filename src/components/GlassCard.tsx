import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  glow?: boolean;
}

export const GlassCard = ({ children, className, hover = true, glow = false }: GlassCardProps) => {
  return (
    <motion.div
      className={cn(
        "relative rounded-2xl",
        "bg-card/40 backdrop-blur-xl",
        "border border-white/10",
        "shadow-[0_8px_32px_rgba(0,0,0,0.3)]",
        hover && "transition-all duration-300 hover:border-white/20 hover:shadow-[0_8px_40px_rgba(0,212,255,0.15)]",
        glow && "before:absolute before:inset-0 before:rounded-2xl before:bg-gradient-to-r before:from-primary/20 before:via-transparent before:to-primary/20 before:blur-xl before:-z-10",
        className
      )}
      whileHover={hover ? { y: -4, scale: 1.01 } : undefined}
      transition={{ duration: 0.2 }}
    >
      {children}
    </motion.div>
  );
};
