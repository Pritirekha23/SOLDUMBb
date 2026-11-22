import React from "react";
import { motion } from "framer-motion";
import { Check, Info } from "lucide-react";
import { MAINTENANCE_PLANS } from "../data";

const accentColors = ["teal", "emerald", "violet"];
const colorMap = {
  teal: { badge: "bg-teal-50 text-teal-700 border-teal-200", check: "text-teal-500", border: "border-teal-200", glow: "hover:border-teal-300" },
  emerald: { badge: "bg-emerald-50 text-emerald-700 border-emerald-200", check: "text-emerald-500", border: "border-emerald-200", glow: "hover:border-emerald-300" },
  violet: { badge: "bg-violet-50 text-violet-700 border-violet-200", check: "text-violet-500", border: "border-violet-200", glow: "hover:border-violet-300" },
};

export default function MaintenanceSection({ onBookCall }) {
  return (
    <section className="py-20 md:py-28 bg-slate-50 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-white to-slate-100 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <span className="inline-flex items-center gap-2 bg-white border border-slate-200 text-slate-600 text-xs font-semibold px-4 py-2 rounded-full mb-4">
            Monthly Maintenance Plans
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4 text-balance">
            Stay Optimised,{" "}
            <span className="text-teal-600">Month After Month</span>
          </h2>
          <p className="text-slate-500 text-base">
            Your website is a living asset. These plans keep it secure, updated, and working hard for your clinic.
          </p>
        </motion.div>

        {/* Plans grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {MAINTENANCE_PLANS.map((plan, i) => {
            const color = accentColors[i];
            const c = colorMap[color];
            return (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ delay: i * 0.12, duration: 0.55 }}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className={`bg-white rounded-2xl border border-slate-200 ${c.glow} shadow-sm hover:shadow-md transition-all p-6`}
              >
                <div className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold border ${c.badge} mb-4`}>
                  {plan.name}
                </div>

                <div className="mb-5">
                  <span className="text-3xl font-extrabold text-slate-900">{plan.price}</span>
                  <span className="text-slate-500 text-sm ml-1">{plan.period}</span>
                </div>

                <ul className="space-y-3">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm text-slate-600">
                      <Check size={15} className={`${c.check} flex-shrink-0 mt-0.5`} />
                      {f}
                    </li>
                  ))}
                </ul>

                <motion.button
                  onClick={onBookCall}
                  className="mt-6 w-full py-3 border border-slate-200 hover:border-slate-400 text-slate-700 hover:text-slate-900 text-sm font-semibold rounded-xl transition-colors cursor-pointer"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Enquire About Plan
                </motion.button>
              </motion.div>
            );
          })}
        </div>

        {/* Important note */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="mt-10 bg-amber-50 border border-amber-200 rounded-2xl p-5 flex gap-3 max-w-3xl mx-auto"
        >
          <Info size={18} className="text-amber-600 flex-shrink-0 mt-0.5" />
          <p className="text-sm text-amber-800 leading-relaxed">
            <strong>Note:</strong> Domain registration, website hosting, paid third-party tools, and any advertising budgets are defined separately in your proposal and are not included in maintenance plan pricing.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
