"use client";

import { motion } from "framer-motion";

export default function SuggestionChips() {
  const suggestions = [
    "🚀 SaaS Dashboard",
    "💰 Finance Tracker",
    "🤖 AI Assistant",
    "📦 Inventory System",
    "🎮 Gaming Platform",
    "📊 Analytics Dashboard",
  ];

  return (
    <div className="relative flex flex-wrap justify-center gap-6 mt-16 px-4">
      {suggestions.map((item, index) => (
        <motion.button
          key={item}
          initial={{
            opacity: 0,
            y: 40,
            scale: 0.8,
          }}
          animate={{
            opacity: 1,
            y: [0, -5, 0],
            scale: 1,
          }}
          transition={{
            delay: index * 0.15,
            duration: 0.8,
            y: {
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            },
          }}
          whileHover={{
            scale: 1.12,
            y: -12,
            rotateX: 8,
            rotateY: 8,
          }}
          whileTap={{
            scale: 0.95,
          }}
          className="
          relative
          overflow-hidden
          px-7
          py-4
          rounded-3xl
          font-semibold
          text-slate-800
          backdrop-blur-2xl
          bg-white/70
          border
          border-white/80
          shadow-xl
          transition-all
          duration-500
          group
          "
        >
          {/* Glow Background */}
          <div
            className="
            absolute
            inset-0
            opacity-0
            group-hover:opacity-100
            transition-opacity
            duration-500
            bg-linear-to-r
            from-cyan-400/20
            via-violet-400/20
            to-pink-400/20
            blur-xl
            "
          />

          {/* Shimmer Effect */}
          <div
            className="
            absolute
            inset-0
            -translate-x-full
            group-hover:translate-x-full
            transition-transform
            duration-1000
            bg-linear-to-r
            from-transparent
            via-white/60
            to-transparent
            skew-x-12
            "
          />

          {/* Animated Border */}
          <div
            className="
            absolute
            inset-0
            rounded-3xl
            opacity-0
            group-hover:opacity-100
            transition-opacity
            duration-500
            border-2
            border-violet-400
            "
          />

          {/* Text */}
          <span className="relative z-10">
            {item}
          </span>

          {/* Small Floating Dot */}
          <motion.div
            animate={{
              scale: [1, 1.5, 1],
              opacity: [0.5, 1, 0.5],
            }}
            transition={{
              repeat: Infinity,
              duration: 2,
              delay: index * 0.2,
            }}
            className="
            absolute
            top-2
            right-2
            w-2
            h-2
            rounded-full
            bg-linear-to-r
            from-cyan-500
            to-violet-500
            "
          />
        </motion.button>
      ))}
    </div>
  );
}