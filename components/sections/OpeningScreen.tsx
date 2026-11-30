"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FloatingParticles } from "@/components/motion/FloatingParticles";
import { invitationData } from "@/data/invitation";
import { Sparkles, Calendar, Clock } from "lucide-react";

interface OpeningScreenProps {
  guestName: string;
  onOpen: () => void;
}

export function OpeningScreen({ guestName, onOpen }: OpeningScreenProps) {
  const [stage, setStage] = useState<"closed" | "opening" | "reading" | "done">("closed");
  const { quinceanera } = invitationData;

  function handleOpenEnvelope() {
    if (stage !== "closed") return;
    setStage("opening");

    setTimeout(() => {
      setStage("reading");
    }, 850);
  }

  function handleEnter() {
    setStage("done");
    setTimeout(onOpen, 700);
  }

  return (
    <AnimatePresence>
      {stage !== "done" ? (
        <motion.div
          key="opening-envelope-screen"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: 1.05,
            filter: "blur(10px)",
            transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] },
          }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden px-4 select-none"
          style={{
            // Fondo idéntico a la imagen: degradado suave blanco hielo a azul celeste pastel
            background: "linear-gradient(135deg, #f0f7fd 0%, #e1eef9 40%, #cfe3f5 100%)",
          }}
          role="dialog"
          aria-modal="true"
        >
          {/* Copos de nieve decorativos sutiles en los laterales estilo la imagen */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden select-none" aria-hidden>
            {/* Esquina superior izquierda */}
            <span className="absolute -top-4 -left-4 text-6xl text-sky-200/50 font-serif">❄</span>
            <span className="absolute top-16 left-6 text-4xl text-sky-200/40 font-serif">❅</span>
            <span className="absolute top-36 -left-2 text-5xl text-sky-200/45 font-serif">❆</span>
            <span className="absolute top-56 left-4 text-3xl text-sky-200/40 font-serif">❄</span>

            {/* Esquina superior derecha */}
            <span className="absolute top-20 right-8 text-5xl text-sky-200/45 font-serif">❄</span>
            <span className="absolute top-48 right-3 text-3xl text-sky-200/40 font-serif">❅</span>
            <span className="absolute bottom-24 right-6 text-4xl text-sky-200/35 font-serif">❆</span>

            {/* Gotas de rocío / perlas de cristal */}
            <div className="absolute top-28 left-12 w-3.5 h-3.5 rounded-full bg-gradient-to-br from-white/90 to-sky-300/60 shadow-[0_2px_6px_rgba(56,189,248,0.3)] border border-sky-100" />
            <div className="absolute top-44 right-16 w-3 h-3 rounded-full bg-gradient-to-br from-white/90 to-sky-300/60 shadow-[0_2px_6px_rgba(56,189,248,0.3)] border border-sky-100" />
          </div>

          <FloatingParticles count={18} className="z-0 opacity-60" />

          {/* CONTENEDOR PRINCIPAL DEL SOBRE IDÉNTICO A LA REFERENCIA */}
          <div className="relative z-20 w-[300px] sm:w-[380px] h-[220px] sm:h-[260px] perspective-[1200px] flex items-center justify-center">

            {/* CARTA INTERIOR QUE EMERGE Y SE PRESENTA */}
            <motion.div
              initial={{ y: 0, scale: 0.9, opacity: 0.85 }}
              animate={
                stage === "reading"
                  ? {
                      y: -45,
                      scale: 1.05,
                      opacity: 1,
                      zIndex: 50,
                      boxShadow: "0 20px 45px rgba(186, 215, 237, 0.7), 0 0 25px rgba(255, 255, 255, 0.9)",
                    }
                  : stage === "opening"
                  ? {
                      y: -130,
                      scale: 0.95,
                      opacity: 1,
                      zIndex: 35,
                    }
                  : {
                      y: 0,
                      scale: 0.9,
                      opacity: 0.85,
                      zIndex: 10,
                    }
              }
              transition={{
                duration: stage === "reading" ? 0.7 : 0.8,
                ease: [0.19, 1, 0.22, 1],
              }}
              className="absolute w-[94%] min-h-[280px] sm:min-h-[310px] rounded-2xl bg-gradient-to-b from-white via-[#f4f9fd] to-[#e8f3fc] p-6 border border-sky-200/90 shadow-xl flex flex-col justify-between text-center overflow-hidden"
            >
              <div className="flex flex-col items-center">
                <span className="font-sans text-[10px] uppercase tracking-[0.3em] text-sky-600 font-bold">
                  ❄ Mis Quince Años ❄
                </span>
                <h1 className="font-serif text-3xl sm:text-4xl font-bold text-sky-950 mt-1 tracking-tight">
                  {quinceanera.fullName}
                </h1>
                <div className="h-0.5 w-16 bg-gradient-to-r from-transparent via-sky-300 to-transparent my-2" />
              </div>

              <div className="flex flex-col gap-2 my-1">
                <p className="font-serif italic text-xs text-sky-800 leading-relaxed">
                  &ldquo;Acompáñame a celebrar una fecha mágica e inolvidable.&rdquo;
                </p>

                <div className="bg-sky-50/80 rounded-xl p-2.5 border border-sky-200/70 flex flex-col gap-1 text-[11px] text-sky-900 font-sans">
                  <div className="flex items-center justify-center gap-1.5 font-semibold text-sky-950">
                    <Calendar className="h-3.5 w-3.5 text-sky-500" />
                    <span>Sábado, 12 de Diciembre 2026</span>
                  </div>
                  <div className="flex items-center justify-center gap-1.5 text-sky-800/80 text-[10px]">
                    <Clock className="h-3 w-3 text-sky-500" />
                    <span>Misa: 12:00 PM • Fiesta: 13:00 a 18:00 hrs</span>
                  </div>
                </div>

                {guestName && (
                  <p className="font-sans text-[11px] text-sky-800">
                    Invitación para: <strong className="font-semibold text-sky-950">{guestName}</strong>
                  </p>
                )}
              </div>

              {stage === "reading" ? (
                <motion.button
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2 }}
                  onClick={handleEnter}
                  className="w-full mt-2 py-2.5 rounded-xl bg-gradient-to-r from-sky-400 to-sky-500 text-white font-sans text-xs font-semibold shadow-md hover:from-sky-500 hover:to-sky-600 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Ver Toda la Invitación</span>
                </motion.button>
              ) : (
                <div className="h-6" />
              )}
            </motion.div>

            {/* PARTE TRASERA DEL SOBRE (CELESTE CLARO PASTEL) */}
            <div className="absolute inset-0 rounded-sm bg-gradient-to-b from-[#e5f1fb] to-[#d6e9f8] border border-[#a8cde8] shadow-[0_12px_30px_rgba(164,198,226,0.35)] z-0" />

            {/* LATERALES DEL SOBRE CON LÍNEAS PRECISAS COMO EN LA FOTO */}
            <div
              className="absolute inset-0 z-20 pointer-events-none overflow-hidden"
              style={{
                clipPath: "polygon(0% 0%, 50% 50%, 0% 100%)",
                background: "linear-gradient(135deg, #e4eff8 0%, #c9e0f2 100%)",
                borderLeft: "1px solid #9fc4e2",
              }}
            />
            <div
              className="absolute inset-0 z-20 pointer-events-none overflow-hidden"
              style={{
                clipPath: "polygon(100% 0%, 50% 50%, 100% 100%)",
                background: "linear-gradient(225deg, #e4eff8 0%, #c9e0f2 100%)",
                borderRight: "1px solid #9fc4e2",
              }}
            />

            {/* SOLAPA INFERIOR DEL SOBRE */}
            <div
              className="absolute inset-0 z-25 pointer-events-none overflow-hidden"
              style={{
                clipPath: "polygon(0% 100%, 50% 48%, 100% 100%)",
                background: "linear-gradient(to top, #c7dff1 0%, #dbeaf6 100%)",
                borderBottom: "1px solid #9fc4e2",
              }}
            />

            {/* SOLAPA SUPERIOR (TRIÁNGULO QUE SE LEVANTA) */}
            <motion.div
              initial={{ rotateX: 0 }}
              animate={
                stage !== "closed"
                  ? {
                      rotateX: 180,
                      zIndex: 5,
                      filter: "brightness(0.96)",
                    }
                  : {
                      rotateX: 0,
                      zIndex: 30,
                    }
              }
              transition={{ duration: 0.65, ease: [0.4, 0, 0.2, 1] }}
              style={{
                transformOrigin: "top center",
                clipPath: "polygon(0% 0%, 50% 60%, 100% 0%)",
              }}
              className="absolute inset-0 bg-gradient-to-b from-[#f2f8fd] via-[#e2effa] to-[#d3e6f6] border-t border-[#9fc4e2] flex items-center justify-center cursor-pointer shadow-sm"
              onClick={handleOpenEnvelope}
            >
              {/* Sello de hielo / copo de nieve interactivo como en la imagen */}
              {stage === "closed" && (
                <motion.div
                  animate={{ scale: [1, 1.08, 1] }}
                  transition={{ repeat: Infinity, duration: 2.4, ease: "easeInOut" }}
                  className="absolute top-[35%] -translate-y-1/2 flex items-center justify-center cursor-pointer"
                >
                  <div className="h-11 w-11 rounded-full bg-gradient-to-br from-white via-sky-100 to-sky-300 p-0.5 shadow-[0_2px_12px_rgba(56,189,248,0.35)] flex items-center justify-center border border-sky-300/80">
                    <span className="text-xl text-sky-600 drop-shadow-[0_1px_2px_rgba(255,255,255,0.8)]">
                      ❄
                    </span>
                  </div>
                </motion.div>
              )}
            </motion.div>

          </div>

          {/* TEXTO EXACTO DEBAJO DEL SOBRE COMO EN LA IMAGEN */}
          {stage === "closed" && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="relative z-30 mt-8 flex flex-col items-center gap-2 cursor-pointer"
              onClick={handleOpenEnvelope}
            >
              <p className="font-serif text-[11px] sm:text-xs tracking-[0.25em] text-[#335672] uppercase font-medium">
                TOCA EL SELLO PARA ABRIR TU INVITACIÓN
              </p>
            </motion.div>
          )}

          {stage === "reading" && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="relative z-30 mt-6 font-serif text-xs text-[#335672] italic"
            >
              ❄ Toca &ldquo;Ver Toda la Invitación&rdquo; para ingresar ❄
            </motion.p>
          )}
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
