"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles } from "lucide-react";

interface OpeningEnvelopeProps {
  onOpen: () => void;
}

export function OpeningEnvelope({ onOpen }: OpeningEnvelopeProps) {
  const [opening, setOpening] = useState(false);

  function handleOpen() {
    if (opening) return;
    setOpening(true);
    // Abre la solapa y de una vez transiciona fluidamente a la invitación completa
    setTimeout(() => {
      onOpen();
    }, 600);
  }

  return (
    <motion.div
      key="envelope-intro"
      initial={{ opacity: 1 }}
      exit={{
        opacity: 0,
        scale: 1.05,
        filter: "blur(8px)",
        transition: { duration: 0.6, ease: "easeInOut" },
      }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden p-4 select-none"
      style={{
        background: "radial-gradient(ellipse at 50% 40%, #ffffff 0%, #edf5fc 60%, #d8eaf8 100%)",
      }}
      role="dialog"
      aria-modal="true"
    >
      {/* Destello suave y copos estéticos */}
      <div className="absolute inset-0 pointer-events-none select-none overflow-hidden" aria-hidden>
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] sm:w-[550px] h-[350px] sm:h-[550px] bg-sky-200/35 rounded-full blur-3xl pointer-events-none" />
        <span className="absolute top-8 left-6 text-3xl sm:text-4xl text-sky-300/40 font-serif">❄</span>
        <span className="absolute bottom-16 left-8 text-2xl sm:text-3xl text-sky-300/35 font-serif">❆</span>
        <span className="absolute top-10 right-6 text-3xl sm:text-4xl text-sky-300/40 font-serif">❄</span>
        <span className="absolute bottom-20 right-8 text-2xl sm:text-3xl text-sky-300/35 font-serif">❆</span>
      </div>

      {/* CONTENEDOR CENTRAL DEL SOBRE */}
      <div className="relative z-20 flex flex-col items-center w-full max-w-[420px] my-auto">
        
        {/* EL SOBRE ELEGANTE */}
        <div 
          onClick={handleOpen}
          className="relative w-full max-w-[320px] xs:max-w-[350px] sm:max-w-[400px] h-[210px] xs:h-[230px] sm:h-[260px] flex items-center justify-center cursor-pointer group"
        >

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

          {/* SOLAPA SUPERIOR QUE SE ABRE AL DAR CLICK */}
          <motion.div
            initial={false}
            animate={
              opening
                ? {
                    rotateX: 180,
                    zIndex: 5,
                    transition: { duration: 0.55, ease: [0.4, 0, 0.2, 1] },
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
            className="absolute inset-0 bg-gradient-to-b from-[#f2f8fd] via-[#dcedfa] to-[#c7e0f4] rounded-t-2xl shadow-md border-t border-white"
          >
            {/* LETRAS 'XV' Y CORONITA ESTÁTICAS */}
            {!opening && (
              <div className="absolute top-[40%] left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center pointer-events-none">
                <div className="flex flex-col items-center justify-center text-[#0f2d48] font-serif select-none drop-shadow-[0_2px_4px_rgba(56,189,248,0.3)]">
                  <span className="text-xs sm:text-sm leading-none mb-0.5">👑</span>
                  <span className="text-xl sm:text-2xl font-bold leading-none tracking-wider text-[#0f2d48]">
                    XV
                  </span>
                </div>
              </div>
            )}
          </motion.div>

        </div>

        {/* BOTÓN O TEXTO DEBAJO DEL SOBRE */}
        <div
          onClick={handleOpen}
          className="mt-6 sm:mt-8 flex flex-col items-center gap-2 sm:gap-3 cursor-pointer w-full px-2"
        >
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            className="rounded-full bg-white px-6 sm:px-8 py-3 font-sans text-[11px] sm:text-xs uppercase tracking-[0.2em] sm:tracking-[0.25em] text-[#0f2d48] font-bold shadow-[0_6px_20px_rgba(56,189,248,0.25)] border border-sky-200 flex items-center justify-center gap-2 hover:border-sky-400 transition-colors"
          >
            <Sparkles className="h-3.5 w-3.5 text-sky-500" />
            <span>Toca para abrir la invitación</span>
          </motion.button>
          <p className="font-serif text-[10px] sm:text-[11px] text-[#335672]/70 italic text-center">
            Haz clic en el sobre o el botón para ingresar
          </p>
        </div>

      </div>
    </motion.div>
  );
}
