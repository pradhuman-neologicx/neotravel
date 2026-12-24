"use client";

import { useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

export function EnjoyYourTravelVideo() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isMuted, setIsMuted] = useState(true);

  const toggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  return (
    <section
      aria-label="Enjoy Your Travel Cinematic Experience"
      className="relative w-full h-[480px] sm:h-[560px] md:h-[640px] lg:h-[700px] overflow-hidden bg-brand-950 select-none border-y border-brand-800/40"
    >
      {/* Auto-playing Background Video */}
      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover pointer-events-none scale-105"
      >
        <source src="/images/214940_small.mp4" type="video/mp4" />
        <source src="/23011-332483109_small.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Cinematic Twilight Navy Overlay matching brand palette */}
      <div className="absolute inset-0 bg-gradient-to-t from-brand-950/90 via-brand-950/48 to-brand-950/80 pointer-events-none" />

      {/* Camera Viewfinder Frame & Corner L-Brackets */}
      <div className="absolute inset-6 sm:inset-10 md:inset-14 lg:inset-16 pointer-events-none flex flex-col justify-between">
        {/* Top Border Row: Left L-bracket | DISCOVER text | Right L-bracket */}
        <div className="flex items-center justify-between w-full">
          <div className="w-16 sm:w-28 md:w-48 h-10 sm:h-12 border-t sm:border-t-2 border-l sm:border-l-2 border-brand-200/70" />
          <span className="text-xs sm:text-sm font-semibold uppercase tracking-[0.35em] text-brand-200 drop-shadow-sm px-4">
            DISCOVER
          </span>
          <div className="w-16 sm:w-28 md:w-48 h-10 sm:h-12 border-t sm:border-t-2 border-r sm:border-r-2 border-brand-200/70" />
        </div>

        {/* Bottom Border Row: REC badge | Left L-bracket | EXPEDITIONS text | Right L-bracket */}
        <div className="flex items-end justify-between w-full">
          <div className="flex items-center gap-2 w-28 sm:w-44 md:w-60 h-10 sm:h-12 border-b sm:border-b-2 border-l sm:border-l-2 border-brand-200/70 pl-3 pb-2">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.85)] animate-pulse inline-block" />
            <span className="text-xs sm:text-sm font-mono font-bold tracking-widest text-white/90">
              REC
            </span>
          </div>

          <span className="text-xs sm:text-sm font-semibold uppercase tracking-[0.35em] text-brand-200/95 drop-shadow-sm px-4 pb-1">
            EXPEDITIONS
          </span>

          <div className="w-16 sm:w-28 md:w-48 h-10 sm:h-12 border-b sm:border-b-2 border-r sm:border-r-2 border-brand-200/70" />
        </div>
      </div>

      {/* Center Content */}
      <div className="relative z-10 w-full h-full flex flex-col items-center justify-center text-center px-4 sm:px-6 lg:px-8">
        <span className="text-[11px] font-semibold uppercase tracking-[0.28em] text-accent drop-shadow-sm block mb-3">
          CINEMATIC EXPERIENCE
        </span>

        <h2 className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-white tracking-tight drop-shadow-[0_4px_24px_rgba(11,42,61,0.55)]">
          Enjoy Your <span className="text-brand-200">Travel</span>
        </h2>

        <p className="text-sm sm:text-base md:text-lg text-white/85 max-w-xl mx-auto mt-3 sm:mt-4 leading-relaxed drop-shadow-md">
          Immerse yourself in breathtaking landscapes, coastal sanctuaries, and
          bespoke world expeditions curated for the modern explorer.
        </p>
      </div>

      {/* Audio Mute/Unmute Control in Bottom Right */}
      <button
        onClick={toggleMute}
        aria-label={isMuted ? "Unmute video" : "Mute video"}
        className="absolute bottom-6 sm:bottom-10 right-6 sm:right-10 z-20 w-10 h-10 rounded-full bg-brand-950/65 hover:bg-brand-950/90 border border-brand-200/35 text-white flex items-center justify-center backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:border-accent"
      >
        {isMuted ? (
          <VolumeX className="h-4 w-4 text-white/90" />
        ) : (
          <Volume2 className="h-4 w-4 text-accent" />
        )}
      </button>
    </section>
  );
}
