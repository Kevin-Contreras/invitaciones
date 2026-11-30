"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Share2, Check, Heart } from "lucide-react";
import { GoldShimmerText } from "@/components/motion/GoldShimmerText";
import { FloatingParticles } from "@/components/motion/FloatingParticles";
import { Button } from "@/components/ui/Button";
import { invitationData } from "@/data/invitation";
import { SITE_URL } from "@/lib/constants";
import { copyToClipboard } from "@/lib/utils";

export function FooterSection() {
  const [shared, setShared] = useState(false);
  const { quinceanera, hashtag } = invitationData;

  async function handleShare() {
    const shareData = {
      title: `Mis XV Años — ${quinceanera.fullName}`,
      text: `¡Estás cordialmente invitado(a) a celebrar mis XV años! Acompáñame este 12 de diciembre de 2026.`,
      url: SITE_URL,
    };

    try {
      if (
        typeof navigator !== "undefined" &&
        navigator.share &&
        navigator.canShare?.(shareData)
      ) {
        await navigator.share(shareData);
      } else {
        await copyToClipboard(SITE_URL);
        setShared(true);
        setTimeout(() => setShared(false), 2500);
      }
    } catch {
      // User membatalkan share atau error
    }
  }

  return (
    <footer
      id="footer"
      className="relative overflow-hidden pt-24 pb-12 section-padding"
      style={{
        background: "linear-gradient(180deg, #b8d8f2 0%, #a2cbf0 100%)",
      }}
      aria-label="Pie de página"
    >
      <FloatingParticles count={14} className="z-0" />

      <div
        className="absolute inset-0 z-0 pointer-events-none"
        aria-hidden
      >
        <div className="h-px w-full bg-gradient-to-r from-transparent via-[#38BDF8]/25 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#38BDF8]/5 to-transparent" />
      </div>

      <div className="relative z-10 mx-auto max-w-2xl flex flex-col items-center gap-10 text-center">
        <div className="flex flex-col items-center gap-2">
          <span className="font-sans text-xs uppercase tracking-[0.4em] text-[#0f2d48] font-bold">
            Con Mucho Cariño
          </span>
          <div className="h-0.5 w-16 bg-[#0f2d48]/30 rounded-full my-2" aria-hidden />
          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[#071927] drop-shadow-sm leading-tight">
            {quinceanera.fullName}
          </h2>
        </div>

        <div className="flex flex-col items-center gap-4">
          <p className="font-sans text-sm sm:text-base font-medium text-[#0f2d48] max-w-sm">
            Comparte esta invitación con tus familiares y seres queridos.
          </p>
          <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}>
            <button
              onClick={handleShare}
              className="inline-flex items-center justify-center gap-2.5 rounded-2xl bg-[#0f2d48] px-7 py-3.5 text-xs font-semibold text-white shadow-lg hover:bg-[#1a4468] transition-all focus:outline-none cursor-pointer"
              aria-label="Compartir esta invitación"
            >
              <AnimatePresence mode="wait" initial={false}>
                {shared ? (
                  <motion.span
                    key="check"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className="flex items-center gap-2"
                  >
                    <Check className="h-4 w-4 text-emerald-400" aria-hidden />
                    <span>¡Enlace Copiado!</span>
                  </motion.span>
                ) : (
                  <motion.span
                    key="share"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className="flex items-center gap-2"
                  >
                    <Share2 className="h-4 w-4" aria-hidden />
                    <span>Compartir Invitación</span>
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </motion.div>
        </div>

        <div className="h-px w-full bg-[#0f2d48]/20" aria-hidden />

        <div className="flex flex-col items-center gap-3">
          <p className="font-sans text-xs font-medium text-[#0f2d48]/90 leading-relaxed max-w-sm">
            Agradezco a Dios por mis 15 años de vida y a ti por formar parte de mi camino. ¡Será un honor festejarlo juntos!
          </p>
          <div className="flex items-center gap-2 text-xs font-semibold text-[#0f2d48]">
            <Heart className="h-3.5 w-3.5 text-rose-500 fill-rose-500" aria-hidden />
            <span>Esperamos contar con tu valiosa presencia</span>
          </div>
          <p className="font-sans text-[11px] font-medium text-[#0f2d48]/70">
            © 2026 {quinceanera.fullName}
          </p>
        </div>
      </div>
    </footer>
  );
}
