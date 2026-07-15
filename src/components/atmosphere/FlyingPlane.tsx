import { Plane } from "lucide-react";
import { motion } from "framer-motion";

export function FlyingPlane({ duration = 18 }: { duration?: number }) {
  return (
    <motion.div
      className="pointer-events-none absolute"
      aria-hidden="true"
      initial={{ x: "-10vw", y: "40vh", rotate: -12 }}
      animate={{ x: "110vw", y: "20vh", rotate: -8 }}
      transition={{ duration, ease: "easeInOut", repeat: Infinity, repeatType: "loop" }}
    >
      <div className="relative">
        <div
          className="absolute -inset-6 rounded-full opacity-40 blur-xl"
          style={{ background: "radial-gradient(circle, #7CB9FF, transparent 70%)" }}
        />
        <Plane className="relative h-8 w-8 text-white/90" strokeWidth={1.4} />
        <div
          className="absolute top-1/2 right-full h-[1px] w-40 -translate-y-1/2"
          style={{
            background: "linear-gradient(to left, rgba(255,255,255,0.6), transparent)",
          }}
        />
      </div>
    </motion.div>
  );
}
