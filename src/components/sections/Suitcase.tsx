import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Section } from "@/components/shared/Section";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Reveal } from "@/components/shared/Reveal";
import suitcase from "@/data/suitcase.json";
import { Heart, Mail, Music, Quote, Smile, ListChecks, X } from "lucide-react";

const iconMap: Record<string, typeof Heart> = {
  memories: Heart,
  letters: Mail,
  songs: Music,
  quotes: Quote,
  jokes: Smile,
  bucket: ListChecks,
};

export function Suitcase() {
  const [opened, setOpened] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const activeCat = suitcase.categories.find((c) => c.id === active);

  return (
    <Section id="suitcase">
      <SectionHeading
        eyebrow="Chapter Eight"
        title="Carry these with you"
        subtitle="A little suitcase for the invisible things. Click to open."
      />

      <div className="mt-20 flex flex-col items-center">
        <Reveal>
          <motion.button
            onClick={() => setOpened((v) => !v)}
            whileHover={{ scale: 1.02 }}
            className="relative focus:outline-none"
            aria-label={opened ? "Close suitcase" : "Open suitcase"}
          >
            <div
              className="relative"
              style={{ width: "min(90vw, 520px)", perspective: 1200 }}
            >
              {/* Lid */}
              <motion.div
                className="relative z-10 origin-bottom rounded-t-2xl border-b-0"
                animate={{ rotateX: opened ? -110 : 0 }}
                transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  height: 180,
                  background: "linear-gradient(180deg, #6b4a2f 0%, #4a3220 100%)",
                  border: "1px solid rgba(0,0,0,0.4)",
                  boxShadow: "inset 0 -6px 20px rgba(0,0,0,0.5), 0 10px 30px rgba(0,0,0,0.6)",
                  transformStyle: "preserve-3d",
                }}
              >
                <div className="absolute inset-4 rounded-xl border-2 border-dashed border-white/10" />
                {/* Handle */}
                <div
                  className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-3 rounded-full"
                  style={{
                    width: 90,
                    height: 22,
                    background: "linear-gradient(180deg, #8a6a48, #5a4028)",
                    boxShadow: "0 4px 10px rgba(0,0,0,0.5)",
                  }}
                />
                {/* Latches */}
                <div className="absolute inset-x-0 bottom-2 flex justify-around px-10">
                  {[0, 1].map((i) => (
                    <div
                      key={i}
                      className="h-3 w-8 rounded-sm"
                      style={{ background: "linear-gradient(180deg, #d4a574, #8a6642)", boxShadow: "0 1px 2px rgba(0,0,0,0.4)" }}
                    />
                  ))}
                </div>
              </motion.div>

              {/* Base with items */}
              <div
                className="relative rounded-b-2xl p-6"
                style={{
                  minHeight: 260,
                  background: "linear-gradient(180deg, #5a3f28 0%, #3a2818 100%)",
                  border: "1px solid rgba(0,0,0,0.4)",
                  boxShadow: "inset 0 6px 20px rgba(0,0,0,0.5), 0 10px 30px rgba(0,0,0,0.6)",
                }}
              >
                <AnimatePresence>
                  {opened && (
                    <motion.div
                      className="grid grid-cols-3 gap-3"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ delay: 0.4 }}
                    >
                      {suitcase.categories.map((cat, i) => {
                        const Icon = iconMap[cat.id] || Heart;
                        return (
                          <motion.div
                            key={cat.id}
                            initial={{ opacity: 0, y: 20, scale: 0.9 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            transition={{ delay: 0.5 + i * 0.08 }}
                            onClick={(e) => { e.stopPropagation(); setActive(cat.id); }}
                            className="glass-strong cursor-pointer rounded-xl p-4 text-center transition-all hover:-translate-y-1 hover:shadow-glow"
                            role="button"
                            tabIndex={0}
                            onKeyDown={(e) => { if (e.key === "Enter") { e.stopPropagation(); setActive(cat.id); } }}
                            aria-label={`Open ${cat.title}`}
                          >
                            <Icon className="mx-auto h-5 w-5" style={{ color: "#FFD166" }} strokeWidth={1.4} />
                            <p className="mt-2 text-xs" style={{ color: "#f5efe0" }}>{cat.title}</p>
                          </motion.div>
                        );
                      })}
                    </motion.div>
                  )}
                </AnimatePresence>
                {!opened && (
                  <p className="pt-24 text-center font-display text-lg italic" style={{ color: "rgba(255,255,255,0.5)" }}>
                    Click to open
                  </p>
                )}
              </div>
            </div>
          </motion.button>
        </Reveal>

        <AnimatePresence>
          {activeCat && (
            <motion.div
              className="fixed inset-0 z-[90] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActive(null)}
              role="dialog"
              aria-modal="true"
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                onClick={(e) => e.stopPropagation()}
                className="glass-strong relative w-full max-w-lg rounded-2xl p-8"
                style={{ boxShadow: "0 40px 100px -20px rgba(0,0,0,0.8)" }}
              >
                <button onClick={() => setActive(null)} className="absolute right-4 top-4 rounded-full p-2 text-white transition hover:bg-white/10" aria-label="Close">
                  <X className="h-5 w-5" />
                </button>
                <h3 className="font-display text-3xl text-white">{activeCat.title}</h3>
                <ul className="mt-6 space-y-3">
                  {activeCat.items.map((it, i) => (
                    <li key={i} className="flex gap-3 border-b border-white/5 pb-3 text-sm leading-relaxed last:border-0" style={{ color: "#B7C0D1" }}>
                      <span style={{ color: "#FFD166" }}>◆</span>
                      <span>{it}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Section>
  );
}
