"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";

interface Snowflake {
  id: number;
  x: number;
  y: number;
  size: number;
  duration: number;
  delay: number;
  opacity: number;
  symbol: string;
}

interface FloatingParticlesProps {
  count?: number;
  className?: string;
}

const SNOW_SYMBOLS = ["❄", "❅", "❆", "✦", "•"];

export function FloatingParticles({
  count = 24,
  className,
}: FloatingParticlesProps) {
  const prefersReduced = useReducedMotionSafe();
  const [snowflakes, setSnowflakes] = useState<Snowflake[]>([]);

  useEffect(() => {
    const generated = Array.from({ length: count }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 14 + 10,
      duration: Math.random() * 6 + 6,
      delay: Math.random() * 5,
      opacity: Math.random() * 0.5 + 0.3,
      symbol: SNOW_SYMBOLS[Math.floor(Math.random() * SNOW_SYMBOLS.length)],
    }));
    setSnowflakes(generated);
  }, [count]);

  if (prefersReduced) return null;
  if (snowflakes.length === 0) return null;

  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className ?? ""}`}
      aria-hidden
    >
      {snowflakes.map((s) => (
        <motion.div
          key={s.id}
          className="absolute select-none font-serif text-sky-200 drop-shadow-[0_0_8px_rgba(56,189,248,0.7)]"
          style={{
            left: `${s.x}%`,
            top: `${s.y}%`,
            fontSize: `${s.size}px`,
            opacity: s.opacity,
          }}
          animate={{
            y: [-25, 25, -25],
            x: [-15, 15, -15],
            rotate: [0, 180, 360],
            opacity: [s.opacity * 0.4, s.opacity, s.opacity * 0.4],
          }}
          transition={{
            duration: s.duration,
            delay: s.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          {s.symbol}
        </motion.div>
      ))}
    </div>
  );
}