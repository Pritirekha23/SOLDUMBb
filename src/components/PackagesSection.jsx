import React, { useState } from "react";
import { motion } from "framer-motion";
import { Check, ArrowRight, Star, Zap, Globe } from "lucide-react";
import { PACKAGES } from "../data";

const accentMap = {
  teal: {
    badge: "bg-teal-100 text-teal-700 border-teal-200",
    border: "border-slate-200 hover:border-teal-300",
    iconBg: "bg-teal-50",
    iconColor: "text-teal-600",
    btn: "bg-slate-900 hover:bg-slate-800 text-white",
    highlight: "text-teal-600",
    activeBorder: "border-teal-400",
  },
  emerald: {
    badge: "bg-emerald-100 text-emerald-700 border-emerald-200",
    border: "border-emerald-300",
    iconBg: "bg-emerald-50",
    iconColor: "text-emerald-600",
    btn: "bg-emerald-600 hover:bg-emerald-700 text-white",
    highlight: "text-emerald-600",
    activeBorder: "border-emerald-400",
  },
  violet: {
    badge: "bg-violet-100 text-violet-700 border-violet-200",
    border: "border-slate-200 hover:border-violet-300",
    iconBg: "bg-violet-50",
    iconColor: "text-violet-600",
    btn: "bg-violet-600 hover:bg-violet-700 text-white",
    highlight: "text-violet-600",
    activeBorder: "border-violet-400",
  },
};

export default function PackagesSection({ onBookCall }) {
  const [selected, setSelected] = useState("starter");

  const selectPackage = (packageId) => {
    setSelected(packageId);
    document
      .querySelector(`#package-${packageId}`)
      ?.scrollIntoView({ behavior: "smooth", block: "center", inline: "center" });
  };

  return (
    <section id="packages" className="py-20 md:py-28 bg-white relative overflow-hidden">
      {/* Subtle background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-white to-teal-50/40 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <span className="inline-flex items-center gap-2 bg-teal-50 border border-teal-200 text-teal-700 text-xs font-semibold px-4 py-2 rounded-full mb-4">
            Packages
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4 text-balance">
            Clear Pricing, No Hidden Costs
          </h2>
          <p className="text-slate-500 text-base">
            Three focused packages designed around where your clinic is today — and where you want to go.
          </p>
        </motion.div>

        {/* Package selector tabs */}
        <div className="flex justify-center mb-10">
          <div className="inline-flex bg-slate-100 rounded-2xl p-1 gap-1">
            {PACKAGES.map((pkg) => (
              <motion.button
                key={pkg.id}
                onClick={() => selectPackage(pkg.id)}
                className={`relative px-4 py-2.5 text-sm font-semibold rounded-xl transition-colors cursor-pointer ${
                  selected === pkg.id
                    ? "text-slate-900"
                    : "text-slate-500 hover:text-slate-700"
                }`}
                whileTap={{ scale: 0.97 }}
              >
                {selected === pkg.id && (
                  <motion.div
                    layoutId="pkg-tab-bg"
                    className="absolute inset-0 bg-white rounded-xl shadow-sm"
                    transition={{ type: "spring", stiffness: 400, damping: 35 }}
                  />
                )}
                <span className="relative z-10 flex items-center gap-1.5">
                  {pkg.id === "growth" && <Star size={13} className="text-emerald-500" />}
                  {pkg.id === "premium" && <Zap size={13} className="text-violet-500" />}
                  {pkg.name.split(" ")[0]}
                </span>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Cards grid */}
        <div className="grid md:grid-cols-3 gap-6 items-stretch">
          {PACKAGES.map((pkg, i) => {
            const a = accentMap[pkg.accentColor];
            const isSelected = selected === pkg.id;

            return (
              <motion.div
                key={pkg.id}
                id={`package-${pkg.id}`}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ delay: i * 0.1, duration: 0.55 }}
                onClick={() => setSelected(pkg.id)}
                className={`relative flex h-full flex-col bg-white rounded-2xl border-2 p-6 cursor-pointer transition-all duration-300 ${
                  isSelected
                    ? `${a.activeBorder} shadow-xl`
                    : `border-slate-200 shadow-sm hover:shadow-md hover:border-slate-300`
                }`}
              >
                {/* Badge */}
                {pkg.badge && (
                  <motion.span
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className={`absolute -top-3 left-6 px-3 py-1 text-xs font-bold rounded-full border ${a.badge}`}
                  >
                    {pkg.badge === "Most Popular" ? "⭐ " : ""}
                    {pkg.badge}
                  </motion.span>
                )}

                {/* Package icon indicator */}
                <div className={`w-10 h-10 rounded-xl ${a.iconBg} flex items-center justify-center mb-4`}>
                  {pkg.id === "starter" && <Globe size={20} className={a.iconColor} />}
                  {pkg.id === "growth" && <Star size={20} className={a.iconColor} />}
                  {pkg.id === "premium" && <Zap size={20} className={a.iconColor} />}
                </div>

                {/* Name & Price */}
                <h3 className="font-bold text-slate-900 text-lg mb-0.5">{pkg.name}</h3>
                <p className={`text-2xl font-extrabold ${a.highlight} mb-1`}>{pkg.price}</p>
                <p className="text-xs text-slate-500 mb-5">{pkg.tagline}</p>

                {/* Features */}
                <ul className="space-y-2.5 mb-6">
                  {pkg.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm text-slate-600">
                      <Check size={15} className={`${a.iconColor} flex-shrink-0 mt-0.5`} />
                      {f}
                    </li>
                  ))}
                </ul>

                {pkg.note && (
                  <p className="text-xs text-slate-400 italic mb-4 leading-relaxed">{pkg.note}</p>
                )}

                {/* CTA */}
                <motion.button
                  onClick={(e) => { e.stopPropagation(); onBookCall(); }}
                  className={`mt-auto w-full flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${a.btn}`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {pkg.cta}
                  <ArrowRight size={15} />
                </motion.button>
              </motion.div>
            );
          })}
        </div>

        {/* Fine print */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center text-xs text-slate-400 mt-8 max-w-2xl mx-auto"
        >
          Domain registration, website hosting, premium tool subscriptions, and advertising budgets are separately defined in each proposal and paid at cost with no markup.
        </motion.p>
      </div>
    </section>
  );
}
