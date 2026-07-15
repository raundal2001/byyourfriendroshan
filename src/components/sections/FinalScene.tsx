import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import confetti from "canvas-confetti";
import { Starfield } from "@/components/atmosphere/Starfield";
import finalScene from "@/data/finalScene.json";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

export function FinalScene() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-20%" });
  const reduced = usePrefersReducedMotion();
  const [lineIndex, setLineIndex] = useState(0);
  const [typed, setTyped] = useState("");
  const [showFinal, setShowFinal] = useState(false);

  const lines = finalScene.lines;

  useEffect(() => {
    if (!inView) return;
    if (reduced) {
      setTyped(lines.join("\n"));
      setLineIndex(lines.length);
      setShowFinal(true);
      return;
    }
    if (lineIndex >= lines.length) {
      const t = setTimeout(() => {
        setShowFinal(true);
        confetti({
          particleCount: 80,
          spread: 90,
          startVelocity: 30,
          gravity: 0.6,
          ticks: 300,
          origin: { y: 0.6 },
          colors: ["#7CB9FF", "#FFD166", "#ffffff", "#C9DEFF"],
          scalar: 0.9,
        });
      }, 700);
      return () => clearTimeout(t);
    }
    const current = lines[lineIndex];
    let i = 0;
    setTyped("");
    const interval = setInterval(() => {
      i++;
      setTyped(current.slice(0, i));
      if (i >= current.length) {
        clearInterval(interval);
        setTimeout(() => setLineIndex((n) => n + 1), 900);
      }
    }, 45);
    return () => clearInterval(interval);
  }, [inView, lineIndex, lines, reduced]);

  return (
    <section
      ref={ref}
      className="relative flex min-h-screen items-center justify-center overflow-hidden py-32"
      style={{ background: "linear-gradient(180deg, #07111F 0%, #050912 100%)" }}
      aria-labelledby="final-title"
    >
      <Starfield count={160} />

      <div className="relative z-10 mx-auto max-w-3xl px-6 text-center">
        <div className="min-h-[240px] sm:min-h-[300px]">
          {lines.slice(0, lineIndex).map((line, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="font-display text-2xl leading-relaxed text-white sm:text-3xl md:text-4xl"
              style={{ marginBottom: "0.75em" }}
            >
              {line}
            </motion.p>
          ))}
          {lineIndex < lines.length && (
            <p
              id="final-title"
              className="font-display text-2xl leading-relaxed text-white sm:text-3xl md:text-4xl"
            >
              {typed}
              <span className="ml-1 inline-block w-[2px] animate-pulse bg-white align-middle" style={{ height: "0.9em" }} aria-hidden="true" />
            </p>
          )}
        </div>

        {showFinal && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
            className="mt-16"
          >
            <p className="gradient-text-gold font-display text-4xl italic sm:text-5xl md:text-6xl">
              {finalScene.final}
            </p>
            <p className="mt-8 text-xs uppercase tracking-[0.5em]" style={{ color: "#7CB9FF" }}>
              — end of transmission —
            </p>
          </motion.div>
        )}
      </div>
    </section>
  );
}
