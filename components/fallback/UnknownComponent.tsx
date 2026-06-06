"use client";

import { AlertTriangle } from "lucide-react";
import { motion } from "framer-motion";

type UnknownComponentProps = {
  type: string;
};

export default function UnknownComponent({
  type,
}: UnknownComponentProps) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 10,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      className="
      rounded-3xl
      border
      border-amber-300
      bg-amber-50
      p-6
      shadow-lg
      "
    >
      <div className="flex items-center gap-3">
        <div
          className="
          p-3
          rounded-2xl
          bg-amber-100
          text-amber-600
          "
        >
          <AlertTriangle size={20} />
        </div>

        <div>
          <h3 className="font-bold text-amber-700">
            Unsupported Component
          </h3>

          <p className="text-amber-600 text-sm mt-1">
            Component type "{type}" is not registered.
          </p>
        </div>
      </div>
    </motion.div>
  );
}