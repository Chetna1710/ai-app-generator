"use client";

import { motion } from "framer-motion";

export default function FormWidget() {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 20,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      className="
      bg-white
      rounded-3xl
      shadow-xl
      p-8
      "
    >
      <h2
        className="
        text-3xl
        font-bold
        mb-6
        text-slate-800
        "
      >
        Contact Form
      </h2>

      <div className="space-y-4">
        <input
          placeholder="Full Name"
          className="
          w-full
          p-4
          rounded-xl
          border
          border-slate-300
          bg-white
          text-slate-800
          placeholder:text-slate-400
          "
        />

        <input
          placeholder="Email"
          className="
          w-full
          p-4
          rounded-xl
          border
          border-slate-300
          bg-white
          text-slate-800
          placeholder:text-slate-400
          "
        />

        <textarea
          placeholder="Message"
          className="
          w-full
          h-32
          p-4
          rounded-xl
          border
          border-slate-300
          bg-white
          text-slate-800
          placeholder:text-slate-400
          "
        />

        <button
          className="
          px-8
          py-4
          rounded-xl
          bg-gradient-to-r
          from-cyan-500
          via-violet-500
          to-pink-500
          text-white
          font-semibold
          shadow-lg
          hover:scale-105
          transition-all
          duration-300
          "
        >
          Send Message
        </button>
      </div>
    </motion.div>
  );
}