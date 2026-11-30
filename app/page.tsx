"use client";

import { Suspense } from "react";
import dynamic from "next/dynamic";
import { HeroSection } from "@/components/sections/HeroSection";
import { CountdownSection } from "@/components/sections/CountdownSection";
import { EventDetailsSection } from "@/components/sections/EventDetailsSection";
import { RsvpSection } from "@/components/sections/RsvpSection";
import { FooterSection } from "@/components/sections/FooterSection";
import { FloatingNavigation } from "@/components/FloatingNavigation";
import { MusicPlayer } from "@/components/MusicPlayer";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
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
  return (
    <>
      {/* Copitos de nieve animados flotando constantemente */}
      <FloatingParticles count={30} />

      <div className="fixed top-4 right-4 z-40 flex items-center gap-2">
        <MusicPlayer />
        <ThemeToggle />
      </div>

      <FloatingNavigation />

      <main id="main-content" tabIndex={-1}>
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
  );
}
