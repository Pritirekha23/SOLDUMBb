import React from "react";
import { motion } from "framer-motion";
import { Globe, Search, CalendarX, UserX } from "lucide-react";
import { PROBLEMS } from "../data";

const iconMap = { Globe, Search, CalendarX, UserX };

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
};

export default function ProblemSection() {
  return (
    <section id="problems" className="py-20 md:py-28 bg-slate-900 relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-teal-900/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-emerald-900/20 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="inline-flex items-center gap-2 bg-teal-900/50 border border-teal-700/50 text-teal-400 text-xs font-semibold px-4 py-2 rounded-full mb-4">
            Problems We Solve
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4 text-balance">
            Why Most Dental Clinics Are{" "}
            <span className="text-teal-400">Invisible Online</span>
          </h2>
          <p className="text-slate-400 text-base leading-relaxed">
            These aren't minor inconveniences — they're the reason patients choose the competitor two streets away.
          </p>
        </motion.div>

        {/* Problem cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          {PROBLEMS.map((problem, index) => {
            const Icon = iconMap[problem.icon];
            return (
              <motion.div
                key={problem.id}
                variants={cardVariants}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="group bg-slate-800/50 border border-slate-700/50 rounded-2xl p-6 hover:border-teal-700/50 hover:bg-slate-800 transition-colors"
              >
                {/* Icon */}
                <div className="w-12 h-12 rounded-xl bg-teal-900/50 group-hover:bg-teal-900 flex items-center justify-center mb-5 transition-colors">
                  <Icon size={22} className="text-teal-400" />
                </div>

                {/* Number */}
                <span className="text-xs font-bold text-slate-600 mb-2 block">
                  {String(index + 1).padStart(2, "0")}
                </span>

                {/* Title */}
                <h3 className="font-semibold text-white text-base mb-3 leading-snug">
                  {problem.title}
                </h3>

                {/* Description */}
                <p className="text-slate-400 text-sm leading-relaxed mb-4">
                  {problem.description}
                </p>

                {/* Highlight stat */}
                <div className="pt-4 border-t border-slate-700/50">
                  <p className="text-teal-400 text-xs font-semibold leading-snug">
                    💡 {problem.highlight}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Bottom callout */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="mt-14 text-center"
        >
          <p className="text-slate-400 text-sm max-w-xl mx-auto">
            Recognise any of these? You're not alone — most independent dental clinics in Bengaluru face at least two of these gaps.
            <span className="text-teal-400 font-medium"> Soldumb is built to fix exactly this.</span>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
