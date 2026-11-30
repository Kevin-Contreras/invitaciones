"use client";

import { useState, Suspense } from "react";
import dynamic from "next/dynamic";
import { OpeningScreen } from "@/components/sections/OpeningScreen";
import { HeroSection } from "@/components/sections/HeroSection";
import { CountdownSection } from "@/components/sections/CountdownSection";
import { EventDetailsSection } from "@/components/sections/EventDetailsSection";
import { RsvpSection } from "@/components/sections/RsvpSection";
import { FooterSection } from "@/components/sections/FooterSection";
import { FloatingNavigation } from "@/components/FloatingNavigation";
import { MusicPlayer } from "@/components/MusicPlayer";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { LoadingState } from "@/components/ui/LoadingState";

const GallerySection = dynamic(
  () =>
    import("@/components/sections/GallerySection").then(
      (m) => m.GallerySection
    ),
  { loading: () => <LoadingState message="Cargando fotos..." className="py-24" /> }
);

function useGuestNameFromUrl(): string {
  if (typeof window === "undefined") return "Invitado Especial";
  const params = new URLSearchParams(window.location.search);
  const raw = params.get("to") ?? params.get("name") ?? "";
  if (!raw) return "Invitado Especial";
  const decoded = decodeURIComponent(raw).trim().slice(0, 80);
  return decoded || "Invitado Especial";
}

export default function WeddingPage() {
  const [opened, setOpened] = useState(false);
  const guestName = useGuestNameFromUrl();

  return (
    <>
      {!opened && (
        <OpeningScreen guestName={guestName} onOpen={() => setOpened(true)} />
      )}

      {opened && (
        <>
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
      )}
    </>
  );
}
