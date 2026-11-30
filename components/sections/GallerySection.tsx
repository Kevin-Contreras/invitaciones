"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, X, ZoomIn, Heart, Sparkles } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { invitationData } from "@/data/invitation";
import type { GalleryImage } from "@/types/invitation";

export function GallerySection() {
  const { gallery } = invitationData;
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selected, setSelected] = useState<GalleryImage | null>(null);

  function prevSlide() {
    setCurrentIndex((prev) => (prev === 0 ? gallery.length - 1 : prev - 1));
  }

  function nextSlide() {
    setCurrentIndex((prev) => (prev === gallery.length - 1 ? 0 : prev + 1));
  }

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev === gallery.length - 1 ? 0 : prev + 1));
    }, 5500);
    return () => clearInterval(timer);
  }, [gallery.length]);

  return (
    <section
      id="gallery"
      className="py-24 section-padding overflow-hidden"
      style={{
        background: "linear-gradient(180deg, #b6d5f0 0%, #cce2f4 50%, #e2effa 100%)",
      }}
      aria-label="Galería de fotos de Perla María"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        
        {/* LAYOUT EN 2 COLUMNAS: SLIDER A LA IZQUIERDA Y TEXTO A LA DERECHA */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* COLUMNA IZQUIERDA: EL SLIDER / CARRUSEL */}
          <div className="lg:col-span-7 flex flex-col items-center">
            <div className="relative w-full max-w-md sm:max-w-lg">
              {/* Marco de foto estilo tarjeta blanca de lujo */}
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-3xl bg-white shadow-[0_15px_45px_rgba(164,198,226,0.5)] border border-[#a8cde8]/70 p-2 sm:p-3">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentIndex}
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.45, ease: "easeInOut" }}
                    className="relative h-full w-full overflow-hidden rounded-2xl cursor-pointer"
                    onClick={() => setSelected(gallery[currentIndex])}
                  >
                    <Image
                      src={gallery[currentIndex].src}
                      alt={gallery[currentIndex].alt}
                      fill
                      className="object-cover transition-transform duration-500 hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 550px"
                      priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 hover:opacity-100 transition-opacity flex items-end justify-center pb-4">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3.5 py-1 text-xs font-semibold text-[#0f2d48] backdrop-blur-sm shadow-md">
                        <ZoomIn className="h-3.5 w-3.5 text-sky-600" /> Ampliar foto
                      </span>
                    </div>
                  </motion.div>
                </AnimatePresence>

                {/* Botón Anterior */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    prevSlide();
                  }}
                  className="absolute left-4 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full bg-white/95 text-[#0f2d48] shadow-lg backdrop-blur-md transition-all hover:bg-white hover:scale-110 active:scale-95 border border-sky-100 focus:outline-none"
                  aria-label="Foto anterior"
                >
                  <ChevronLeft className="h-6 w-6" />
                </button>

                {/* Botón Siguiente */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    nextSlide();
                  }}
                  className="absolute right-4 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full bg-white/95 text-[#0f2d48] shadow-lg backdrop-blur-md transition-all hover:bg-white hover:scale-110 active:scale-95 border border-sky-100 focus:outline-none"
                  aria-label="Foto siguiente"
                >
                  <ChevronRight className="h-6 w-6" />
                </button>
              </div>

              {/* Puntos indicadores del carrusel */}
              <div className="mt-5 flex items-center justify-center gap-2.5">
                {gallery.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentIndex(idx)}
                    className={`h-2.5 rounded-full transition-all duration-300 ${
                      idx === currentIndex
                        ? "w-8 bg-[#38bdf8] shadow-[0_0_8px_rgba(56,189,248,0.6)]"
                        : "w-2.5 bg-[#a8cde8] hover:bg-[#7dd3fc]"
                    }`}
                    aria-label={`Ir a foto ${idx + 1}`}
                  />
                ))}
              </div>

              {/* Miniaturas de selección rápida */}
              <div className="mt-4 flex justify-center gap-3 overflow-x-auto py-2">
                {gallery.map((item, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentIndex(idx)}
                    className={`relative h-16 w-14 shrink-0 overflow-hidden rounded-xl border-2 transition-all ${
                      idx === currentIndex
                        ? "border-[#38bdf8] scale-105 shadow-md ring-2 ring-sky-200"
                        : "border-transparent opacity-60 hover:opacity-100"
                    }`}
                  >
                    <Image
                      src={item.src}
                      alt={item.alt}
                      fill
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* COLUMNA DERECHA: TEXTO A LA DERECHA DEL SLIDER */}
          <div className="lg:col-span-5 flex flex-col items-center lg:items-start text-center lg:text-left gap-5">
            <Reveal direction="up">
              <div className="flex flex-col items-center lg:items-start gap-3">
                <span className="font-sans text-xs uppercase tracking-[0.4em] text-[#335672] font-semibold">
                  Recuerdos Especiales
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#0f2d48] leading-tight">
                  Quince años de recuerdos
                </h2>
                <div className="h-0.5 w-20 bg-sky-300 rounded-full my-1" />
                <p className="font-serif italic text-lg sm:text-xl text-[#1d4e77] leading-relaxed">
                  &ldquo;De mis primeros pasos a este nuevo sueño&rdquo;
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.2} direction="up">
              <div className="rounded-2xl bg-white/80 p-5 sm:p-6 border border-[#a8cde8]/60 shadow-[0_8px_25px_rgba(164,198,226,0.3)] flex flex-col gap-3">
                <div className="flex items-center gap-2 text-sky-600 font-serif text-sm font-semibold">
                  <Sparkles className="h-4 w-4" />
                  <span>Un recorrido de amor y alegría</span>
                </div>
                <p className="font-sans text-xs sm:text-sm text-[#0f2d48] leading-relaxed">
                  Cada fotografía representa un instante inolvidable en mi vida: desde mis tiernos primeros pasos hasta este momento tan esperado donde comienzo una nueva y maravillosa etapa.
                </p>
                <div className="flex items-center gap-2 pt-2 border-t border-sky-100 text-[11px] text-[#335672] font-serif italic">
                  <Heart className="h-3.5 w-3.5 text-sky-500 fill-sky-200" />
                  <span>Gracias por ser parte de mi historia</span>
                </div>
              </div>
            </Reveal>
          </div>

        </div>

        {/* MODAL LIGHTBOX PARA VER FOTO COMPLETA */}
        <AnimatePresence>
          {selected && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
              onClick={() => setSelected(null)}
              role="dialog"
              aria-modal="true"
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="relative max-h-[90vh] max-w-2xl w-full overflow-hidden rounded-3xl bg-white p-2"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl">
                  <Image
                    src={selected.src}
                    alt={selected.alt}
                    fill
                    className="object-contain"
                    priority
                  />
                </div>
                <button
                  onClick={() => setSelected(null)}
                  className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-black/70 text-white transition-colors hover:bg-black"
                  aria-label="Cerrar imagen"
                >
                  <X className="h-5 w-5" />
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
