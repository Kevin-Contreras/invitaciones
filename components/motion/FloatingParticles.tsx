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

const SNOW_SYMBOLS = ["❄", "❅", "❆", "✧"];

export function FloatingParticles({
  count = 28,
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
      size: Math.random() * 12 + 18, // Tamaño suave y elegante (18px a 30px)
      duration: Math.random() * 8 + 10, // Caída muy suave, lenta y tranquila
      delay: Math.random() * 7,
      opacity: Math.random() * 0.2 + 0.25, // Opacidad tenue y delicada (0.25 a 0.45)
      symbol: SNOW_SYMBOLS[Math.floor(Math.random() * SNOW_SYMBOLS.length)],
      drift: Math.random() * 40 - 20,
    }));
    setSnowflakes(generated);
  }, [count]);

  if (snowflakes.length === 0) return null;

  return (
    <div
      className={`pointer-events-none fixed inset-0 overflow-hidden ${className ?? "z-0"}`}
      aria-hidden
    >
      {snowflakes.map((s) => (
        <motion.div
          key={s.id}
          className="absolute select-none font-serif text-[#8ec5ee] drop-shadow-[0_0_6px_rgba(186,230,253,0.3)]"
          style={{
            left: `${s.x}vw`,
            fontSize: `${s.size}px`,
          }}
          initial={{
            y: "-12vh",
            x: 0,
            opacity: 0,
            rotate: 0,
          }}
          animate={{
            y: "112vh",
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
