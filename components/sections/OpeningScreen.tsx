"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FloatingParticles } from "@/components/motion/FloatingParticles";
import { AnimatedGradient } from "@/components/motion/AnimatedGradient";
import { GoldShimmerText } from "@/components/motion/GoldShimmerText";
import { invitationData } from "@/data/invitation";
import { Sparkles, Mail, Heart } from "lucide-react";

interface OpeningScreenProps {
  guestName: string;
  onOpen: () => void;
}

export function OpeningScreen({ guestName, onOpen }: OpeningScreenProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [closing, setClosing] = useState(false);

  const { quinceanera, event } = invitationData;

  function handleOpenEnvelope() {
    if (isOpen) return;
    setIsOpen(true);
    // Permite ver la carta saliendo del sobre y luego transiciona suavemente a la web
    setTimeout(() => {
      setClosing(true);
      setTimeout(onOpen, 800);
    }, 1800);
  }

  return (
    <AnimatePresence>
      {!closing ? (
        <motion.div
          key="opening-envelope"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: 1.05,
            filter: "blur(10px)",
            transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] },
          }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden px-4"
          style={{ background: "radial-gradient(ellipse at center, #0c2d48 0%, #030a16 100%)" }}
          role="dialog"
          aria-modal="true"
          aria-label="Invitación XV Años - Sobre Interactivo"
        >
          <AnimatedGradient className="z-0 opacity-60" />
          <FloatingParticles count={26} className="z-0" />

          {/* Mensaje superior */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative z-10 mb-6 flex flex-col items-center text-center"
          >
            <span className="font-sans text-xs uppercase tracking-[0.35em] text-[#38BDF8] font-semibold flex items-center gap-2">
              ❄ Mis XV Años ❄
            </span>
            <p className="font-serif italic text-sm text-sky-200 mt-1">
              Una invitación muy especial para ti
            </p>
          </motion.div>

          {/* Contenedor del Sobre y Carta */}
          <div className="relative z-20 w-[310px] sm:w-[360px] h-[230px] sm:h-[260px] perspective-[1000px] flex items-center justify-center">
            
            {/* CARTA / TARJETA INTERIOR */}
            <motion.div
              initial={{ y: 0, scale: 0.95 }}
              animate={
                isOpen
                  ? { y: -130, scale: 1.05, zIndex: 30 }
                  : { y: 0, scale: 0.95, zIndex: 10 }
              }
              transition={{ duration: 1.1, ease: [0.19, 1, 0.22, 1], delay: isOpen ? 0.35 : 0 }}
              className="absolute w-[92%] h-[92%] rounded-2xl bg-gradient-to-b from-sky-50 via-white to-sky-100 p-5 shadow-[0_10px_35px_rgba(56,189,248,0.3)] border border-sky-300 flex flex-col items-center justify-between text-center select-none"
            >
              <div className="flex flex-col items-center gap-0.5">
                <span className="font-sans text-[10px] uppercase tracking-[0.25em] text-sky-600 font-bold">
                  ❄ Mis XV Años ❄
                </span>
                <h2 className="font-serif text-2xl font-bold text-sky-950">
                  {quinceanera.fullName}
                </h2>
                <div className="h-0.5 w-12 bg-sky-300 rounded-full my-1" />
              </div>

              <div className="flex flex-col items-center gap-1">
                <p className="font-serif italic text-xs text-sky-800">
                  Acompáñame a celebrar una noche mágica en el reino de hielo.
                </p>
                <div className="rounded-lg bg-sky-100/80 px-3 py-1 border border-sky-200">
                  <p className="font-sans text-[11px] font-semibold text-sky-900">
                    Sábado, 12 de Diciembre 2026
                  </p>
                </div>
              </div>

              {guestName && (
                <p className="font-sans text-[10px] text-sky-700">
                  Invitación para: <strong className="font-semibold text-sky-900">{guestName}</strong>
                </p>
              )}
            </motion.div>

            {/* CUERPO TRASERO DEL SOBRE */}
            <div className="absolute inset-0 rounded-2xl bg-[#082f49] border-2 border-sky-400/40 shadow-2xl z-0" />

            {/* SOLAPA SUPERIOR (TAPA QUE SE ABRE GIRANDO HACIA ARRIBA) */}
            <motion.div
              initial={{ rotateX: 0 }}
              animate={isOpen ? { rotateX: 180, zIndex: 5 } : { rotateX: 0, zIndex: 25 }}
              transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
              style={{ transformOrigin: "top" }}
              className="absolute top-0 left-0 right-0 h-[52%] bg-gradient-to-b from-[#0f4369] to-[#0a3350] border-t-2 border-sky-300/60 rounded-t-2xl shadow-md flex items-center justify-center overflow-hidden"
            >
              {/* Sello de hielo / copo en la solapa */}
              {!isOpen && (
                <div className="flex flex-col items-center gap-1">
                  <div className="h-10 w-10 rounded-full bg-sky-400/20 border border-sky-300 flex items-center justify-center text-sky-200 shadow-[0_0_12px_rgba(56,189,248,0.5)]">
                    <span className="text-xl">❄</span>
                  </div>
                </div>
              )}
            </motion.div>

            {/* PARTE DELANTERA INFERIOR DEL SOBRE (BOLSILLO) */}
            <div
              className="absolute bottom-0 left-0 right-0 h-[60%] bg-gradient-to-t from-[#051c2e] to-[#082f49] border-b-2 border-x-2 border-sky-400/40 rounded-b-2xl z-20 flex flex-col items-center justify-end pb-3 shadow-[0_-4px_15px_rgba(0,0,0,0.3)] pointer-events-none"
            >
              {/* Adorno frontal del sobre */}
              <div className="flex items-center gap-2 text-sky-300/80 text-xs font-serif">
                <span>✦</span>
                <span className="uppercase tracking-widest text-[9px] text-sky-200 font-sans">
                  Reino de Hielo
                </span>
                <span>✦</span>
              </div>
            </div>

          </div>

          {/* BOTÓN INTERACTIVO PARA ABRIR LA CARTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="relative z-30 mt-8 flex flex-col items-center gap-3"
          >
            <motion.button
              onClick={handleOpenEnvelope}
              disabled={isOpen}
              whileHover={{ scale: 1.05, boxShadow: "0 10px 30px rgba(56,189,248,0.6)" }}
              whileTap={{ scale: 0.95 }}
              className="group relative overflow-hidden rounded-full bg-gradient-to-r from-sky-400 to-sky-300 px-8 py-3.5 font-sans text-sm font-bold text-[#082F49] shadow-[0_8px_25px_rgba(56,189,248,0.4)] flex items-center gap-2 cursor-pointer transition-all duration-300 disabled:opacity-80"
            >
              <Mail className="h-4 w-4" />
              <span>{isOpen ? "Abriendo Invitación Mágica... ❄" : "Toca para Abrir la Carta ❄"}</span>
            </motion.button>

            <p className="font-sans text-[11px] text-sky-300/70 tracking-wide">
              {isOpen ? "¡Bienvenido a mis XV Años!" : "Haz clic sobre el botón para abrir el sobre"}
            </p>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
