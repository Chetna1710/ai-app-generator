"use client";

import { Globe } from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

export default function Navbar() {
  const menuItems = [
    "Product",
    "Use Cases",
    "Resources",
    "Pricing",
  ];

  return (
    <nav className="sticky top-5 z-50 mx-auto max-w-7xl">
      <div
        className="
        backdrop-blur-2xl
        bg-white/70
        border
        border-white/60
        rounded-full
        px-8
        py-4
        flex
        justify-between
        items-center
        shadow-[0_8px_32px_rgba(139,92,246,0.15)]
        "
      >
        {/* Logo */}
       <div className="flex items-center gap-3">
  <motion.div
    animate={{
      y: [0, -4, 0],
    }}
    transition={{
      duration: 3,
      repeat: Infinity,
    }}
  >
    <Image
      src="/logo/minibase logo.png"
      alt="MiniBase Logo"
      width={60}
      height={60}
      priority
      className="
      drop-shadow-[0_0_25px_rgba(168,85,247,0.5)]
      hover:scale-110
      transition-all
      duration-500
      "
    />
  </motion.div>

  <h1
    className="
    text-3xl
    font-black
    bg-linear-to-r
    from-cyan-500
    via-violet-500
    to-pink-500
    bg-clip-text
    text-transparent
    "
  >
    MiniBase
  </h1>
</div>
        {/* Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {menuItems.map((item) => (
            <button
              key={item}
              className="
              relative
              font-semibold
              text-slate-700
              hover:text-violet-600
              transition-all
              duration-300
              group
              "
            >
              {item}

              <span
                className="
                absolute
                left-0
                -bottom-1
                h-[3px]
                w-0
                rounded-full
                bg-linear-to-r
                from-cyan-500
                via-violet-500
                to-pink-500
                transition-all
                duration-300
                group-hover:w-full
                "
              />
            </button>
          ))}
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-4">
          <motion.div
            whileHover={{ rotate: 20 }}
            className="
            p-2
            rounded-full
            bg-white
            shadow-md
            text-violet-600
            "
          >
            <Globe size={18} />
          </motion.div>

          <Link href="/builder">
  <motion.button
    whileHover={{
      scale: 1.05,
      y: -2,
    }}
    whileTap={{
      scale: 0.97,
    }}
    className="
    px-8
    py-3
    rounded-full
    font-semibold
    text-white
    bg-linear-to-r
    from-cyan-500
    via-violet-500
    to-pink-500
    "
  >
    Start Building ✨
  </motion.button>
</Link>

           
        </div>
      </div>
    </nav>
  );
}