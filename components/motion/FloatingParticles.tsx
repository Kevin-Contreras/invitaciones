"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

interface Snowflake {
  id: number;
  x: number;
  size: number;
  duration: number;
  delay: number;
  opacity: number;
  symbol: string;
  drift: number;
}

const SNOW_SYMBOLS = ["❄", "❅", "❆", "✧", "•"];

export function FloatingParticles({
  count = 35,
  className,
}: {
  count?: number;
  className?: string;
}) {
  const [snowflakes, setSnowflakes] = useState<Snowflake[]>([]);

  useEffect(() => {
    const generated = Array.from({ length: count }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      size: Math.random() * 14 + 12,
      duration: Math.random() * 8 + 7, // caída constante y suave
      delay: Math.random() * 7,
      opacity: Math.random() * 0.55 + 0.35,
      symbol: SNOW_SYMBOLS[Math.floor(Math.random() * SNOW_SYMBOLS.length)],
      drift: Math.random() * 40 - 20, // balanceo de viento horizontal
    }));
    setSnowflakes(generated);
  }, [count]);

  if (snowflakes.length === 0) return null;

  return (
    <div
      className={`pointer-events-none fixed inset-0 z-30 overflow-hidden ${className ?? ""}`}
      aria-hidden
    >
      {snowflakes.map((s) => (
        <motion.div
          key={s.id}
          className="absolute select-none font-serif text-[#7dd3fc] drop-shadow-[0_0_8px_rgba(56,189,248,0.5)]"
          style={{
            left: `${s.x}vw`,
            fontSize: `${s.size}px`,
          }}
          initial={{
            y: "-10vh",
            x: 0,
            opacity: 0,
            rotate: 0,
          }}
          animate={{
            y: "110vh",
            x: [0, s.drift, 0, -s.drift, 0],
            opacity: [0, s.opacity, s.opacity, 0],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: s.duration,
            delay: s.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          {s.symbol}
        </motion.div>
      ))}
    </div>
  );
}
