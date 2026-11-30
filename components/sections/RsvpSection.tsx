"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { MessageCircle, Send, User, Sparkles } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { invitationData } from "@/data/invitation";

export function RsvpSection() {
  const { quinceanera } = invitationData;
  const [name, setName] = useState("");
  const [guestCount, setGuestCount] = useState("1");
  const [error, setError] = useState("");
  const [lastSubmitTime, setLastSubmitTime] = useState(0);

  function handleSendWhatsApp(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) {
      setError("Por favor ingresa tu nombre y apellido");
      return;
    }

    // Rate Limiter del lado del cliente: 1 envío cada 10 segundos para evitar spam
    const now = Date.now();
    if (now - lastSubmitTime < 10000) {
      setError("Por favor espera unos segundos antes de enviar otra confirmación");
      return;
    }
    setLastSubmitTime(now);
    setError("");

    const message = 
      `¡Hola ${quinceanera.name}! ✨👑\n` +
      `Mi nombre es: *${name.trim()}*\n` +
      `Confirmo con mucha alegría mi asistencia a tus XV Años este 12 de diciembre de 2026.\n` +
      `Número de personas: ${guestCount}\n` +
      `¡Nos vemos para celebrar juntos este día tan especial! 🎉`;

    const phoneNumber = "50254132528";
    const url = `https://api.whatsapp.com/send?phone=${phoneNumber}&text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
  }

  return (
    <section
      id="rsvp"
      className="relative py-24 section-padding overflow-hidden"
      style={{
        background: "linear-gradient(180deg, #e2effa 0%, #cee4f6 50%, #b8d8f2 100%)",
      }}
      aria-label="Confirmación de asistencia por WhatsApp"
    >
      <div className="relative z-10 mx-auto max-w-xl">
        <Reveal direction="up">
          <div className="mb-12 flex flex-col items-center gap-3 text-center">
            <span className="font-sans text-xs uppercase tracking-[0.4em] text-[#335672] font-semibold">
              Confirmar Asistencia
            </span>
            <h2 className="font-serif text-3xl font-bold text-[#0f2d48] sm:text-4xl">
              ¿Nos acompañas?
            </h2>
            <div className="gold-divider w-24" aria-hidden />
            <p className="font-sans text-sm text-[#1d4e77] max-w-sm text-balance">
              Ingresa tu nombre y confirma tu asistencia directamente a WhatsApp.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1} direction="up">
          <form
            onSubmit={handleSendWhatsApp}
            className="rounded-3xl bg-white p-6 sm:p-10 shadow-[0_15px_45px_rgba(164,198,226,0.35)] border border-[#a8cde8]/70 flex flex-col gap-5 sm:gap-6"
          >
            <div className="flex flex-col gap-2">
              <label htmlFor="guest-name" className="font-sans text-xs font-semibold text-[#0f2d48] uppercase tracking-wider flex items-center gap-1.5">
                <User className="h-3.5 w-3.5 text-sky-500" />
                <span>Nombre Completo *</span>
              </label>
              <input
                id="guest-name"
                type="text"
                placeholder="Ej. Juan Pérez"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (error) setError("");
                }}
                className={`w-full rounded-2xl border bg-[#f8fbfe] px-4 py-3.5 text-sm text-[#0f2d48] placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-400 transition-all ${
                  error ? "border-rose-400 ring-1 ring-rose-300" : "border-[#cfe3f5]"
                }`}
              />
              {error && (
                <p className="text-xs text-rose-500 font-sans mt-0.5">{error}</p>
              )}
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="guest-count" className="font-sans text-xs font-semibold text-[#0f2d48] uppercase tracking-wider">
                Número de Personas que Asisten
              </label>
              <select
                id="guest-count"
                value={guestCount}
                onChange={(e) => setGuestCount(e.target.value)}
                className="w-full rounded-2xl border border-[#cfe3f5] bg-[#f8fbfe] px-4 py-3.5 text-sm text-[#0f2d48] focus:outline-none focus:ring-2 focus:ring-sky-400 transition-all cursor-pointer"
              >
                <option value="1">1 Persona</option>
                <option value="2">2 Personas</option>
                <option value="3">3 Personas</option>
                <option value="4">4 Personas</option>
                <option value="5">5 o más Personas</option>
              </select>
            </div>

            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="mt-2 flex w-full items-center justify-center gap-2 sm:gap-2.5 rounded-2xl bg-[#0f2d48] hover:bg-[#1a4468] px-4 py-3.5 sm:py-4 font-sans text-xs sm:text-sm font-bold text-white shadow-[0_6px_20px_rgba(15,45,72,0.3)] transition-all cursor-pointer text-center leading-snug"
            >
              <MessageCircle className="h-4 w-4 sm:h-5 sm:w-5 shrink-0 fill-current text-sky-400" />
              <span>Confirmar por WhatsApp</span>
              <Send className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0 opacity-90" />
            </motion.button>

            <div className="flex items-center justify-center gap-1.5 pt-1 text-xs text-[#335672]/80 font-sans">
              <Sparkles className="h-3.5 w-3.5 text-sky-400" />
              <span>¡Esperamos contar con tu hermosa compañía!</span>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
