import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Section } from "@/components/shared/Section";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Reveal } from "@/components/shared/Reveal";
import newChapter from "@/data/newChapter.json";
import * as Icons from "lucide-react";

const tileIcons = [Icons.Building2, Icons.TramFront, Icons.Coffee, Icons.Trees, Icons.GraduationCap, Icons.Croissant];

export function NewChapter() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const bgOpacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 0.9, 1, 0.6]);
  const skyY = useTransform(scrollYProgress, [0, 1], ["0%", "-15%"]);

  return (
    <section id="new-chapter" ref={ref} className="relative overflow-hidden py-32 sm:py-44">
      {/* Base night */}
      <div className="absolute inset-0" style={{ background: "#07111F" }} aria-hidden="true" />
      {/* Sunrise layer that fades in on scroll */}
      <motion.div
        className="absolute inset-0"
        style={{
          opacity: bgOpacity,
          y: skyY,
          background:
            "linear-gradient(180deg, #07111F 0%, #1e2340 25%, #4a3a5c 55%, #c66e5c 78%, #e89f6e 92%, #f5c98a 100%)",
        }}
        aria-hidden="true"
      />
      {/* Soft sun */}
      <motion.div
        className="pointer-events-none absolute left-1/2 -translate-x-1/2 rounded-full"
        style={{
          bottom: "-15%",
          width: 500,
          height: 500,
          background: "radial-gradient(circle, rgba(255,209,102,0.6), rgba(255,209,102,0.15) 40%, transparent 70%)",
          opacity: bgOpacity,
        }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Chapter Three"
          title={<>Your <em className="font-normal not-italic gradient-text-gold">Next Chapter</em> Begins Here</>}
          subtitle={newChapter.quote}
        />

        <div className="mt-20 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {newChapter.tiles.map((tile, i) => {
            const Icon = tileIcons[i % tileIcons.length];
            return (
              <Reveal key={tile.title} delay={(i % 3) * 0.1}>
                <div
                  className="glass group relative overflow-hidden rounded-2xl p-8 transition-all hover:-translate-y-1 hover:shadow-glow"
                  style={{ boxShadow: "0 30px 80px -30px rgba(0,0,0,0.6)" }}
                >
                  <Icon className="mb-5 h-7 w-7" style={{ color: "#FFD166" }} strokeWidth={1.4} />
                  <h3 className="font-display text-2xl text-white">{tile.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed" style={{ color: "#B7C0D1" }}>
                    {tile.note}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
