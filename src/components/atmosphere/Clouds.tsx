export function Clouds({ className = "" }: { className?: string }) {
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      <div
        className="absolute drift"
        style={{
          top: "12%",
          left: "-20%",
          width: "140%",
          height: "220px",
          background:
            "radial-gradient(ellipse at 20% 50%, rgba(255,255,255,0.06), transparent 60%), radial-gradient(ellipse at 70% 40%, rgba(124,185,255,0.06), transparent 60%)",
          filter: "blur(30px)",
        }}
      />
      <div
        className="absolute drift"
        style={{
          top: "55%",
          left: "-10%",
          width: "130%",
          height: "180px",
          background:
            "radial-gradient(ellipse at 40% 50%, rgba(255,255,255,0.05), transparent 60%)",
          filter: "blur(40px)",
          animationDuration: "60s",
          animationDirection: "alternate-reverse",
        }}
      />
    </div>
  );
}
