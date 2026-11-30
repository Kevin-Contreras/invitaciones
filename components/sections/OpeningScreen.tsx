"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GoldShimmerText } from "@/components/motion/GoldShimmerText";
import { FloatingParticles } from "@/components/motion/FloatingParticles";
import { AnimatedGradient } from "@/components/motion/AnimatedGradient";
import { invitationData } from "@/data/invitation";

interface OpeningScreenProps {
  guestName: string;
  onOpen: () => void;
}

export function OpeningScreen({ guestName, onOpen }: OpeningScreenProps) {
  const [closing, setClosing] = useState(false);

  function handleOpen() {
    setClosing(true);
    setTimeout(onOpen, 900);
  }

  const { quinceanera, event } = invitationData;

  return (
    <AnimatePresence>
      {!closing ? (
        <motion.div
          key="opening"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: 1.05,
            filter: "blur(8px)",
            transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] },
          }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden"
          style={{ background: "var(--bg-primary)" }}
          role="dialog"
          aria-modal="true"
          aria-label="Pantalla de apertura de la invitación de XV años"
        >
          <AnimatedGradient className="z-0" />
          <FloatingParticles count={20} className="z-0" />

          <div className="relative z-10 flex flex-col items-center gap-8 px-6 text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.19, 1, 0.22, 1] }}
              className="flex flex-col items-center gap-1"
            >
              <span className="font-sans text-xs uppercase tracking-[0.35em] text-[#38BDF8] font-semibold flex items-center gap-2">
                ❄ Mis XV Años ❄
              </span>
              <p className="font-serif italic text-xs text-sky-200/80">
                Una Noche Mágica en el Reino del Hielo
              </p>
              <div className="gold-divider my-3 w-28" aria-hidden />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.5, ease: [0.19, 1, 0.22, 1] }}
              className="flex flex-col items-center gap-3"
            >
              <span className="font-serif text-xl sm:text-2xl italic text-[color:var(--text-secondary)]">
                Festejando los XV de
              </span>
              <GoldShimmerText
                text={quinceanera.fullName}
                size="lg"
                as="h1"
                className="leading-tight text-4xl sm:text-5xl md:text-6xl"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 1.1, ease: [0.19, 1, 0.22, 1] }}
              className="flex flex-col items-center gap-1"
            >
              <p className="font-sans text-sm text-[color:var(--text-muted)]">
                {event.recepcion.day}, 12 de Diciembre de 2026
              </p>
              <p className="font-sans text-sm text-[color:var(--text-muted)]">
                {event.recepcion.venue} — {event.recepcion.city}
              </p>
            </motion.div>

            {guestName && guestName !== "Invitado Especial" && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.4, duration: 0.6 }}
                className="rounded-2xl border border-[#38BDF8]/20 bg-[#38BDF8]/5 px-6 py-3"
              >
                <p className="font-sans text-sm text-[color:var(--text-muted)]">
                  Invitación especial para:
                </p>
                <p className="font-serif text-base font-semibold text-[#38BDF8]">
                  {guestName}
                </p>
              </motion.div>
            )}

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 1.6, ease: [0.19, 1, 0.22, 1] }}
            >
              <motion.button
                onClick={handleOpen}
                className="group relative overflow-hidden rounded-full bg-[#38BDF8] px-10 py-4 font-sans text-sm font-semibold text-[#082F49] shadow-[0_8px_32px_rgba(56,189,248,0.4)]"
                whileHover={{
                  scale: 1.04,
                  boxShadow: "0 12px 40px rgba(56,189,248,0.55)",
                }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.2 }}
              >
                <motion.span
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                  initial={{ x: "-100%" }}
                  whileHover={{ x: "100%" }}
                  transition={{ duration: 0.5 }}
                  aria-hidden
                />
                Abrir Invitación Mágica ❄
              </motion.button>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2, duration: 0.8 }}
            className="absolute bottom-8 left-0 right-0 flex flex-col items-center gap-1"
            aria-hidden
          >
            <motion.div
              className="h-8 w-0.5 bg-gradient-to-b from-[#38BDF8]/50 to-transparent"
              animate={{ scaleY: [1, 0, 1] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            />
            <span className="font-sans text-[10px] uppercase tracking-[0.2em] text-[color:var(--text-muted)]">
              Scroll
            </span>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
