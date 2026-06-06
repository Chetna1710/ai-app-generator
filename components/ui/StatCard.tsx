"use client";

import { motion } from "framer-motion";
import { TrendingUp } from "lucide-react";

type Props = {
  title?: string;
  value?: string;
};

export default function StatCard({
  title = "Metric",
  value = "0",
}: Props) {
  return (
    <motion.div
      whileHover={{
        y: -10,
        scale: 1.03,
      }}
      transition={{
        type: "spring",
        stiffness: 300,
      }}
      className="
      relative
      overflow-hidden
      rounded-3xl
      p-6
      bg-white/80
      backdrop-blur-xl
      border
      border-white/60
      shadow-xl
      group
      "
    >
      {/* Animated Gradient Glow */}
      <div
        className="
        absolute
        inset-0
        opacity-0
        group-hover:opacity-100
        transition-all
        duration-500
        bg-linear-to-r
        from-cyan-500/10
        via-violet-500/10
        to-pink-500/10
        "
      />

      {/* Floating Light */}
      <div
        className="
        absolute
        -top-20
        -right-20
        h-40
        w-40
        rounded-full
        bg-violet-400/20
        blur-3xl
        "
      />

      {/* Header */}
      <div className="relative z-10 flex items-center justify-between">
        <div>
          <p className="text-slate-500 font-medium">
            {title}
          </p>
        </div>

        <div
          className="
          p-3
          rounded-2xl
          bg-linear-to-r
          from-cyan-500
          via-violet-500
          to-pink-500
          text-white
          shadow-lg
          "
        >
          <TrendingUp size={20} />
        </div>
      </div>

      {/* Value */}
      <motion.h2
        initial={{
          opacity: 0,
          y: 10,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        className="
        relative
        z-10
        text-5xl
        font-black
        mt-6
        text-slate-800
        "
      >
        {value}
      </motion.h2>

      {/* Footer */}
      <div className="relative z-10 mt-5 flex items-center gap-2">
        <span
          className="
          px-2
          py-1
          rounded-full
          bg-green-100
          text-green-600
          text-xs
          font-semibold
          "
        >
          +12.5%
        </span>

        <span className="text-slate-400 text-sm">
          from last month
        </span>
      </div>
    </motion.div>
  );
}