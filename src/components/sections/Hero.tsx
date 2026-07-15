import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { Starfield } from "@/components/atmosphere/Starfield";
import { Clouds } from "@/components/atmosphere/Clouds";
import { Moon } from "@/components/atmosphere/Moon";
import { FlyingPlane } from "@/components/atmosphere/FlyingPlane";

export function Hero() {
  const scrollNext = () => {
    document.getElementById("memories")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center justify-center overflow-hidden"
      aria-labelledby="hero-title"
    >
      <Starfield count={130} />
      <Clouds />
      <Moon className="right-[8%] top-[12%] hidden md:block" />
      <FlyingPlane duration={22} />

      {/* subtle horizon glow */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2"
        style={{
          background:
            "radial-gradient(ellipse at center bottom, rgba(124,185,255,0.12), transparent 60%)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="mb-6 text-xs uppercase tracking-[0.5em]"
          style={{ color: "#7CB9FF" }}
        >
          A Farewell Gift
        </motion.p>

        <motion.h1
          id="hero-title"
          initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 1.4, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-5xl leading-[1.05] text-white sm:text-6xl md:text-7xl lg:text-8xl"
        >
          Some journeys begin
          <br />
          <em className="gradient-text-sky font-normal not-italic">with a goodbye.</em>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 1 }}
          className="mx-auto mt-8 max-w-2xl text-base leading-relaxed sm:text-lg md:text-xl"
          style={{ color: "#B7C0D1" }}
        >
          Today you leave home. Tomorrow you'll begin one of the greatest
          adventures of your life.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.4 }}
          className="mt-12"
        >
          <button
            onClick={scrollNext}
            className="group relative inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/5 px-8 py-4 text-sm uppercase tracking-[0.25em] text-white backdrop-blur-md transition-all hover:border-white/40 hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white/40"
            style={{ boxShadow: "0 0 40px -10px rgba(124,185,255,0.5)" }}
          >
            <span>Begin Journey</span>
            <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-1" />
          </button>
        </motion.div>
      </div>

      {/* scroll cue */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="h-10 w-[1px]" style={{ background: "linear-gradient(to bottom, transparent, rgba(255,255,255,0.6), transparent)" }} />
      </motion.div>
    </section>
  );
}
