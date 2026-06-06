"use client";

import { motion } from "framer-motion";
import { ArrowUp } from "lucide-react";

export default function PromptBox() {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 30,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        delay: 0.4,
      }}
      className="max-w-4xl mx-auto mt-16"
    >
      <div
        className="
        bg-white/80
        backdrop-blur-2xl
        rounded-[40px]
        shadow-2xl
        border
        p-8
        "
      >
        <textarea
          placeholder="Describe the app you want to build..."
          className="
          w-full
          h-44
          resize-none
          bg-transparent
          outline-none
          text-lg
          text-black
          "
        />

        <div className="flex justify-between mt-6">
          <button
          
  className="
  px-6
  py-3
  rounded-full
  font-semibold
  text-violet-700
  bg-white/80
  backdrop-blur-xl
  border
  border-violet-200
  shadow-lg
  hover:bg-violet-50
  hover:text-violet-900
  hover:scale-105
  transition-all
  duration-300
  "
>
  
            ✨ AI Planning
          </button>

          <motion.button
            whileHover={{
              scale: 1.1,
            }}
            whileTap={{
              scale: 0.95,
            }}
            className="
            w-14
            h-14
            rounded-full
            bg-gradient-to-r
            from-orange-500
            to-pink-500
            text-white
            flex
            items-center
            justify-center
            shadow-xl
            "
          >
            <ArrowUp />
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}