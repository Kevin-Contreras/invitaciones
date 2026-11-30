"use client";

import { motion } from "framer-motion";
import { MessageCircle, Heart, Sparkles, Send } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { AnimatedGradient } from "@/components/motion/AnimatedGradient";
import { invitationData } from "@/data/invitation";

export function RsvpSection() {
  const { quinceanera } = invitationData;

  const defaultWhatsappMessage = encodeURIComponent(
    `¡Hola ${quinceanera.name}! ❄️✨\n` +
    `Confirmo con mucha alegría mi asistencia a tus XV Años este 12 de diciembre de 2026.\n` +
    `¡Nos vemos para celebrar este momento tan mágico juntos! 🎉👑`
  );

  const whatsappUrl = `https://api.whatsapp.com/send?text=${defaultWhatsappMessage}`;

  return (
    <section
      id="rsvp"
      className="relative py-24 section-padding overflow-hidden"
      aria-label="Confirmación de asistencia por WhatsApp"
    >
      <AnimatedGradient className="z-0 opacity-50" />

      <div className="relative z-10 mx-auto max-w-2xl">
        <Reveal direction="up">
          <div className="mb-12 flex flex-col items-center gap-3 text-center">
            <span className="font-sans text-xs uppercase tracking-[0.4em] text-[color:var(--text-muted)] flex items-center gap-1.5">
              ❄ ¿Nos acompañas? ❄
            </span>
            <h2 className="font-serif text-3xl font-bold gold-text sm:text-4xl">
              Confirmar Asistencia
            </h2>
            <div className="gold-divider w-24" aria-hidden />
            <p className="font-sans text-sm text-[color:var(--text-secondary)] max-w-sm text-balance">
              Tu presencia es muy importante para nosotros. Por favor confirma tu asistencia con anticipación.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1} direction="up">
          <div className="card-glass rounded-3xl p-8 sm:p-12 border border-[#38BDF8]/20 shadow-[0_8px_32px_rgba(56,189,248,0.15)] flex flex-col items-center text-center gap-8">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="flex h-20 w-20 items-center justify-center rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 shadow-[0_0_24px_rgba(16,185,129,0.25)]"
            >
              <MessageCircle className="h-10 w-10" />
            </motion.div>

            <div className="flex flex-col gap-3 max-w-md">
              <h3 className="font-serif text-2xl font-bold text-[color:var(--text-primary)]">
                Confirmación por WhatsApp
              </h3>
              <p className="font-sans text-sm text-[color:var(--text-secondary)] leading-relaxed">
                Haz clic en el botón de abajo para enviar un mensaje directo y confirmar que nos acompañarás a vivir esta noche mágica de Frozen.
              </p>
            </div>

            <motion.a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05, boxShadow: "0 10px 30px rgba(16, 185, 129, 0.4)" }}
              whileTap={{ scale: 0.96 }}
              className="group relative inline-flex items-center justify-center gap-3 rounded-full bg-[#25D366] px-8 py-4 font-sans text-base font-semibold text-white shadow-[0_6px_24px_rgba(37,211,102,0.35)] transition-all duration-300"
            >
              <MessageCircle className="h-5 w-5 fill-current" />
              <span>Confirmar por WhatsApp</span>
              <Send className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </motion.a>

            <div className="flex items-center gap-2 pt-2 text-xs text-[color:var(--text-muted)]">
              <Sparkles className="h-3.5 w-3.5 text-[#38BDF8]" />
              <span>¡Esperamos contar con tu hermosa compañía!</span>
              <Sparkles className="h-3.5 w-3.5 text-[#38BDF8]" />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
