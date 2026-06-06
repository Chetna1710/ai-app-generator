"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative z-10 text-center mt-24">
      <motion.div
       
  animate={{
    y: [0, -8, 0],
  }}
  transition={{
    repeat: Infinity,
    duration: 3,
  }}
  className="
 
inline-flex
items-center
gap-3
px-6
py-3
rounded-full
bg-gradient-to-r
from-amber-400
via-orange-500
to-red-500
text-white
font-semibold
shadow-xl
"
  
>
  🚀 AI Powered App Generator
</motion.div>
       

        <h1
          className="
          mt-10
          text-7xl
          md:text-8xl
          font-black
          leading-tight
          text-gray-900
          "
        >
          Turn Your Ideas
          <br />

          <span
            className="
            bg-linear-to-r
            from-cyan-500
            via-violet-500
            to-pink-500
            bg-clip-text
            text-transparent
            animate-pulse
            "
          >
            Into Apps
          </span>
        </h1>

        <p
          className="
          mt-8
          text-xl
          max-w-3xl
          mx-auto
          text-gray-700
          "
        >
          Build dashboards, forms, workflows,
          APIs and databases using intelligent
          configuration-driven architecture.
        </p>
     
    </section>
  );
}