import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { site } from "@/data/site";
import { Starfield } from "@/components/atmosphere/Starfield";
import { FlyingPlane } from "@/components/atmosphere/FlyingPlane";

type Row = { label: string; value: string; highlight?: boolean };

function FlapChar({ ch, delay }: { ch: string; delay: number }) {
  return (
    <motion.span
      className="inline-block"
      initial={{ rotateX: -90, opacity: 0 }}
      animate={{ rotateX: 0, opacity: 1 }}
      transition={{ delay, duration: 0.5, ease: "easeOut" }}
      style={{ transformStyle: "preserve-3d", transformOrigin: "center" }}
    >
      {ch === " " ? "\u00A0" : ch}
    </motion.span>
  );
}

function FlapText({ text, delay = 0, className = "" }: { text: string; delay?: number; className?: string }) {
  return (
    <span className={className} aria-label={text}>
      {text.split("").map((c, i) => (
        <FlapChar key={i} ch={c} delay={delay + i * 0.03} />
      ))}
    </span>
  );
}

export function Loader({ onDone }: { onDone: () => void }) {
  const [phase, setPhase] = useState<"board" | "sky" | "done">("board");

  const onDoneRef = useRef(onDone);
  onDoneRef.current = onDone;

  useEffect(() => {
    const t1 = setTimeout(() => setPhase("sky"), 3200);
    const t2 = setTimeout(() => setPhase("done"), 5000);
    const t3 = setTimeout(() => onDoneRef.current(), 5200);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, []);

  const rows: Row[] = [
    { label: "Passenger", value: site.friendName.toUpperCase() },
    { label: "Route", value: `${site.from.toUpperCase()} → ${site.to.toUpperCase()}` },
    { label: "Destination", value: site.university.toUpperCase() },
    { label: "Status", value: site.status.toUpperCase(), highlight: true },
    { label: "Gate", value: site.gate.toUpperCase() },
    { label: "Departure", value: "NOW" },
  ];

  return (
    <AnimatePresence>
      {phase !== "done" && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden"
          style={{ background: "#07111F" }}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9, ease: "easeInOut" }}
        >
          <Starfield count={phase === "sky" ? 140 : 60} />

          <AnimatePresence mode="wait">
            {phase === "board" && (
              <motion.div
                key="board"
                className="relative z-10 w-full max-w-4xl px-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20, filter: "blur(6px)" }}
                transition={{ duration: 0.9, ease: "easeOut" }}
              >
                <div className="mb-6 flex items-center justify-between text-[10px] uppercase tracking-[0.4em]" style={{ color: "#7CB9FF" }}>
                  <span>◆ Departures</span>
                  <span>Terminal — Home</span>
                </div>

                <div
                  className="rounded-2xl border border-white/10 p-6 sm:p-10"
                  style={{
                    background: "linear-gradient(180deg, rgba(15,25,45,0.9), rgba(10,15,30,0.9))",
                    boxShadow: "0 30px 80px -20px rgba(0,0,0,0.7), inset 0 1px 0 rgba(255,255,255,0.05)",
                  }}
                >
                  <div className="space-y-3 font-mono">
                    {rows.map((r, i) => (
                      <motion.div
                        key={r.label}
                        className="flex items-baseline justify-between gap-4 border-b border-white/5 pb-3 last:border-b-0"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.3 + i * 0.15 }}
                      >
                        <span className="text-[10px] uppercase tracking-[0.3em]" style={{ color: "#B7C0D1" }}>
                          {r.label}
                        </span>
                        <span
                          className={`text-lg sm:text-2xl font-semibold tracking-wider ${r.highlight ? "" : "text-white"}`}
                          style={r.highlight ? { color: "#FFD166" } : undefined}
                        >
                          <FlapText text={r.value} delay={0.4 + i * 0.15} />
                        </span>
                      </motion.div>
                    ))}
                  </div>
                </div>

                <motion.p
                  className="mt-6 text-center text-xs uppercase tracking-[0.4em]"
                  style={{ color: "#B7C0D1" }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.6 }}
                >
                  Please proceed to gate {site.gate}
                </motion.p>
              </motion.div>
            )}

            {phase === "sky" && (
              <motion.div
                key="sky"
                className="absolute inset-0"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6 }}
              >
                <FlyingPlane duration={5} />
                <motion.p
                  className="absolute inset-x-0 bottom-24 text-center font-display text-2xl italic sm:text-3xl"
                  style={{ color: "rgba(255,255,255,0.8)" }}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3, duration: 1 }}
                >
                  Bon voyage, {site.nickname}.
                </motion.p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
