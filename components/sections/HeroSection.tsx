"use client";

import { motion } from "framer-motion";
import { Reveal } from "@/components/motion/Reveal";
import { invitationData } from "@/data/invitation";
import { Calendar, MapPin, Sparkles } from "lucide-react";

export function HeroSection() {
  const { quinceanera, event } = invitationData;

  return (
    <section
      id="hero"
      className="relative flex min-h-[92vh] flex-col items-center justify-center overflow-hidden py-20 px-4 text-center"
      aria-label="Mis XV Años - Información Principal"
    >
      <div className="relative z-10 mx-auto max-w-3xl flex flex-col items-center gap-7">
        
        {/* Badge Framer Luxury */}
        <motion.div
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="inline-flex items-center gap-2 rounded-full border border-[#a8cde8]/70 bg-white/80 px-5 py-2 shadow-[0_4px_16px_rgba(164,198,226,0.3)] backdrop-blur-md"
        >
          <span className="text-xs text-sky-500">✦</span>
          <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.3em] text-[#0f2d48]">
            Mis Quince Años
          </span>
          <span className="text-xs text-sky-500">✦</span>
        </motion.div>

        {/* Nombre de la Quinceañera estilo Editorial */}
        <div className="flex flex-col items-center gap-2">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="font-serif italic text-lg sm:text-xl text-[#3884b8]"
          >
            Celebramos los 15 años de
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif text-5xl sm:text-7xl md:text-8xl font-bold tracking-tight text-[#0f2d48] drop-shadow-sm px-2"
          >
            {quinceanera.fullName}
          </motion.h1>

          {/* Bendición de los padres directamente abajo del nombre (sin caja) */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="flex flex-col items-center gap-1 mt-3"
          >
            <p className="font-serif italic text-sm sm:text-base text-[#3884b8]">
              Con el amor y la bendición de mis padres
            </p>
            <p className="font-serif text-base sm:text-lg font-semibold text-[#0f2d48]">
              Patricia Bernardo y Pedro Antonio Rodríguez
            </p>
          </motion.div>
        </div>

        {/* Fecha y Lugar destacado */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="flex flex-col items-center gap-3"
        >
          <div className="h-0.5 w-20 bg-gradient-to-r from-transparent via-sky-300 to-transparent my-1" />
          <div className="rounded-2xl bg-white/90 px-6 py-3.5 shadow-[0_8px_25px_rgba(164,198,226,0.25)] border border-[#cfe3f5] flex flex-col gap-1 text-center">
            <p className="font-sans text-sm sm:text-base font-semibold text-[#0f2d48] tracking-wide uppercase">
              Sábado, 12 de Diciembre 2026
            </p>
            <p className="font-sans text-xs text-[#1d4e77]">
              {event.recepcion.venue} • {event.recepcion.city}
            </p>
          </div>
        </motion.div>

        {/* Cita */}
        <Reveal delay={0.75} direction="up">
          <p className="font-serif italic text-sm sm:text-base text-[#1d4e77] max-w-lg leading-relaxed text-balance">
            &ldquo;Hay momentos en la vida que se guardan en el corazón para siempre... Acompáñame a celebrar mis quince años.&rdquo;
          </p>
        </Reveal>
      </div>

      <motion.div
        className="absolute bottom-6 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden
      >
        <div className="h-9 w-5 rounded-full border border-sky-300 flex items-start justify-center pt-1.5 bg-white/50">
          <div className="h-2 w-0.5 rounded-full bg-sky-500" />
        </div>
      </motion.div>
    </section>
  );
}
