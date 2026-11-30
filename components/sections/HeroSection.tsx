"use client";

import { motion } from "framer-motion";
import { StaggerText } from "@/components/motion/StaggerText";
import { FloatingParticles } from "@/components/motion/FloatingParticles";
import { AnimatedGradient } from "@/components/motion/AnimatedGradient";
import { Reveal } from "@/components/motion/Reveal";
import { invitationData } from "@/data/invitation";

export function HeroSection() {
  const { quinceanera, event, hashtag } = invitationData;

  return (
    <section
      id="hero"
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden py-24 section-padding"
      aria-label="Mis XV Años - Información Principal"
    >
      <AnimatedGradient className="z-0" />
      <FloatingParticles count={22} className="z-0" />

      <div className="absolute inset-0 z-0" aria-hidden>
        <div className="absolute left-0 top-0 h-px w-full bg-gradient-to-r from-transparent via-[#D4AF37]/30 to-transparent" />
        <div className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-[#D4AF37]/30 to-transparent" />
      </div>

      <div className="relative z-10 flex flex-col items-center gap-8 text-center max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.19, 1, 0.22, 1] }}
          className="flex flex-col items-center gap-3"
        >
          <span className="font-sans text-xs uppercase tracking-[0.4em] text-[#D4AF37] font-semibold">
            Mis XV Años
          </span>
          <div className="gold-divider w-16" aria-hidden />
        </motion.div>

        <div className="flex flex-col items-center gap-2">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="font-serif text-2xl sm:text-3xl italic text-[color:var(--text-secondary)]"
          >
            Celebramos los 15 de
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, delay: 0.5, ease: [0.19, 1, 0.22, 1] }}
            className="gold-shimmer-text font-serif text-5xl font-bold leading-tight tracking-wide sm:text-6xl md:text-7xl lg:text-8xl"
          >
            {quinceanera.fullName}
          </motion.h1>
        </div>

        <Reveal delay={0.7} direction="up">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl mx-auto my-2">
            <div className="card-glass rounded-2xl p-4 border border-[#D4AF37]/15">
              <span className="font-sans text-[11px] uppercase tracking-wider text-[color:var(--text-muted)] block mb-1">
                Mis Padres
              </span>
              <p className="font-serif text-sm font-semibold text-[color:var(--text-primary)]">
                {quinceanera.parents}
              </p>
            </div>
            <div className="card-glass rounded-2xl p-4 border border-[#D4AF37]/15">
              <span className="font-sans text-[11px] uppercase tracking-wider text-[color:var(--text-muted)] block mb-1">
                Mis Padrinos
              </span>
              <p className="font-serif text-sm font-semibold text-[color:var(--text-primary)]">
                {quinceanera.godparents}
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.9} direction="up">
          <div className="flex flex-col items-center gap-4">
            <div className="gold-divider w-32" aria-hidden />
            <div className="flex flex-col items-center gap-1.5">
              <p className="font-sans text-sm font-medium uppercase tracking-[0.25em] text-[#D4AF37]">
                {event.recepcion.day}, {new Date(event.recepcion.date).toLocaleDateString("es-ES", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </p>
              <p className="font-sans text-sm text-[color:var(--text-muted)]">
                {event.recepcion.venue} — {event.recepcion.city}
              </p>
            </div>
            <p className="font-sans text-xs text-[color:var(--text-muted)] tracking-wider">
              {hashtag}
            </p>
          </div>
        </Reveal>

        <Reveal delay={1.1} direction="up">
          <div className="flex flex-col items-center gap-2 pt-2">
            <p className="font-serif text-base italic text-[color:var(--text-secondary)] max-w-md text-balance leading-relaxed">
              &ldquo;Hay momentos en la vida que son irrepetibles, pero compartirlos con las personas que más quiero los hace mágicos e inolvidables.&rdquo;
            </p>
            <p className="font-sans text-xs text-[color:var(--text-muted)]">
              — {quinceanera.fullName}
            </p>
          </div>
        </Reveal>
      </div>

      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden
      >
        <div className="h-10 w-5 rounded-full border border-[#D4AF37]/30 flex items-start justify-center pt-1.5">
          <div className="h-2.5 w-0.5 rounded-full bg-[#D4AF37]/60" />
        </div>
      </motion.div>
    </section>
  );
}
