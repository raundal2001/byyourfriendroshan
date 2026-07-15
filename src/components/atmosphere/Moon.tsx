export function Moon({ className = "" }: { className?: string }) {
  return (
    <div
      className={`pointer-events-none absolute ${className}`}
      aria-hidden="true"
      style={{
        width: 240,
        height: 240,
        borderRadius: "50%",
        background:
          "radial-gradient(circle at 35% 35%, #fefefe 0%, #e2e8f0 35%, #94a3b8 65%, #475569 100%)",
        boxShadow:
          "0 0 60px rgba(255,255,255,0.25), 0 0 140px rgba(124,185,255,0.25), inset -20px -20px 50px rgba(0,0,0,0.35)",
      }}
    />
  );
}
