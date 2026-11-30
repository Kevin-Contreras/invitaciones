"use client";

import { useState, Suspense } from "react";
import dynamic from "next/dynamic";
import { OpeningEnvelope } from "@/components/sections/OpeningEnvelope";
import { HeroSection } from "@/components/sections/HeroSection";
import { CountdownSection } from "@/components/sections/CountdownSection";
import { EventDetailsSection } from "@/components/sections/EventDetailsSection";
import { RsvpSection } from "@/components/sections/RsvpSection";
import { FooterSection } from "@/components/sections/FooterSection";
import { FloatingNavigation } from "@/components/FloatingNavigation";
import { MusicPlayer } from "@/components/MusicPlayer";
import { LoadingState } from "@/components/ui/LoadingState";
import { FloatingParticles } from "@/components/motion/FloatingParticles";

const GallerySection = dynamic(
  () =>
    import("@/components/sections/GallerySection").then(
      (m) => m.GallerySection
    ),
  { loading: () => <LoadingState message="Cargando fotos..." className="py-24" /> }
);

export default function WeddingPage() {
  const [opened, setOpened] = useState(false);

  return (
    <>
      {/* Portada elegante con el sobre sellado. Al tocarlo, se abre la solapa y entra directo */}
      {!opened && (
        <OpeningEnvelope onOpen={() => setOpened(true)} />
      )}

      {opened && (
        <>
          {/* Copitos de nieve animados cayendo constantemente */}
          <FloatingParticles count={30} />

          {/* Botón flotante para pausar o reproducir el vals */}
          <div className="fixed top-4 right-4 z-40">
            <MusicPlayer autoPlay={true} />
          </div>

          <FloatingNavigation />

          <main id="main-content" tabIndex={-1} className="relative z-10">
            <HeroSection />
            <CountdownSection />
            <EventDetailsSection />
            <Suspense
              fallback={
                <LoadingState message="Cargando fotos..." className="py-24" />
              }
            >
              <GallerySection />
            </Suspense>
            <RsvpSection />
            <FooterSection />
          </main>
        </>
      )}
    </>
  );
}
