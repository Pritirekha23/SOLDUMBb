import React from "react";
import { motion } from "framer-motion";
import {
  Microscope, PhoneCall, FileText, Monitor, Rocket, ArrowRight
} from "lucide-react";
import { PROCESS_STEPS, PAYMENT_STRUCTURE } from "../data";

const iconMap = { Microscope, PhoneCall, FileText, Monitor, Rocket };

export default function ProcessSection({ onBookCall }) {
  const totalPercent = PAYMENT_STRUCTURE.reduce((s, p) => s + p.percent, 0);
  let accum = 0;

  const colorMap = {
    teal: { bar: "bg-teal-500", badge: "bg-teal-50 text-teal-700 border-teal-200", text: "text-teal-600" },
    emerald: { bar: "bg-emerald-500", badge: "bg-emerald-50 text-emerald-700 border-emerald-200", text: "text-emerald-600" },
    violet: { bar: "bg-violet-500", badge: "bg-violet-50 text-violet-700 border-violet-200", text: "text-violet-600" },
  };

  return (
    <section id="process" className="py-20 md:py-28 bg-white relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-slate-50/50 to-white pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="inline-flex items-center gap-2 bg-teal-50 border border-teal-200 text-teal-700 text-xs font-semibold px-4 py-2 rounded-full mb-4">
            How We Work
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4 text-balance">
            Transparent Process,{" "}
            <span className="text-teal-600">No Surprises</span>
          </h2>
          <p className="text-slate-500 text-base">
            From initial research to launch and beyond — here's exactly what working with Soldumb looks like.
          </p>
        </motion.div>

        {/* Process Steps */}
        <div className="relative">
          {/* Connecting line (desktop) */}
          <div className="hidden lg:block absolute top-8 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-slate-200 to-transparent mx-20" />

          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {PROCESS_STEPS.map((step, i) => {
              const Icon = iconMap[step.icon];
              return (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  className="relative flex flex-col items-center text-center"
                >
                  {/* Circle */}
                  <div className="relative z-10 w-16 h-16 rounded-2xl bg-teal-50 border-2 border-teal-100 flex items-center justify-center mb-4 group-hover:border-teal-300 transition-colors">
                    <Icon size={24} className="text-teal-600" />
                    <span className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-slate-900 text-white text-[10px] font-bold flex items-center justify-center">
                      {step.step}
                    </span>
                  </div>

                  <h3 className="font-semibold text-slate-900 text-sm mb-2 leading-snug">{step.title}</h3>
                  <p className="text-slate-500 text-xs leading-relaxed">{step.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Payment Structure */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="mt-20 bg-slate-900 rounded-3xl p-8 md:p-12"
        >
          <div className="grid md:grid-cols-2 gap-10 items-center">
            {/* Left: Text */}
            <div>
              <span className="inline-flex items-center gap-2 bg-teal-900/50 border border-teal-700/50 text-teal-400 text-xs font-semibold px-3 py-1.5 rounded-full mb-4">
                Payment Structure
              </span>
              <h3 className="text-2xl font-bold text-white mb-3">
                Clear Milestones, Fair Terms
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-6">
                No full upfront payment. No hidden charges. Every milestone is tied to a real deliverable you've approved.
              </p>

              {/* Milestone list */}
              <div className="space-y-4">
                {PAYMENT_STRUCTURE.map((p) => {
                  const c = colorMap[p.color];
                  return (
                    <div key={p.label} className="flex items-start gap-3">
                      <span className={`flex-shrink-0 px-2.5 py-1 rounded-lg text-xs font-bold border ${c.badge}`}>
                        {p.percent}%
                      </span>
                      <div>
                        <p className="text-white text-sm font-semibold">{p.label}</p>
                        <p className="text-slate-400 text-xs mt-0.5">{p.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right: Visual bar */}
            <div>
              <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-4">Payment Breakdown</p>
              <div className="rounded-2xl overflow-hidden h-10 flex shadow-inner">
                {PAYMENT_STRUCTURE.map((p) => {
                  const c = colorMap[p.color];
                  return (
                    <motion.div
                      key={p.label}
                      initial={{ scaleX: 0, originX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.4, duration: 0.6, ease: "easeOut" }}
                      className={`${c.bar} flex items-center justify-center text-white text-xs font-bold`}
                      style={{ width: `${p.percent}%` }}
                    >
                      {p.percent}%
                    </motion.div>
                  );
                })}
              </div>
              <div className="mt-4 flex flex-wrap gap-3">
                {PAYMENT_STRUCTURE.map((p) => {
                  const c = colorMap[p.color];
                  return (
                    <div key={p.label} className="flex items-center gap-1.5">
                      <span className={`w-2.5 h-2.5 rounded-sm ${c.bar}`} />
                      <span className="text-slate-400 text-xs">{p.label}</span>
                    </div>
                  );
                })}
              </div>

              {/* CTA */}
              <motion.button
                onClick={onBookCall}
                className="mt-8 flex items-center gap-2 bg-teal-600 hover:bg-teal-500 text-white text-sm font-semibold px-5 py-3 rounded-xl transition-colors cursor-pointer"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                Start with a Discovery Call
                <ArrowRight size={15} />
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
