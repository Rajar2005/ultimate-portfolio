"use client";

import { motion } from "framer-motion";

const dots = [
  { left: "10%", top: "20%", size: 4 },
  { left: "30%", top: "60%", size: 3 },
  { left: "50%", top: "30%", size: 5 },
  { left: "70%", top: "80%", size: 4 },
  { left: "90%", top: "40%", size: 3 },
  { left: "20%", top: "85%", size: 5 },
  { left: "80%", top: "15%", size: 4 },
  { left: "60%", top: "55%", size: 3 },
];

export default function Background() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-[#020617]">
      {/* Top Glow */}
      <motion.div
        animate={{
          x: [0, 120, -80, 0],
          y: [0, 80, -40, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
        }}
        className="absolute w-[450px] h-[450px] rounded-full bg-cyan-500/20 blur-3xl top-[-120px] left-[-120px]"
      />

      {/* Bottom Glow */}
      <motion.div
        animate={{
          x: [0, -120, 80, 0],
          y: [0, -80, 40, 0],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
        }}
        className="absolute w-[500px] h-[500px] rounded-full bg-blue-600/20 blur-3xl bottom-[-180px] right-[-120px]"
      />

      {/* Floating Dots */}
      {dots.map((dot, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full bg-cyan-300/40"
          style={{
            width: dot.size,
            height: dot.size,
            left: dot.left,
            top: dot.top,
          }}
          animate={{
            y: [0, -25, 0],
            opacity: [0.3, 1, 0.3],
          }}
          transition={{
            duration: 4 + i,
            repeat: Infinity,
          }}
        />
      ))}
    </div>
  );
}