"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FloatingParticles } from "@/components/motion/FloatingParticles";
import { AnimatedGradient } from "@/components/motion/AnimatedGradient";
import { invitationData } from "@/data/invitation";
import { Sparkles, Calendar, Clock, MapPin } from "lucide-react";

interface OpeningScreenProps {
  guestName: string;
  onOpen: () => void;
}

export function OpeningScreen({ guestName, onOpen }: OpeningScreenProps) {
  const [stage, setStage] = useState<"closed" | "opening" | "reading" | "done">("closed");
  const { quinceanera, event } = invitationData;

  function handleOpenEnvelope() {
    if (stage !== "closed") return;
    setStage("opening");
    
    // 1. La solapa se abre hacia arriba (0s a 0.6s)
    // 2. La carta se desliza y se posiciona en el centro en tamaño grande (0.7s)
    setTimeout(() => {
      setStage("reading");
    }, 900);
  }

  function handleEnter() {
    setStage("done");
    setTimeout(onOpen, 750);
  }

  return (
    <AnimatePresence>
      {stage !== "done" ? (
        <motion.div
          key="opening-envelope-screen"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: 1.08,
            filter: "blur(12px)",
            transition: { duration: 0.75, ease: [0.25, 0.46, 0.45, 0.94] },
          }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden px-4 select-none"
          style={{
            background: "radial-gradient(circle at center, #0e3b5e 0%, #031221 60%, #01060e 100%)",
          }}
          role="dialog"
          aria-modal="true"
        >
          <AnimatedGradient className="z-0 opacity-70" />
          <FloatingParticles count={28} className="z-0" />

          {/* Destellos de fondo */}
          <div className="absolute inset-0 z-0 pointer-events-none">
            <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-sky-400/15 rounded-full blur-3xl animate-pulse" />
          </div>

          {/* Encabezado */}
          <motion.div
            initial={{ opacity: 0, y: -24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="relative z-10 mb-6 flex flex-col items-center text-center"
          >
            <div className="flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-950/60 px-4 py-1.5 backdrop-blur-md shadow-[0_0_15px_rgba(56,189,248,0.3)]">
              <span className="text-sky-300 text-sm">❄</span>
              <span className="font-sans text-[11px] uppercase tracking-[0.3em] text-sky-200 font-semibold">
                Mis Quince Años
              </span>
              <span className="text-sky-300 text-sm">❄</span>
            </div>
          </motion.div>

          {/* CONTENEDOR 3D DEL SOBRE Y CARTA */}
          <div className="relative z-20 w-[320px] sm:w-[380px] h-[230px] sm:h-[260px] perspective-[1200px] flex items-center justify-center">

            {/* CARTA PERGAMINO ELEGANTE QUE SALE Y CRECE */}
            <motion.div
              initial={{ y: 0, scale: 0.88, opacity: 0.9 }}
              animate={
                stage === "reading"
                  ? {
                      y: -40,
                      scale: 1.05,
                      opacity: 1,
                      zIndex: 50,
                      boxShadow: "0 20px 50px rgba(0,0,0,0.7), 0 0 35px rgba(56,189,248,0.5)",
                    }
                  : stage === "opening"
                  ? {
                      y: -140,
                      scale: 0.95,
                      opacity: 1,
                      zIndex: 35,
                    }
                  : {
                      y: 0,
                      scale: 0.88,
                      opacity: 0.85,
                      zIndex: 10,
                    }
              }
              transition={{
                duration: stage === "reading" ? 0.7 : 0.8,
                ease: [0.19, 1, 0.22, 1],
              }}
              className="absolute w-[94%] min-h-[290px] sm:min-h-[320px] rounded-2xl bg-gradient-to-b from-[#f8fafc] via-[#f0f9ff] to-[#e0f2fe] p-6 border-2 border-sky-200/90 shadow-2xl flex flex-col justify-between text-center overflow-hidden"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 50% 0%, rgba(56,189,248,0.15) 0%, transparent 75%)",
              }}
            >
              {/* Marca de agua Frozen */}
              <div className="absolute top-2 right-3 text-sky-200/50 text-4xl font-serif pointer-events-none select-none">
                ❄
              </div>
              <div className="absolute bottom-2 left-3 text-sky-200/50 text-4xl font-serif pointer-events-none select-none">
                ❄
              </div>

              {/* Contenido de la carta */}
              <div className="flex flex-col items-center">
                <span className="font-serif italic text-xs tracking-wider text-sky-700 font-medium">
                  Nos complace invitarte a celebrar los
                </span>
                <span className="font-sans text-xs uppercase tracking-[0.35em] text-sky-600 font-bold mt-1">
                  XV Años de
                </span>
                <h1 className="font-serif text-3xl sm:text-4xl font-bold text-sky-950 mt-1 tracking-tight drop-shadow-sm">
                  {quinceanera.fullName}
                </h1>
                <div className="h-0.5 w-16 bg-gradient-to-r from-transparent via-sky-400 to-transparent my-2" />
              </div>

              <div className="flex flex-col gap-2 my-1">
                <p className="font-serif italic text-xs text-slate-600 px-2 leading-relaxed">
                  &ldquo;Hay momentos en la vida que se guardan en el corazón para siempre...&rdquo;
                </p>

                <div className="bg-sky-500/10 rounded-xl p-2.5 border border-sky-200/80 flex flex-col gap-1 text-[11px] text-sky-900 font-sans">
                  <div className="flex items-center justify-center gap-1.5 font-semibold text-sky-950">
                    <Calendar className="h-3.5 w-3.5 text-sky-600" />
                    <span>Sábado, 12 de Diciembre 2026</span>
                  </div>
                  <div className="flex items-center justify-center gap-1.5 text-slate-600 text-[10px]">
                    <Clock className="h-3 w-3 text-sky-600" />
                    <span>Misa: 12:00 PM • Fiesta: 13:00 a 18:00 hrs</span>
                  </div>
                </div>

                {guestName && (
                  <p className="font-sans text-[11px] text-sky-800">
                    Para: <strong className="font-semibold text-sky-950">{guestName}</strong>
                  </p>
                )}
              </div>

              {/* Botón dentro de la carta para entrar */}
              {stage === "reading" ? (
                <motion.button
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2 }}
                  onClick={handleEnter}
                  className="w-full mt-2 py-2.5 rounded-xl bg-gradient-to-r from-sky-500 to-sky-600 text-white font-sans text-xs font-semibold shadow-md hover:from-sky-600 hover:to-sky-700 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Ver Todos los Detalles</span>
                </motion.button>
              ) : (
                <div className="h-6" />
              )}
            </motion.div>

            {/* BASE TRASERA DEL SOBRE */}
            <div className="absolute inset-0 rounded-2xl bg-[#07243a] border border-sky-400/30 shadow-2xl z-0" />

            {/* SOLAPAS LATERALES INTERIORES DEL SOBRE (DISEÑO TRIANGULAR REALISTA) */}
            <div
              className="absolute inset-0 z-20 pointer-events-none rounded-2xl overflow-hidden"
              style={{
                clipPath: "polygon(0% 0%, 50% 50%, 0% 100%)",
                background: "linear-gradient(135deg, #092c47 0%, #051c2e 100%)",
                borderLeft: "2px solid rgba(56,189,248,0.3)",
              }}
            />
            <div
              className="absolute inset-0 z-20 pointer-events-none rounded-2xl overflow-hidden"
              style={{
                clipPath: "polygon(100% 0%, 50% 50%, 100% 100%)",
                background: "linear-gradient(225deg, #092c47 0%, #051c2e 100%)",
                borderRight: "2px solid rgba(56,189,248,0.3)",
              }}
            />

            {/* SOLAPA INFERIOR DEL SOBRE */}
            <div
              className="absolute inset-0 z-25 pointer-events-none rounded-2xl overflow-hidden"
              style={{
                clipPath: "polygon(0% 100%, 50% 48%, 100% 100%)",
                background: "linear-gradient(to top, #041422 0%, #093252 100%)",
                borderBottom: "2px solid rgba(56,189,248,0.4)",
              }}
            />

            {/* SOLAPA SUPERIOR (TAPA QUE SE DESDOBLA HACIA ARRIBA EN 3D) */}
            <motion.div
              initial={{ rotateX: 0 }}
              animate={
                stage !== "closed"
                  ? {
                      rotateX: 180,
                      zIndex: 5,
                      filter: "brightness(0.7)",
                    }
                  : {
                      rotateX: 0,
                      zIndex: 30,
                    }
              }
              transition={{ duration: 0.65, ease: [0.4, 0, 0.2, 1] }}
              style={{
                transformOrigin: "top center",
                clipPath: "polygon(0% 0%, 50% 55%, 100% 0%)",
              }}
              className="absolute inset-0 bg-gradient-to-b from-[#114b75] via-[#0c3858] to-[#082840] shadow-md border-t-2 border-sky-300/60 rounded-t-2xl flex items-center justify-center cursor-pointer"
              onClick={handleOpenEnvelope}
            >
              {/* Sello de Hielo / Lacre de Copo */}
              {stage === "closed" && (
                <motion.div
                  animate={{ scale: [1, 1.08, 1] }}
                  transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
                  className="absolute top-[32%] -translate-y-1/2 flex items-center justify-center"
                >
                  <div className="h-12 w-12 rounded-full bg-gradient-to-br from-sky-300 to-sky-600 p-0.5 shadow-[0_0_18px_rgba(56,189,248,0.7)] flex items-center justify-center">
                    <div className="h-full w-full rounded-full bg-[#082a44] flex items-center justify-center border border-sky-200">
                      <span className="text-2xl text-sky-200 drop-shadow-[0_0_8px_rgba(255,255,255,0.8)]">
                        ❄
                      </span>
                    </div>
                  </div>
                </motion.div>
              )}
            </motion.div>

          </div>

          {/* BOTÓN EXTERNO CUANDO EL SOBRE ESTÁ CERRADO */}
          {stage === "closed" && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="relative z-30 mt-8 flex flex-col items-center gap-3"
            >
              <motion.button
                onClick={handleOpenEnvelope}
                whileHover={{ scale: 1.05, boxShadow: "0 10px 35px rgba(56,189,248,0.6)" }}
                whileTap={{ scale: 0.95 }}
                className="group relative overflow-hidden rounded-full bg-gradient-to-r from-sky-400 via-sky-300 to-sky-400 px-8 py-3.5 font-sans text-sm font-bold text-[#082F49] shadow-[0_8px_25px_rgba(56,189,248,0.4)] flex items-center gap-2 cursor-pointer transition-all duration-300"
              >
                <Sparkles className="h-4 w-4" />
                <span>Toca el Sobre para Abrir ❄</span>
              </motion.button>

              <p className="font-sans text-[11px] text-sky-300/70 tracking-wide">
                Toca el sobre o el botón para revelar la carta
              </p>
            </motion.div>
          )}

          {/* INSTRUCCIÓN CUANDO LA CARTA YA ESTÁ DESPLEGADA */}
          {stage === "reading" && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="relative z-30 mt-6 font-sans text-xs text-sky-200/80"
            >
              ❄ Toca &ldquo;Ver Todos los Detalles&rdquo; para entrar ❄
            </motion.p>
          )}
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
