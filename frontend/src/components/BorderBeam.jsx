import { motion } from "framer-motion";

export default function BorderBeam({
  duration = 5,
  colorFrom = "#06b6d4",
  colorTo = "#2563eb",
}) {
  return (
    <svg
      className="pointer-events-none absolute inset-0 h-full w-full rounded-2xl"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id="beamGradient">
          <stop offset="0%" stopColor={colorFrom} />
          <stop offset="50%" stopColor={colorTo} />
          <stop offset="100%" stopColor={colorFrom} />
        </linearGradient>
      </defs>

      <motion.rect
        x="0.8"
        y="0.8"
        width="98.4"
        height="98.4"
        rx="3.5"
        ry="3.5"
        fill="none"
        stroke="url(#beamGradient)"
        strokeWidth="1.8"
        pathLength="100"
        strokeDasharray="20 80"
        strokeLinecap="round"
        animate={{
          strokeDashoffset: [100, 0],
        }}
        transition={{
          duration,
          repeat: Infinity,
          ease: "linear",
        }}
      />
    </svg>
  );
}
