import { Section } from "@/components/shared/Section";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Reveal } from "@/components/shared/Reveal";
import future from "@/data/futureLetter.json";

export function FutureLetter() {
  return (
    <Section id="future">
      <SectionHeading
        eyebrow="Chapter Six"
        title="A message from your future self"
        subtitle="Two years from now. Cap and gown. Everything working out."
      />

      <Reveal delay={0.1}>
        <article
          className="mx-auto mt-20 max-w-3xl rounded-2xl p-10 sm:p-16"
          style={{
            background: "linear-gradient(160deg, #faf5e6 0%, #f2ead0 100%)",
            color: "#3a2a1f",
            boxShadow: "0 40px 100px -30px rgba(0,0,0,0.7)",
          }}
        >
          <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.3em]" style={{ color: "#9b7a3a" }}>
            <span>{future.from}</span>
            <span>{future.date}</span>
          </div>
          <div className="my-6 h-px" style={{ background: "#c9b58a" }} />

          <div className="space-y-6 font-display text-lg leading-[1.9] sm:text-xl">
            {future.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          <p className="mt-10 text-right font-display text-2xl italic">
            {future.signOff}
          </p>
        </article>
      </Reveal>
    </Section>
  );
}
