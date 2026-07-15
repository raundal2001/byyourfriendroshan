import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Plane } from "lucide-react";
import { Section } from "@/components/shared/Section";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Reveal } from "@/components/shared/Reveal";

// India ~ (78, 22) → Melbourne ~ (145, -37) on our simplified map coords (0-160, -50-50)
// We'll use SVG viewBox 0 0 800 400 (equirectangular-ish).
const INDIA = { x: 560, y: 155 };
const MELBOURNE = { x: 700, y: 300 };
// Bezier control curved upward for the arc
const CTRL = { x: 640, y: 60 };

function bezierPoint(t: number) {
  const x = (1 - t) ** 2 * INDIA.x + 2 * (1 - t) * t * CTRL.x + t ** 2 * MELBOURNE.x;
  const y = (1 - t) ** 2 * INDIA.y + 2 * (1 - t) * t * CTRL.y + t ** 2 * MELBOURNE.y;
  return { x, y };
}

export function WorldMap() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 30%"] });
  const dash = useTransform(scrollYProgress, [0, 1], [1000, 0]);
  const planeT = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const planeX = useTransform(planeT, (t) => bezierPoint(t).x);
  const planeY = useTransform(planeT, (t) => bezierPoint(t).y);

  return (
    <Section id="map">
      <SectionHeading
        eyebrow="Chapter Five"
        title="Across the world"
        subtitle="Distance changes where we are. Never what we mean to each other."
      />

      <div ref={ref} className="mt-20">
        <div
          className="glass relative overflow-hidden rounded-3xl p-4 sm:p-8"
          style={{ boxShadow: "0 40px 100px -30px rgba(0,0,0,0.7)" }}
        >
          <svg viewBox="0 0 800 400" className="h-auto w-full" role="img" aria-label="World map showing flight from India to Melbourne">
            <defs>
              <radialGradient id="mapGlow" cx="50%" cy="50%">
                <stop offset="0%" stopColor="rgba(124,185,255,0.15)" />
                <stop offset="100%" stopColor="transparent" />
              </radialGradient>
              <linearGradient id="pathGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#7CB9FF" />
                <stop offset="100%" stopColor="#FFD166" />
              </linearGradient>
              <pattern id="dots" width="8" height="8" patternUnits="userSpaceOnUse">
                <circle cx="1" cy="1" r="1" fill="rgba(183,192,209,0.35)" />
              </pattern>
            </defs>

            <rect width="800" height="400" fill="url(#mapGlow)" />

            {/* Stylized continents as dot pattern silhouettes */}
            <g fill="url(#dots)">
              {/* Africa/Europe blob */}
              <path d="M 340 100 Q 380 90 420 130 T 470 200 Q 460 250 420 280 T 360 300 Q 320 280 310 220 T 340 100 Z" />
              {/* Asia + India */}
              <path d="M 470 90 Q 560 70 640 120 T 700 190 Q 680 220 620 210 T 560 180 Q 540 170 520 160 T 470 90 Z" />
              {/* India peninsula tip */}
              <path d="M 555 175 Q 570 180 575 200 T 560 220 Q 545 210 550 195 Z" />
              {/* Australia */}
              <path d="M 660 290 Q 720 280 740 310 T 720 340 Q 680 350 660 330 T 660 290 Z" />
              {/* Americas hint */}
              <path d="M 120 130 Q 150 120 170 160 T 175 240 Q 160 300 130 320 T 100 260 T 120 130 Z" />
              <path d="M 175 260 Q 200 280 210 340 T 190 370 Q 170 350 175 260 Z" />
            </g>

            {/* Flight path base */}
            <path
              d={`M ${INDIA.x} ${INDIA.y} Q ${CTRL.x} ${CTRL.y} ${MELBOURNE.x} ${MELBOURNE.y}`}
              stroke="rgba(255,255,255,0.12)"
              strokeWidth="1.5"
              fill="none"
              strokeDasharray="3 5"
            />

            {/* Animated glowing path */}
            <motion.path
              d={`M ${INDIA.x} ${INDIA.y} Q ${CTRL.x} ${CTRL.y} ${MELBOURNE.x} ${MELBOURNE.y}`}
              stroke="url(#pathGrad)"
              strokeWidth="2.5"
              fill="none"
              strokeLinecap="round"
              strokeDasharray={1000}
              style={{ strokeDashoffset: dash, filter: "drop-shadow(0 0 6px rgba(124,185,255,0.7))" }}
            />

            {/* City markers */}
            <g>
              <circle cx={INDIA.x} cy={INDIA.y} r="6" fill="#7CB9FF">
                <animate attributeName="r" values="5;9;5" dur="2.4s" repeatCount="indefinite" />
              </circle>
              <circle cx={INDIA.x} cy={INDIA.y} r="3" fill="#fff" />
              <text x={INDIA.x - 10} y={INDIA.y - 14} textAnchor="end" fill="#fff" fontSize="14" fontFamily="Playfair Display" fontStyle="italic">
                India
              </text>

              <circle cx={MELBOURNE.x} cy={MELBOURNE.y} r="6" fill="#FFD166">
                <animate attributeName="r" values="5;9;5" dur="2.4s" repeatCount="indefinite" />
              </circle>
              <circle cx={MELBOURNE.x} cy={MELBOURNE.y} r="3" fill="#fff" />
              <text x={MELBOURNE.x + 10} y={MELBOURNE.y + 20} fill="#fff" fontSize="14" fontFamily="Playfair Display" fontStyle="italic">
                Melbourne
              </text>
            </g>

            {/* Plane */}
            <motion.g style={{ x: planeX, y: planeY }}>
              <g transform="translate(-10 -10)">
                <circle r="14" fill="rgba(124,185,255,0.35)" />
                <foreignObject x="-8" y="-8" width="20" height="20">
                  <div style={{ color: "#fff", transform: "rotate(45deg)" }}>
                    <Plane size={16} strokeWidth={1.6} />
                  </div>
                </foreignObject>
              </g>
            </motion.g>
          </svg>
        </div>

        <Reveal delay={0.2}>
          <p className="mx-auto mt-12 max-w-2xl text-center font-display text-2xl italic sm:text-3xl" style={{ color: "#B7C0D1" }}>
            "Distance changes where we are.
            <br />
            Never what we mean to each other."
          </p>
        </Reveal>
      </div>
    </Section>
  );
}
