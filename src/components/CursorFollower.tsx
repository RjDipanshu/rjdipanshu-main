import { useRef, useEffect, useState } from "react";
import { motion, useSpring, useMotionValue } from "framer-motion";

interface Particle {
  id: number;
  x: number;
  y: number;
  opacity: number;
  scale: number;
}

export const CursorFollower = () => {
  const [particles, setParticles] = useState<Particle[]>([]);
  const particleId = useRef(0);
  const cursorX = useMotionValue(0);
  const cursorY = useMotionValue(0);
  const lastPosition = useRef({ x: 0, y: 0 });

  const springX = useSpring(cursorX, { stiffness: 500, damping: 28 });
  const springY = useSpring(cursorY, { stiffness: 500, damping: 28 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);

      // Only create particle if mouse moved enough
      const dx = e.clientX - lastPosition.current.x;
      const dy = e.clientY - lastPosition.current.y;
      const distance = Math.sqrt(dx * dx + dy * dy);

      if (distance > 8) {
        lastPosition.current = { x: e.clientX, y: e.clientY };
        
        const newParticle: Particle = {
          id: particleId.current++,
          x: e.clientX,
          y: e.clientY,
          opacity: 0.6,
          scale: Math.random() * 0.5 + 0.5,
        };

        setParticles((prev) => [...prev.slice(-20), newParticle]);

        // Remove particle after animation
        setTimeout(() => {
          setParticles((prev) => prev.filter((p) => p.id !== newParticle.id));
        }, 800);
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [cursorX, cursorY]);

  return (
    <>
      {/* Main cursor glow */}
      <motion.div
        className="fixed top-0 left-0 w-6 h-6 rounded-full pointer-events-none z-[9999] mix-blend-screen"
        style={{
          x: springX,
          y: springY,
          translateX: "-50%",
          translateY: "-50%",
          background: "radial-gradient(circle, hsl(var(--primary)) 0%, transparent 70%)",
          boxShadow: "0 0 20px 10px hsl(var(--primary) / 0.3)",
        }}
      />

      {/* Cursor ring */}
      <motion.div
        className="fixed top-0 left-0 w-10 h-10 rounded-full border border-primary/30 pointer-events-none z-[9998]"
        style={{
          x: springX,
          y: springY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      />

      {/* Particle trail */}
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="fixed top-0 left-0 w-2 h-2 rounded-full pointer-events-none z-[9997]"
          initial={{
            x: particle.x,
            y: particle.y,
            scale: particle.scale,
            opacity: particle.opacity,
          }}
          animate={{
            scale: 0,
            opacity: 0,
          }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          style={{
            translateX: "-50%",
            translateY: "-50%",
            background: "hsl(var(--primary))",
            boxShadow: "0 0 8px 2px hsl(var(--primary) / 0.5)",
          }}
        />
      ))}
    </>
  );
};
