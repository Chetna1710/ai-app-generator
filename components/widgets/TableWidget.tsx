"use client";

import { motion } from "framer-motion";

type Props = {
  title?: string;
  columns?: string[];
  rows?: string[][];
};

export default function TableWidget({
  title = "Data Table",
  columns = [],
  rows = [],
}: Props) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="
      bg-white
      rounded-3xl
      shadow-xl
      p-6
      overflow-hidden
      "
    >
      <h2 className="text-xl font-bold mb-5 text-slate-800">
        {title}
      </h2>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b bg-slate-50">
              {columns.map((column) => (
                <th
                  key={column}
                  className="
                  text-left
                  py-3
                  px-4
                  font-semibold
                  text-slate-700
                  "
                >
                  {column}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {rows.map((row, index) => (
              <tr
                key={index}
                className="
                border-b
                hover:bg-slate-50
                transition-colors
                "
              >
                {row.map((cell, cellIndex) => (
                  <td
                   key={cellIndex}
  className="
  py-4
  px-4
  text-slate-700
  font-medium
  "
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
}