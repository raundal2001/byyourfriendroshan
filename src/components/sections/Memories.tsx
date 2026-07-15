import { Section } from "@/components/shared/Section";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Reveal } from "@/components/shared/Reveal";
import { ImagePlaceholder } from "@/components/shared/ImagePlaceholder";
import memories from "@/data/memories.json";

export function Memories() {
  return (
    <Section id="memories">
      <SectionHeading
        eyebrow="Chapter One"
        title="Our Memories"
        subtitle="A decade folded into a few moments — the ones that made us, us."
      />

      <div className="relative mt-24">
        {/* Center line */}
        <div
          className="absolute left-6 top-0 h-full w-px md:left-1/2 md:-translate-x-1/2"
          style={{
            background:
              "linear-gradient(to bottom, transparent, rgba(124,185,255,0.5) 10%, rgba(124,185,255,0.5) 90%, transparent)",
          }}
          aria-hidden="true"
        />

        <ol className="space-y-20">
          {memories.map((m, i) => {
            const right = i % 2 === 1;
            return (
              <li key={i} className="relative">
                <div className={`grid gap-8 md:grid-cols-2 md:items-center ${right ? "md:[&>*:first-child]:order-2" : ""}`}>
                  <Reveal>
                    <div className={`pl-16 md:pl-0 ${right ? "md:pl-16" : "md:pr-16 md:text-right"}`}>
                      <p className="text-xs uppercase tracking-[0.3em]" style={{ color: "#FFD166" }}>
                        {m.date}
                      </p>
                      <h3 className="mt-3 font-display text-3xl text-white sm:text-4xl">
                        {m.title}
                      </h3>
                      <p className="mt-4 text-base leading-relaxed" style={{ color: "#B7C0D1" }}>
                        {m.description}
                      </p>
                    </div>
                  </Reveal>

                  <Reveal delay={0.15}>
                    <div className={`pl-16 md:pl-0 ${right ? "md:pr-16" : "md:pl-16"}`}>
                      <ImagePlaceholder label={m.title} index={i} className="w-full shadow-lift" />
                    </div>
                  </Reveal>
                </div>

                {/* Node */}
                <span
                  className="absolute left-6 top-4 h-3 w-3 -translate-x-1/2 rounded-full md:left-1/2"
                  style={{
                    background: "#7CB9FF",
                    boxShadow: "0 0 0 4px rgba(124,185,255,0.15), 0 0 20px rgba(124,185,255,0.6)",
                  }}
                  aria-hidden="true"
                />
              </li>
            );
          })}
        </ol>
      </div>
    </Section>
  );
}
