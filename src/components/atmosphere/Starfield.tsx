import { useMemo } from "react";
import { useHydrated } from "@/hooks/useHydrated";

type StarfieldProps = {
  count?: number;
  className?: string;
};

export function Starfield({ count = 90, className = "" }: StarfieldProps) {
  const hydrated = useHydrated();
  const stars = useMemo(() => {
    return Array.from({ length: count }).map((_, i) => ({
      id: i,
      top: Math.random() * 100,
      left: Math.random() * 100,
      size: Math.random() * 2 + 0.6,
      delay: Math.random() * 4,
      duration: 3 + Math.random() * 4,
      opacity: 0.3 + Math.random() * 0.7,
    }));
  }, [count]);

  if (!hydrated) return null;

  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      {stars.map((s) => (
        <span
          key={s.id}
          className="absolute rounded-full bg-white twinkle"
          style={{
            top: `${s.top}%`,
            left: `${s.left}%`,
            width: `${s.size}px`,
            height: `${s.size}px`,
            opacity: s.opacity,
            animationDelay: `${s.delay}s`,
            animationDuration: `${s.duration}s`,
            boxShadow: "0 0 6px rgba(255,255,255,0.7)",
          }}
        />
      ))}
    </div>
  );
}
