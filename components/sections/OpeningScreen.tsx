"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { invitationData } from "@/data/invitation";
import { Calendar, Clock, Sparkles } from "lucide-react";

interface OpeningScreenProps {
  guestName: string;
  onOpen: () => void;
}

export function OpeningScreen({ guestName, onOpen }: OpeningScreenProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [closing, setClosing] = useState(false);
  const { quinceanera } = invitationData;

  function handleOpen() {
    if (isOpen) return;
    setIsOpen(true);
  }

  function handleEnter() {
    setClosing(true);
    setTimeout(onOpen, 600);
  }

  return (
    <AnimatePresence>
      {!closing ? (
        <motion.div
          key="luxury-envelope-screen"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: 1.05,
            filter: "blur(8px)",
            transition: { duration: 0.6, ease: "easeInOut" },
          }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-y-auto overflow-x-hidden p-4 select-none"
          style={{
            background: "radial-gradient(ellipse at 50% 40%, #ffffff 0%, #edf5fc 60%, #d8eaf8 100%)",
          }}
          role="dialog"
          aria-modal="true"
        >
          {/* Destello de luz suave de fondo */}
          <div className="absolute inset-0 pointer-events-none select-none overflow-hidden" aria-hidden>
            <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] sm:w-[550px] h-[350px] sm:h-[550px] bg-sky-200/35 rounded-full blur-3xl pointer-events-none" />
            
            {/* Copos de nieve flotantes estéticos muy sutiles */}
            <span className="absolute top-8 left-6 text-3xl sm:text-4xl text-sky-300/40 font-serif">❄</span>
            <span className="absolute bottom-16 left-8 text-2xl sm:text-3xl text-sky-300/35 font-serif">❆</span>
            <span className="absolute top-10 right-6 text-3xl sm:text-4xl text-sky-300/40 font-serif">❄</span>
            <span className="absolute bottom-20 right-8 text-2xl sm:text-3xl text-sky-300/35 font-serif">❆</span>
          </div>

          {/* CONTENEDOR CENTRAL DEL SOBRE TOTALMENTE RESPONSIVE */}
          <div className="relative z-20 flex flex-col items-center w-full max-w-[420px] my-auto">
            
            {/* DIMENSIONES ADAPTABLES: w-full con max-w-[340px] en móviles muy pequeños */}
            <div className="relative w-full max-w-[320px] xs:max-w-[350px] sm:max-w-[400px] h-[210px] xs:h-[230px] sm:h-[260px] flex items-center justify-center">

              {/* LA TARJETA / CARTA QUE SE EXTRAE */}
              <motion.div
                initial={{ y: 0, scale: 0.92, opacity: 0 }}
                animate={
                  isOpen
                    ? {
                        y: -50,
                        scale: 1.02,
                        opacity: 1,
                        zIndex: 40,
                        transition: { delay: 0.35, duration: 0.65, ease: [0.16, 1, 0.3, 1] },
                      }
                    : {
                        y: 0,
                        scale: 0.92,
                        opacity: 0,
                        zIndex: 5,
                      }
                }
                className="absolute w-[94%] min-h-[290px] xs:min-h-[310px] sm:min-h-[330px] rounded-2xl bg-white p-4 sm:p-6 shadow-[0_20px_50px_rgba(30,70,110,0.25)] border border-sky-100 flex flex-col justify-between text-center"
              >
                {/* Filete decorativo interior */}
                <div className="absolute inset-1.5 sm:inset-2 rounded-xl border border-sky-200/60 pointer-events-none" />

                <div className="flex flex-col items-center relative z-10 pt-0.5 sm:pt-1">
                  <span className="font-serif italic text-[11px] sm:text-xs tracking-widest text-[#3884b8] font-medium uppercase">
                    Invitación de Honor
                  </span>
                  <span className="font-sans text-[9px] sm:text-[10px] uppercase tracking-[0.35em] text-sky-500 font-bold mt-0.5">
                    Mis Quince Años
                  </span>
                  <h1 className="font-serif text-2xl xs:text-3xl sm:text-4xl font-bold text-[#0f2d48] mt-1 tracking-tight">
                    {quinceanera.fullName}
                  </h1>
                  <div className="h-0.5 w-14 sm:w-16 bg-gradient-to-r from-transparent via-sky-300 to-transparent my-1.5" />
                </div>

                <div className="flex flex-col gap-1.5 sm:gap-2 my-1 relative z-10">
                  <p className="font-serif italic text-[11px] sm:text-xs text-[#1d4e77] leading-relaxed px-1">
                    &ldquo;Hay momentos únicos en la vida que se guardan en el corazón para siempre. Acompáñame a celebrar este gran sueño.&rdquo;
                  </p>

                  <div className="bg-[#f0f7fd] rounded-xl p-2.5 sm:p-3 border border-[#cfe3f5] flex flex-col gap-1 text-[10px] sm:text-[11px] text-[#0f2d48] font-sans shadow-inner">
                    <div className="flex items-center justify-center gap-1.5 font-semibold">
                      <Calendar className="h-3.5 w-3.5 text-sky-500 shrink-0" />
                      <span>Sábado, 12 de Diciembre de 2026</span>
                    </div>
                    <div className="flex items-center justify-center gap-1.5 text-sky-800/80 text-[9px] sm:text-[10px]">
                      <Clock className="h-3 w-3 text-sky-500 shrink-0" />
                      <span>Misa: 12:00 PM • Recepción: 13:00 a 18:00 hrs</span>
                    </div>
                  </div>

                  {guestName && (
                    <p className="font-sans text-[10px] sm:text-[11px] text-[#335672]">
                      Invitación para: <strong className="font-semibold text-[#0f2d48]">{guestName}</strong>
                    </p>
                  )}
                </div>

                {isOpen && (
                  <motion.button
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.55 }}
                    onClick={handleEnter}
                    className="relative z-10 w-full mt-1.5 py-2.5 sm:py-3 rounded-xl bg-gradient-to-r from-sky-500 to-[#0284c7] text-white font-sans text-xs font-semibold shadow-lg hover:from-sky-600 hover:to-[#0369a1] transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-98"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>Ingresar a la Invitación</span>
                  </motion.button>
                )}
              </motion.div>

              {/* BOLSILLO TRASERO DEL SOBRE */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-b from-[#e3effa] to-[#cbe1f5] border border-[#a0c6e4] shadow-[0_15px_35px_rgba(70,120,170,0.2)] z-0" />

              {/* FORRO INTERIOR CON TEXTURA CELESTE DE SEDA */}
              <div className="absolute inset-1.5 sm:inset-2 rounded-xl bg-gradient-to-b from-[#d5e7f7] to-[#eaf3fb] z-0 overflow-hidden opacity-90" />

              {/* SOLAPAS FRONTALES (Diseño moderno estilo origami) */}
              <div
                className="absolute inset-0 z-20 pointer-events-none rounded-2xl overflow-hidden"
                style={{
                  clipPath: "polygon(0% 0%, 50% 52%, 0% 100%)",
                  background: "linear-gradient(135deg, #e7f2fb 0%, #cce2f4 100%)",
                }}
              />
              <div
                className="absolute inset-0 z-20 pointer-events-none rounded-2xl overflow-hidden"
                style={{
                  clipPath: "polygon(100% 0%, 50% 52%, 100% 100%)",
                  background: "linear-gradient(225deg, #e7f2fb 0%, #cce2f4 100%)",
                }}
              />
              <div
                className="absolute inset-0 z-25 pointer-events-none rounded-2xl overflow-hidden"
                style={{
                  clipPath: "polygon(0% 100%, 50% 48%, 100% 100%)",
                  background: "linear-gradient(to top, #b9d7ef 0%, #d8eaf8 100%)",
                }}
              />

              {/* SOLAPA SUPERIOR QUE SE ABRE */}
              <motion.div
                initial={false}
                animate={
                  isOpen
                    ? {
                        rotateX: 180,
                        zIndex: 5,
                        transition: { duration: 0.65, ease: [0.4, 0, 0.2, 1] },
                      }
                    : {
                        rotateX: 0,
                        zIndex: 30,
                      }
                }
                style={{
                  transformOrigin: "top center",
                  transformStyle: "preserve-3d",
                  clipPath: "polygon(0% 0%, 50% 65%, 100% 0%)",
                }}
                className="absolute inset-0 bg-gradient-to-b from-[#f2f8fd] via-[#dcedfa] to-[#c7e0f4] rounded-t-2xl shadow-md border-t border-white cursor-pointer"
                onClick={handleOpen}
              >
                {/* SELLO DE LACRE REALISTA */}
                {!isOpen && (
                  <motion.div
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.95 }}
                    className="absolute top-[40%] left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center cursor-pointer pointer-events-auto"
                  >
                    <div className="relative h-12 w-12 sm:h-14 sm:w-14 rounded-full bg-gradient-to-br from-[#7dd3fc] via-[#38bdf8] to-[#0284c7] p-1 shadow-[0_6px_18px_rgba(2,132,199,0.4)] flex items-center justify-center border-2 border-white/70">
                      <div className="h-full w-full rounded-full bg-gradient-to-br from-[#0284c7] to-[#0369a1] flex items-center justify-center shadow-inner border border-sky-300">
                        <div className="flex flex-col items-center justify-center text-white font-serif">
                          <span className="text-[9px] sm:text-[10px] leading-none text-sky-200">👑</span>
                          <span className="text-lg sm:text-xl font-bold leading-none tracking-tighter drop-shadow-md">
                            P
                          </span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </motion.div>

            </div>

            {/* BOTÓN O TEXTO DEBAJO DEL SOBRE */}
            {!isOpen ? (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="mt-6 sm:mt-8 flex flex-col items-center gap-2 sm:gap-3 cursor-pointer w-full px-2"
                onClick={handleOpen}
              >
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.96 }}
                  className="rounded-full bg-white px-5 sm:px-7 py-2.5 sm:py-3 font-sans text-[11px] sm:text-xs uppercase tracking-[0.2em] sm:tracking-[0.25em] text-[#0f2d48] font-bold shadow-[0_6px_20px_rgba(56,189,248,0.25)] border border-sky-200 flex items-center justify-center gap-2 hover:border-sky-400 transition-colors w-auto"
                >
                  <Sparkles className="h-3.5 w-3.5 text-sky-500" />
                  <span>Toca para abrir la invitación</span>
                </motion.button>
                <p className="font-serif text-[10px] sm:text-[11px] text-[#335672]/70 italic text-center">
                  Haz clic en el sello o el botón para abrir
                </p>
              </motion.div>
            ) : (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.7 }}
                className="mt-4 sm:mt-6 font-serif text-[11px] sm:text-xs text-[#335672] italic text-center"
              >
                Toca &ldquo;Ingresar a la Invitación&rdquo; para ver todos los detalles
              </motion.p>
            )}

          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
