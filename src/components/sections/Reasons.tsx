import { Section } from "@/components/shared/Section";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Reveal } from "@/components/shared/Reveal";
import reasons from "@/data/reasons.json";
import { Sparkles } from "lucide-react";

export function Reasons() {
  return (
    <Section id="reasons">
      <SectionHeading
        eyebrow="Chapter Four"
        title={<>Reasons you'll do <em className="font-normal not-italic gradient-text-sky">amazing</em></>}
        subtitle="A short list. Not because there's little to say — but because these are the ones that matter."
      />

      <div className="mt-20 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {reasons.map((r, i) => {
          const highlight = (r as { highlight?: boolean }).highlight;
          return (
            <Reveal key={r.title} delay={(i % 3) * 0.1}>
              <div
                className={`glass group relative h-full overflow-hidden rounded-2xl p-8 transition-all hover:-translate-y-1 ${
                  highlight ? "lg:col-span-3 lg:p-12" : ""
                }`}
                style={{
                  boxShadow: highlight
                    ? "0 40px 120px -30px rgba(255,209,102,0.35), 0 30px 80px -30px rgba(0,0,0,0.7)"
                    : "0 30px 80px -30px rgba(0,0,0,0.6)",
                  background: highlight
                    ? "linear-gradient(160deg, rgba(255,209,102,0.10), rgba(124,185,255,0.06))"
                    : undefined,
                  border: highlight ? "1px solid rgba(255,209,102,0.25)" : undefined,
                }}
              >
                <div
                  className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full opacity-0 blur-3xl transition-opacity group-hover:opacity-100"
                  style={{ background: highlight ? "rgba(255,209,102,0.5)" : "rgba(124,185,255,0.4)" }}
                  aria-hidden="true"
                />
                <Sparkles className={`mb-5 ${highlight ? "h-8 w-8" : "h-6 w-6"}`} style={{ color: "#FFD166" }} strokeWidth={1.4} />
                <h3 className={`font-display leading-snug text-white ${highlight ? "text-3xl sm:text-4xl" : "text-2xl"}`}>
                  {r.title}
                </h3>
                <p className={`mt-3 leading-relaxed ${highlight ? "text-base sm:text-lg" : "text-sm"}`} style={{ color: "#B7C0D1" }}>
                  {r.body}
                </p>
              </div>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
