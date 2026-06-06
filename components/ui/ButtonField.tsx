"use client";

import { motion } from "framer-motion";

type Props = {
  text?: string;
};

export default function ButtonField({
  text,
}: Props) {
  return (
    <motion.button
      whileHover={{
        scale: 1.05,
      }}
      whileTap={{
        scale: 0.95,
      }}
      className="px-5 py-3 rounded-xl bg-linear-to-r from-orange-500 to-red-500 text-white font-medium"
    >
      {text}
    </motion.button>
  );
}