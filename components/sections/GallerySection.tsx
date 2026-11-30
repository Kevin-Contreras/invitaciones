"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";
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

  // Auto-avance suave del carrusel cada 5 segundos
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev === gallery.length - 1 ? 0 : prev + 1));
    }, 5000);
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
      <div className="mx-auto max-w-4xl">
        <Reveal direction="up">
          <div className="mb-12 flex flex-col items-center gap-3 text-center">
            <span className="font-sans text-xs uppercase tracking-[0.4em] text-[#335672] font-semibold">
              Recuerdos Especiales
            </span>
            <h2 className="font-serif text-3xl font-bold text-[#0f2d48] sm:text-4xl">
              Quince años de recuerdos
            </h2>
            <div className="gold-divider w-24" aria-hidden />
            <p className="font-serif italic text-sm text-[#1d4e77]">
              De mis primeros pasos a este nuevo sueño
            </p>
          </div>
        </Reveal>

        {/* CONTENEDOR DEL CARRUSEL INTERACTIVO */}
        <Reveal delay={0.1} direction="up">
          <div className="relative mx-auto max-w-lg sm:max-w-xl">
            {/* Marco de foto estilo tarjeta blanca limpia */}
            <div className="relative aspect-[3/4] sm:aspect-[4/5] w-full overflow-hidden rounded-3xl bg-white shadow-[0_15px_45px_rgba(164,198,226,0.45)] border border-[#a8cde8]/60 p-2 sm:p-3">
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
                    sizes="(max-width: 768px) 100vw, 600px"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 hover:opacity-100 transition-opacity flex items-end justify-center pb-4">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-[#0f2d48] backdrop-blur-sm">
                      <ZoomIn className="h-3.5 w-3.5" /> Ampliar foto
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
                className="absolute left-4 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-[#0f2d48] shadow-lg backdrop-blur-md transition-all hover:bg-white hover:scale-110 active:scale-95 border border-sky-100 focus:outline-none"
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
                className="absolute right-4 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-[#0f2d48] shadow-lg backdrop-blur-md transition-all hover:bg-white hover:scale-110 active:scale-95 border border-sky-100 focus:outline-none"
                aria-label="Foto siguiente"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </div>

            {/* Puntos indicadores del carrusel */}
            <div className="mt-6 flex items-center justify-center gap-2.5">
              {gallery.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    idx === currentIndex
                      ? "w-8 bg-[#38bdf8] shadow-[0_0_8px_rgba(56,189,248,0.5)]"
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
                      ? "border-[#38bdf8] scale-105 shadow-md"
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
        </Reveal>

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
