import { ImagePlaceholder } from "@/components/shared/ImagePlaceholder";
import { Reveal } from "@/components/shared/Reveal";
import { Section } from "@/components/shared/Section";
import { SectionHeading } from "@/components/shared/SectionHeading";
import gallery from "@/data/gallery.json";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useEffect, useState } from "react";

export function Gallery() {
  const [open, setOpen] = useState<number | null>(null);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setOpen((i) => (i === null ? 0 : (i + 1) % gallery.length));
      if (e.key === "ArrowLeft") setOpen((i) => (i === null ? 0 : (i - 1 + gallery.length) % gallery.length));
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <Section id="gallery">
      <SectionHeading
        eyebrow="Chapter One"
        title="A Wall of Polaroids"
        subtitle="Thirty little windows, waiting to be filled with your favorite moments."
      />

      <div className="mt-20 grid grid-cols-2 gap-5 sm:grid-cols-3 md:gap-8 lg:grid-cols-5">
        {gallery.map((p, i) => (
          <Reveal key={p.id} delay={(i % 5) * 0.06}>
            <motion.button
              onClick={() => setOpen(i)}
              className="group block w-full text-left focus:outline-none"
              whileHover={{ y: -8, rotate: p.rotate / 2, scale: 1.03 }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
              style={{ rotate: `${p.rotate}deg` }}
              aria-label={`Open photo ${p.id}`}
            >
              <div
                className="rounded-sm bg-white p-3 pb-8 shadow-lift transition-shadow group-hover:shadow-glow"
                style={{ boxShadow: "0 20px 40px -10px rgba(0,0,0,0.6)" }}
              >
                {p.image ? (
                  <img
                    src={p.image}
                    alt={`Photo ${p.id}`}
                    className="aspect-square w-full rounded-xl object-cover"
                    loading="lazy"
                  />
                ) : (
                  <ImagePlaceholder label="" aspect="1/1" index={i} />
                )}
                <p className="mt-2 text-center font-display text-xs tracking-[0.2em] text-neutral-400">
                  {p.id}
                </p>
              </div>
            </motion.button>
          </Reveal>
        ))}
      </div>

      <AnimatePresence>
        {open !== null && (
          <motion.div
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/90 p-6 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
            role="dialog"
            aria-modal="true"
            aria-label="Photo viewer"
          >
            <button
              onClick={(e) => { e.stopPropagation(); setOpen(null); }}
              className="absolute right-6 top-6 rounded-full bg-white/10 p-2 text-white transition hover:bg-white/20"
              aria-label="Close"
            >
              <X className="h-5 w-5" />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); setOpen((i) => (i! - 1 + gallery.length) % gallery.length); }}
              className="absolute left-6 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-3 text-white transition hover:bg-white/20"
              aria-label="Previous"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); setOpen((i) => (i! + 1) % gallery.length); }}
              className="absolute right-6 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-3 text-white transition hover:bg-white/20"
              aria-label="Next"
            >
              <ChevronRight className="h-6 w-6" />
            </button>

            <motion.div
              key={open}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl"
            >
              <div className="rounded-lg bg-white p-6 pb-10 shadow-lift">
                {gallery[open].image ? (
                  <img
                    src={gallery[open].image}
                    alt={`Photo ${gallery[open].id}`}
                    className="w-full rounded-lg object-cover"
                  />
                ) : (
                  <ImagePlaceholder label="" aspect="4/3" index={open} />
                )}
                <p className="mt-4 text-center font-display text-sm tracking-[0.3em] text-neutral-400">
                  {gallery[open].id}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Section>
  );
}
