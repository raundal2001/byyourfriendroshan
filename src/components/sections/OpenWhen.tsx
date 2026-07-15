import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Mail } from "lucide-react";
import { Section } from "@/components/shared/Section";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Reveal } from "@/components/shared/Reveal";
import letters from "@/data/openWhen.json";

export function OpenWhen() {
  const [openId, setOpenId] = useState<string | null>(null);
  const active = letters.find((l) => l.id === openId);

  useEffect(() => {
    if (!openId) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpenId(null);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [openId]);

  return (
    <Section id="open-when">
      <SectionHeading
        eyebrow="Chapter Four"
        title="Open When…"
        subtitle="Seven letters. One for each kind of day. Only open the one you need."
      />

      <div className="mt-20 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {letters.map((letter, i) => (
          <Reveal key={letter.id} delay={(i % 3) * 0.08}>
            <motion.button
              onClick={() => setOpenId(letter.id)}
              whileHover={{ y: -6, rotate: -1 }}
              transition={{ type: "spring", stiffness: 240, damping: 20 }}
              className="group relative block w-full text-left focus:outline-none"
              aria-label={`Open letter: ${letter.title}`}
            >
              <div
                className="relative overflow-hidden rounded-lg p-7"
                style={{
                  background: "linear-gradient(160deg, #f5efe0 0%, #ebe1c8 100%)",
                  boxShadow: "0 25px 60px -20px rgba(0,0,0,0.7), inset 0 1px 0 rgba(255,255,255,0.5)",
                  minHeight: 200,
                }}
              >
                {/* Envelope flap */}
                <div
                  className="pointer-events-none absolute inset-x-0 top-0 h-16 origin-top transition-transform duration-500 group-hover:-translate-y-2"
                  style={{
                    background: "linear-gradient(180deg, #e8ddc0, #d6c9a4)",
                    clipPath: "polygon(0 0, 100% 0, 50% 90%)",
                  }}
                  aria-hidden="true"
                />
                {/* Wax seal */}
                <span
                  className="absolute right-5 top-14 grid h-9 w-9 place-items-center rounded-full text-[10px] font-bold text-white/90"
                  style={{
                    background: "radial-gradient(circle at 30% 30%, #9b2f2f, #5c1414)",
                    boxShadow: "0 4px 12px rgba(0,0,0,0.4), inset -2px -2px 4px rgba(0,0,0,0.4)",
                  }}
                  aria-hidden="true"
                >
                  <Mail className="h-4 w-4" />
                </span>

                <div className="relative mt-10">
                  <p className="text-[10px] uppercase tracking-[0.3em]" style={{ color: "#9b7a3a" }}>
                    A letter
                  </p>
                  <h3 className="mt-2 font-display text-xl leading-snug" style={{ color: "#3a2a1f" }}>
                    {letter.title}
                  </h3>
                  <p className="mt-3 text-sm italic" style={{ color: "#6b5a44" }}>
                    {letter.prompt}
                  </p>
                </div>
              </div>
            </motion.button>
          </Reveal>
        ))}
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            className="fixed inset-0 z-[90] flex items-center justify-center overflow-y-auto bg-black/85 p-4 backdrop-blur-md sm:p-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpenId(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="letter-title"
          >
            <motion.article
              onClick={(e) => e.stopPropagation()}
              initial={{ scale: 0.85, opacity: 0, rotateX: -15 }}
              animate={{ scale: 1, opacity: 1, rotateX: 0 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="relative my-8 w-full max-w-2xl rounded-lg p-8 sm:p-14"
              style={{
                background: "linear-gradient(160deg, #faf5e6 0%, #f2ead0 100%)",
                boxShadow: "0 40px 100px -20px rgba(0,0,0,0.7)",
                color: "#3a2a1f",
                fontFamily: "var(--font-sans)",
              }}
            >
              <button
                onClick={() => setOpenId(null)}
                className="absolute right-4 top-4 rounded-full p-2 transition hover:bg-black/10"
                aria-label="Close letter"
              >
                <X className="h-5 w-5" />
              </button>

              <p className="text-[10px] uppercase tracking-[0.35em]" style={{ color: "#9b7a3a" }}>
                A letter for you
              </p>
              <h3 id="letter-title" className="mt-3 font-display text-3xl sm:text-4xl">
                {active.title}
              </h3>
              <div
                className="my-6 h-px w-16"
                style={{ background: "#9b7a3a" }}
              />
              <p className="whitespace-pre-line text-base leading-[1.9] sm:text-lg" style={{ fontFamily: "var(--font-display)" }}>
                {active.body}
              </p>
              <p className="mt-10 text-right font-display text-lg italic">
                — with love, always.
              </p>
            </motion.article>
          </motion.div>
        )}
      </AnimatePresence>
    </Section>
  );
}
