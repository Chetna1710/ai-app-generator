"use client";

import { motion } from "framer-motion";

export default function FloatingBlobs() {
  return (
    <>
      <motion.div
        animate={{
          x: [0, 100, 0],
          y: [0, -80, 0],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
        }}
        className="
        fixed
        top-20
        left-0
        w-[450px]
        h-[450px]
        rounded-full
        bg-cyan-400/20
        blur-[120px]
        "
      />

      <motion.div
        animate={{
          x: [0, -120, 0],
          y: [0, 100, 0],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
        }}
        className="
        fixed
        bottom-0
        right-0
        w-[500px]
        h-[500px]
        rounded-full
        bg-violet-500/20
        blur-[140px]
        "
      />

      <motion.div
        animate={{
          scale: [1, 1.3, 1],
        }}
        transition={{
          repeat: Infinity,
          duration: 8,
        }}
        className="
        fixed
        top-1/2
        left-1/2
        -translate-x-1/2
        -translate-y-1/2
        w-[350px]
        h-[350px]
        rounded-full
        bg-pink-400/10
        blur-[120px]
        "
      />
    </>
  );
}