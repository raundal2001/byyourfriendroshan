import { useState } from "react";
import { motion } from "framer-motion";
import * as Icons from "lucide-react";
import { Section } from "@/components/shared/Section";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Reveal } from "@/components/shared/Reveal";
import missList from "@/data/missList.json";

type IconName = keyof typeof Icons;

export function ThingsIllMiss() {
  return (
    <Section id="miss">
      <SectionHeading
        eyebrow="Chapter Two"
        title={<>Things I'll <em className="font-normal not-italic gradient-text-gold">miss</em></>}
        subtitle="Little rituals that will feel a little quieter now. Tap a card."
      />

      <div className="mt-20 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {missList.map((item, i) => (
          <Reveal key={item.title} delay={(i % 3) * 0.1}>
            <FlipCard title={item.title} back={item.back} icon={item.icon as IconName} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

function FlipCard({ title, back, icon }: { title: string; back: string; icon: IconName }) {
  const [flipped, setFlipped] = useState(false);
  const Icon = (Icons[icon] || Icons.Sparkles) as typeof Icons.Sparkles;

  return (
    <button
      onClick={() => setFlipped((v) => !v)}
      className="group relative block h-64 w-full [perspective:1200px] focus:outline-none"
      aria-label={`${title}. Tap to reveal.`}
    >
      <motion.div
        className="relative h-full w-full [transform-style:preserve-3d]"
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Front */}
        <div
          className="glass absolute inset-0 flex flex-col items-center justify-center rounded-2xl p-8 text-center [backface-visibility:hidden]"
          style={{ boxShadow: "0 20px 60px -30px rgba(0,0,0,0.7)" }}
        >
          <div
            className="mb-5 grid h-14 w-14 place-items-center rounded-full"
            style={{
              background: "rgba(124,185,255,0.12)",
              boxShadow: "0 0 30px -5px rgba(124,185,255,0.5)",
            }}
          >
            <Icon className="h-6 w-6" style={{ color: "#7CB9FF" }} />
          </div>
          <h3 className="font-display text-2xl text-white">{title}</h3>
          <p className="mt-3 text-xs uppercase tracking-[0.3em]" style={{ color: "#B7C0D1" }}>
            Tap to reveal
          </p>
        </div>

        {/* Back */}
        <div
          className="glass-strong absolute inset-0 flex items-center justify-center rounded-2xl p-8 text-center [backface-visibility:hidden] [transform:rotateY(180deg)]"
        >
          <p className="font-display text-lg italic leading-relaxed text-white">
            {back}
          </p>
        </div>
      </motion.div>
    </button>
  );
}
