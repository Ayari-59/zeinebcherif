"use client";

import { useEffect, useState } from "react";

type Props = {
  labelAr: string;
  hintAr: string;
  video: string;
  poster: string;
};

// Encadré « قريبا » annonçant le nouvel album : un clic ouvre la vidéo
// d'annonce dans une fenêtre plein écran (son activé, fermeture par ✕,
// clic sur le fond ou touche Échap).
export default function AlbumTeaser({ labelAr, hintAr, video, poster }: Props) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        dir="rtl"
        className="glow-pulse font-ar mt-6 rounded-2xl border border-rose/60 bg-rose/10 px-8 py-4 text-2xl text-rose-light transition hover:scale-[1.03] hover:bg-rose/20 sm:text-3xl"
      >
        {labelAr}
        <span className="mt-1 block text-base text-white/60">{hintAr}</span>
      </button>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={labelAr}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-night/90 p-4 backdrop-blur-sm"
          onClick={() => setOpen(false)}
        >
          <div
            className="relative w-full max-w-3xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Fermer"
              className="absolute -top-12 left-0 rounded-full border border-rose/40 px-3 py-1 text-xl text-white/80 transition hover:border-rose hover:text-rose"
            >
              ✕
            </button>
            <video
              src={video}
              poster={poster}
              autoPlay
              loop
              controls
              playsInline
              className="aspect-video w-full rounded-2xl border border-rose/40 bg-black shadow-[0_0_60px_rgba(214,138,158,0.35)]"
            />
            <p dir="rtl" className="font-ar mt-4 text-center text-2xl text-rose-light">
              {labelAr}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
