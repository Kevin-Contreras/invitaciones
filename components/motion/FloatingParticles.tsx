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
      size: Math.random() * 18 + 20, // Más grandes (de 20px a 38px)
      duration: Math.random() * 9 + 8, // Caída suave y tranquila
      delay: Math.random() * 8,
      opacity: Math.random() * 0.35 + 0.25, // Suaves para no opacar el fondo
      symbol: SNOW_SYMBOLS[Math.floor(Math.random() * SNOW_SYMBOLS.length)],
      drift: Math.random() * 50 - 25,
    }));
    setSnowflakes(generated);
  }, [count]);

  if (snowflakes.length === 0) return null;

  return (
    <div
      // z-0 para que permanezca detrás de todo el contenido, tarjetas y textos
      className={`pointer-events-none fixed inset-0 z-0 overflow-hidden ${className ?? ""}`}
      aria-hidden
    >
      {snowflakes.map((s) => (
        <motion.div
          key={s.id}
          className="absolute select-none font-serif text-[#a8cde8]/70 drop-shadow-[0_0_10px_rgba(186,230,253,0.4)]"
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
