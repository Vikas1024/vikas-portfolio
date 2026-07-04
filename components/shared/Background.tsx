"use client";

import { motion } from "framer-motion";

export function Background() {
  return (
    <div className="absolute inset-0 -z-10 overflow-hidden">
      <motion.div
        animate={{
          x: [0, 120, 0],
          y: [0, 80, 0],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-[-100px] left-[-150px] h-[450px] w-[450px] rounded-full bg-blue-600/25 blur-[120px]"
      />

      <motion.div
        animate={{
          x: [0, -100, 0],
          y: [0, -120, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute right-[-150px] bottom-[-120px] h-[500px] w-[500px] rounded-full bg-cyan-500/20 blur-[120px]"
      />
    </div>
  );
}
