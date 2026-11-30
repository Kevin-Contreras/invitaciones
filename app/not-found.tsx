"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Home, Sparkles } from "lucide-react";
import { FloatingParticles } from "@/components/motion/FloatingParticles";

export default function NotFound() {
  return (
    <div
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-4 text-center select-none"
      style={{
        background: "radial-gradient(ellipse at 50% 40%, #ffffff 0%, #edf5fc 60%, #d8eaf8 100%)",
      }}
    >
      {/* Copos de nieve flotando de fondo */}
      <FloatingParticles count={25} />

      <div className="relative z-10 mx-auto max-w-md flex flex-col items-center gap-6">
        
        {/* Badge superior */}
        <motion.div
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-white/90 px-4 py-1.5 shadow-sm"
        >
          <span className="text-xs text-sky-500">❄</span>
          <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.25em] text-[#335672]">
            Mis Quince Años
          </span>
          <span className="text-xs text-sky-500">❄</span>
        </motion.div>

        {/* 404 Gigante elegante */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.15, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center"
        >
          <h1 className="font-serif text-8xl sm:text-9xl font-bold tracking-tight text-[#0f2d48] drop-shadow-[0_8px_25px_rgba(56,189,248,0.3)]">
            404
          </h1>
          <div className="h-0.5 w-20 bg-sky-300 rounded-full my-2" />
        </motion.div>

        {/* Mensaje descriptivo */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.7 }}
          className="flex flex-col gap-2"
        >
          <h2 className="font-serif text-2xl font-bold text-[#0f2d48]">
            Página No Encontrada
          </h2>
          <p className="font-sans text-xs sm:text-sm text-[#1d4e77] leading-relaxed text-balance">
            La página que buscas no existe o fue movida. Te invitamos a regresar a la celebración principal de los XV años de Perla María.
          </p>
        </motion.div>

        {/* Botón de regreso al inicio */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.7 }}
        >
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-sky-500 to-[#0284c7] px-7 py-3.5 font-sans text-xs font-semibold text-white shadow-[0_6px_25px_rgba(2,132,199,0.35)] hover:from-sky-600 hover:to-[#0369a1] transition-all hover:scale-105 active:scale-95"
          >
            <Home className="h-4 w-4" />
            <span>Volver a la Invitación</span>
            <Sparkles className="h-3.5 w-3.5 opacity-80" />
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
