import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Section } from "@/components/shared/Section";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Reveal } from "@/components/shared/Reveal";
import journey from "@/data/monashJourney.json";

export function MonashJourney() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 20%"] });
  const height = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <Section id="monash">
      <SectionHeading
        eyebrow="Chapter Five"
        title="The Monash Journey"
        subtitle="Every big story is just a list of small firsts. Here's yours."
      />

      <div ref={ref} className="relative mx-auto mt-24 max-w-3xl">
        {/* Track */}
        <div
          className="absolute left-6 top-0 h-full w-px sm:left-8"
          style={{ background: "rgba(255,255,255,0.08)" }}
          aria-hidden="true"
        />
        {/* Progress line */}
        <motion.div
          className="absolute left-6 top-0 w-px sm:left-8"
          style={{
            height,
            background: "linear-gradient(to bottom, #7CB9FF, #FFD166)",
            boxShadow: "0 0 16px rgba(124,185,255,0.7)",
          }}
          aria-hidden="true"
        />

        <ol className="space-y-14">
          {journey.map((step, i) => (
            <li key={i} className="relative pl-16 sm:pl-20">
              <Reveal>
                <span
                  className="absolute left-6 top-2 h-4 w-4 -translate-x-1/2 rounded-full sm:left-8"
                  style={{
                    background: "#07111F",
                    border: "2px solid #7CB9FF",
                    boxShadow: "0 0 20px rgba(124,185,255,0.6)",
                  }}
                  aria-hidden="true"
                />
                <p className="text-xs uppercase tracking-[0.3em]" style={{ color: "#7CB9FF" }}>
                  Milestone {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-2 font-display text-3xl text-white">{step.title}</h3>
                <p className="mt-2 text-base leading-relaxed" style={{ color: "#B7C0D1" }}>
                  {step.note}
                </p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
