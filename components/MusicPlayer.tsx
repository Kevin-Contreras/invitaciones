"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, Pause, Music2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface MusicPlayerProps {
  src?: string;
  autoPlay?: boolean;
  className?: string;
}

export function MusicPlayer({
  src = "/audio/vals-quinceanera.mp3",
  autoPlay = true,
  className,
}: MusicPlayerProps) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = 0.55;
    audio.loop = true;

    if (autoPlay) {
      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => setPlaying(true))
          .catch(() => {
            setPlaying(false);
          });
      }
    }

    const onEnded = () => setPlaying(false);
    audio.addEventListener("ended", onEnded);
    return () => {
      audio.removeEventListener("ended", onEnded);
    };
  }, [autoPlay]);

  async function togglePlay() {
    const audio = audioRef.current;
    if (!audio) return;

    if (playing) {
      audio.pause();
      setPlaying(false);
    } else {
      try {
        audio.volume = 0.55;
        audio.loop = true;
        await audio.play();
        setPlaying(true);
      } catch {
        setPlaying(false);
      }
    }
  }

  return (
    <>
      <audio ref={audioRef} src={src} preload="auto" aria-hidden />
      <motion.button
        onClick={togglePlay}
        className={cn(
          "group relative flex h-11 w-11 items-center justify-center rounded-full",
          "border border-sky-200 bg-white/90 text-[#0f2d48] shadow-[0_4px_16px_rgba(15,45,72,0.15)] backdrop-blur-md",
          "transition-all duration-300 hover:bg-white hover:border-sky-300 hover:scale-105 active:scale-95",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 cursor-pointer",
          className
        )}
        aria-label={playing ? "Pausar vals" : "Reproducir vals de quinceañera"}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.94 }}
        transition={{ duration: 0.15 }}
      >
        <AnimatePresence mode="wait" initial={false}>
          {playing ? (
            <motion.div
              key="pause"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="flex items-center justify-center"
            >
              <Pause className="h-4 w-4 text-[#0f2d48]" />
            </motion.div>
          ) : (
            <motion.div
              key="play"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="flex items-center justify-center"
            >
              <Music2 className="h-4 w-4 text-sky-600" />
            </motion.div>
          )}
        </AnimatePresence>

        {playing && (
          <span
            className="absolute inset-0 rounded-full animate-ping border border-sky-400/30 pointer-events-none"
            aria-hidden
          />
        )}
      </motion.button>
    </>
  );
}
