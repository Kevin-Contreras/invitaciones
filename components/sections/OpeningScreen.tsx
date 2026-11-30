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
  const [opened, setOpened] = useState(false);
  const [reading, setReading] = useState(false);
  const [closing, setClosing] = useState(false);
  const { quinceanera } = invitationData;

  function handleOpenEnvelope() {
    if (opened) return;
    setOpened(true);
    // Transición suave: se abre la solapa, sale la carta limpia
    setTimeout(() => {
      setReading(true);
    }, 600);
  }

  function handleEnter() {
    setClosing(true);
    setTimeout(onOpen, 650);
  }

  return (
    <AnimatePresence>
      {!closing ? (
        <motion.div
          key="clean-envelope-screen"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: 1.03,
            transition: { duration: 0.65, ease: "easeInOut" },
          }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden px-4 select-none"
          style={{
            background: "linear-gradient(135deg, #f0f7fd 0%, #e1eef9 40%, #cfe3f5 100%)",
          }}
          role="dialog"
          aria-modal="true"
        >
          {/* Copos decorativos laterales idénticos a la imagen de referencia */}
          <div className="absolute inset-0 pointer-events-none select-none overflow-hidden" aria-hidden>
            <span className="absolute top-8 left-8 text-6xl text-sky-200/50 font-serif">❄</span>
            <span className="absolute top-28 left-4 text-4xl text-sky-200/40 font-serif">❅</span>
            <span className="absolute top-48 left-10 text-5xl text-sky-200/40 font-serif">❆</span>

            <span className="absolute top-12 right-10 text-6xl text-sky-200/50 font-serif">❄</span>
            <span className="absolute top-36 right-4 text-4xl text-sky-200/40 font-serif">❅</span>
            <span className="absolute top-64 right-8 text-5xl text-sky-200/40 font-serif">❆</span>

            {/* Gotitas de cristal de la referencia */}
            <div className="absolute top-28 left-16 w-3 h-3 rounded-full bg-gradient-to-br from-white/90 to-sky-300/60 shadow-sm border border-sky-100" />
            <div className="absolute top-44 right-16 w-3 h-3 rounded-full bg-gradient-to-br from-white/90 to-sky-300/60 shadow-sm border border-sky-100" />
          </div>

          {/* CONTENEDOR DEL SOBRE Y CARTA (Diseño 2D vectorial ultra limpio igual a la foto) */}
          <div className="relative z-20 w-[300px] sm:w-[360px] h-[210px] sm:h-[250px] flex items-center justify-center">

            {/* LA CARTA / TARJETA INTERIOR */}
            <motion.div
              initial={{ y: 0, opacity: 0 }}
              animate={
                reading
                  ? {
                      y: -50,
                      opacity: 1,
                      scale: 1.05,
                      zIndex: 40,
                    }
                  : opened
                  ? {
                      y: -110,
                      opacity: 1,
                      scale: 0.98,
                      zIndex: 25,
                    }
                  : {
                      y: 0,
                      opacity: 0,
                      scale: 0.9,
                      zIndex: 5,
                    }
              }
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="absolute w-[94%] min-h-[290px] rounded-2xl bg-white p-6 shadow-[0_15px_40px_rgba(164,198,226,0.6)] border border-[#a8cde8] flex flex-col justify-between text-center"
            >
              <div className="flex flex-col items-center">
                <span className="font-sans text-[10px] uppercase tracking-[0.3em] text-[#335672] font-semibold">
                  Mis Quince Años
                </span>
                <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#0f2d48] mt-1">
                  {quinceanera.fullName}
                </h1>
                <div className="h-0.5 w-14 bg-sky-200 rounded-full my-2" />
              </div>

              <div className="flex flex-col gap-2 my-1">
                <p className="font-serif italic text-xs text-[#1d4e77] leading-relaxed">
                  &ldquo;Acompáñame a celebrar una fecha muy especial para mí y mi familia.&rdquo;
                </p>

                <div className="bg-[#f0f7fd] rounded-xl p-3 border border-[#cfe3f5] flex flex-col gap-1 text-[11px] text-[#0f2d48] font-sans">
                  <div className="flex items-center justify-center gap-1.5 font-semibold">
                    <Calendar className="h-3.5 w-3.5 text-sky-500" />
                    <span>Sábado, 12 de Diciembre 2026</span>
                  </div>
                  <div className="flex items-center justify-center gap-1.5 text-sky-800/80 text-[10px]">
                    <Clock className="h-3 w-3 text-sky-500" />
                    <span>Misa: 12:00 PM • Recepción: 13:00 a 18:00 hrs</span>
                  </div>
                </div>

                {guestName && (
                  <p className="font-sans text-[11px] text-[#335672]">
                    Invitación para: <strong className="font-semibold text-[#0f2d48]">{guestName}</strong>
                  </p>
                )}
              </div>

              {reading && (
                <motion.button
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  onClick={handleEnter}
                  className="w-full mt-2 py-3 rounded-xl bg-gradient-to-r from-sky-400 to-sky-500 text-white font-sans text-xs font-semibold shadow-md hover:from-sky-500 hover:to-sky-600 transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Sparkles className="h-4 w-4" />
                  <span>Ver Toda la Invitación</span>
                </motion.button>
              )}
            </motion.div>

            {/* CUERPO DEL SOBRE - VECTOR EXACTO DE LA FOTO */}
            <div className="absolute inset-0 bg-[#e7f1fb] border border-[#9fc4e2] shadow-[0_12px_30px_rgba(164,198,226,0.35)] z-0 rounded-sm">
              {/* Líneas internas laterales */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none" preserveAspectRatio="none" viewBox="0 0 100 100">
                <line x1="0" y1="100" x2="50" y2="50" stroke="#9fc4e2" strokeWidth="0.8" />
                <line x1="100" y1="100" x2="50" y2="50" stroke="#9fc4e2" strokeWidth="0.8" />
                <line x1="0" y1="0" x2="50" y2="50" stroke="#9fc4e2" strokeWidth="0.8" />
                <line x1="100" y1="0" x2="50" y2="50" stroke="#9fc4e2" strokeWidth="0.8" />
              </svg>
            </div>

            {/* SOLAPA SUPERIOR QUE SE ABRE SUAVEMENTE */}
            <motion.div
              initial={false}
              animate={
                opened
                  ? { y: -50, opacity: 0, pointerEvents: "none" }
                  : { y: 0, opacity: 1 }
              }
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="absolute -top-[35%] left-0 right-0 h-[70%] z-20 flex items-center justify-center cursor-pointer"
              onClick={handleOpenEnvelope}
            >
              {/* Triángulo superior del sobre idéntico a la imagen */}
              <svg className="w-full h-full drop-shadow-sm" viewBox="0 0 100 60" preserveAspectRatio="none">
                <polygon points="0,60 50,0 100,60" fill="#f0f7fc" stroke="#9fc4e2" strokeWidth="0.8" />
              </svg>

              {/* Sello de hielo / copo en el centro del triángulo */}
              {!opened && (
                <div className="absolute top-[48%] flex items-center justify-center pointer-events-none">
                  <div className="h-10 w-10 rounded-full bg-white shadow-[0_2px_10px_rgba(164,198,226,0.6)] flex items-center justify-center border border-sky-200">
                    <span className="text-xl text-sky-500 font-serif">❄</span>
                  </div>
                </div>
              )}
            </motion.div>

          </div>

          {/* TEXTO DEBAJO DEL SOBRE TAL CUAL LA IMAGEN */}
          {!opened && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative z-30 mt-8 cursor-pointer flex flex-col items-center"
              onClick={handleOpenEnvelope}
            >
              <p className="font-serif text-[11px] sm:text-xs tracking-[0.25em] text-[#335672] uppercase font-medium">
                TOCA EL SELLO PARA ABRIR TU INVITACIÓN
              </p>
            </motion.div>
          )}

          {reading && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="relative z-30 mt-6 font-serif text-xs text-[#335672] italic"
            >
              Toca &ldquo;Ver Toda la Invitación&rdquo; para entrar
            </motion.p>
          )}
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
