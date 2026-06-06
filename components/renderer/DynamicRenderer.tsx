"use client";

import { motion } from "framer-motion";
import { AppConfig } from "@/types/schema";
import ComponentFactory from "./ComponentFactory";

type Props = {
  config: AppConfig;
};

export default function DynamicRenderer({
  config,
}: Props) {
  const stats = config.components.filter(
    (c) => c.type === "stat"
  );

  const tables = config.components.filter(
    (c) => c.type === "table"
  );

  const charts = config.components.filter(
    (c) => c.type === "chart"
  );

  const forms = config.components.filter(
    (c) => c.type === "form"
  );

  const others = config.components.filter(
    (c) =>
      ![
        "stat",
        "table",
        "chart",
        "form",
      ].includes(c.type)
  );

  return (
    <div className="space-y-10">
      {/* Dashboard Cards */}
      {stats.length > 0 && (
        <section>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-2 h-8 rounded-full bg-gradient-to-b from-cyan-500 to-violet-500" />

            <h2 className="text-2xl font-bold text-slate-800">
              Dashboard Overview
            </h2>
          </div>

          <div
            className="
            grid
            grid-cols-1
            md:grid-cols-2
            xl:grid-cols-4
            gap-6
            "
          >
            {stats.map((component, index) => (
              <motion.div
                key={component.id}
                initial={{
                  opacity: 0,
                  y: 30,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  delay: index * 0.08,
                }}
              >
                <ComponentFactory
                  component={component}
                />
              </motion.div>
            ))}
          </div>
        </section>
      )}

      {/* Charts */}
      {charts.length > 0 && (
        <section>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-2 h-8 rounded-full bg-gradient-to-b from-pink-500 to-violet-500" />

            <h2 className="text-2xl font-bold text-slate-800">
              Analytics
            </h2>
          </div>

          <div className="grid gap-6">
            {charts.map((component) => (
              <motion.div
                key={component.id}
                whileHover={{
                  y: -4,
                }}
              >
                <ComponentFactory
                  component={component}
                />
              </motion.div>
            ))}
          </div>
        </section>
      )}

      {/* Tables */}
      {tables.length > 0 && (
        <section>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-2 h-8 rounded-full bg-gradient-to-b from-emerald-500 to-cyan-500" />

            <h2 className="text-2xl font-bold text-slate-800">
              Data Tables
            </h2>
          </div>

          <div className="space-y-6">
            {tables.map((component) => (
              <motion.div
                key={component.id}
                whileHover={{
                  y: -4,
                }}
              >
                <ComponentFactory
                  component={component}
                />
              </motion.div>
            ))}
          </div>
        </section>
      )}

      {/* Forms */}
      {forms.length > 0 && (
        <section>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-2 h-8 rounded-full bg-gradient-to-b from-orange-500 to-pink-500" />

            <h2 className="text-2xl font-bold text-slate-800">
              Forms
            </h2>
          </div>

          <div
            className="
            grid
            grid-cols-1
            xl:grid-cols-2
            gap-6
            "
          >
            {forms.map((component) => (
              <motion.div
                key={component.id}
                whileHover={{
                  y: -4,
                }}
              >
                <ComponentFactory
                  component={component}
                />
              </motion.div>
            ))}
          </div>
        </section>
      )}

      {/* Other Components */}
      {others.length > 0 && (
        <section>
          <div className="space-y-6">
            {others.map((component) => (
              <motion.div
                key={component.id}
                initial={{
                  opacity: 0,
                  y: 20,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
              >
                <ComponentFactory
                  component={component}
                />
              </motion.div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}