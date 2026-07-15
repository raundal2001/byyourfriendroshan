import { motion } from "framer-motion";

export function ImagePlaceholder({
  label,
  aspect = "4/3",
  className = "",
  index = 0,
}: {
  label?: string;
  aspect?: string;
  className?: string;
  index?: number;
}) {
  const gradients = [
    "linear-gradient(135deg, #1a2540 0%, #2a3a5e 50%, #4a5c7e 100%)",
    "linear-gradient(135deg, #2a1f3d 0%, #3d2a4e 50%, #5e4a70 100%)",
    "linear-gradient(135deg, #1a3040 0%, #2a4a5e 50%, #4a6c7e 100%)",
    "linear-gradient(135deg, #3a2a1f 0%, #4e3d2a 50%, #6e5a4a 100%)",
  ];
  return (
    <motion.div
      className={`relative flex items-center justify-center overflow-hidden rounded-2xl ${className}`}
      style={{
        aspectRatio: aspect,
        background: gradients[index % gradients.length],
      }}
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.4 }}
    >
      <div
        className="absolute inset-0 opacity-40"
        style={{
          background:
            "radial-gradient(circle at 30% 20%, rgba(255,255,255,0.15), transparent 50%)",
        }}
      />
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.15) 1px, transparent 0)",
          backgroundSize: "24px 24px",
        }}
      />
      {label && (
        <span className="relative z-10 px-4 text-center font-display text-sm italic" style={{ color: "rgba(255,255,255,0.65)" }}>
          {label}
        </span>
      )}
    </motion.div>
  );
}
