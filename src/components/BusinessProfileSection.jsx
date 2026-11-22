import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Stethoscope, Activity, Eye, FlaskConical, Building2, PawPrint,
  ShieldCheck, TrendingUp, Users, Target, Info, Bone
} from "lucide-react";
import {
  HEALTHCARE_EXPANSION, ETHICAL_STANDARDS, REVENUE_SNAPSHOT, DENTAL_SEGMENTS,
} from "../data";

const iconMap = { Stethoscope, Activity, Eye, FlaskConical, Bone, Building2, PawPrint };

const TABS = ["Who We Are", "Who We Serve", "Expansion", "Ethics & Standards"];

function RevenueSnapshotTable() {
  return (
    <div>
      <p className="text-xs text-slate-500 uppercase font-semibold tracking-wider mb-3">
        Illustrative Growth Snapshot
      </p>
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 border-b border-slate-200">
            <tr>
              <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500">Active Clients</th>
              <th className="text-right px-4 py-3 text-xs font-semibold text-slate-500">Avg. Project Revenue</th>
              <th className="text-right px-4 py-3 text-xs font-semibold text-slate-500">Monthly Retainer</th>
            </tr>
          </thead>
          <tbody>
            {REVENUE_SNAPSHOT.map((row, i) => (
              <motion.tr
                key={row.clients}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="border-b border-slate-100 last:border-0 hover:bg-teal-50/40 transition-colors"
              >
                <td className="px-4 py-3 font-semibold text-slate-900">{row.clients} clients</td>
                <td className="px-4 py-3 text-right text-teal-700 font-semibold">
                  ₹{(row.projectRevenue / 1000).toFixed(0)}K
                </td>
                <td className="px-4 py-3 text-right text-emerald-700 font-semibold">
                  ₹{(row.monthlyRevenue / 1000).toFixed(1)}K / mo
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-3 flex gap-2 items-start">
        <Info size={13} className="text-amber-500 flex-shrink-0 mt-0.5" />
        <p className="text-xs text-slate-500 leading-relaxed">
          Illustrative gross revenue figures at ₹35,000 avg. project &amp; ₹3,000/mo maintenance. Excludes expenses, taxes, payment delays, and delivery capacity constraints.
        </p>
      </div>
    </div>
  );
}

export default function BusinessProfileSection() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section id="business-profile" className="py-20 md:py-28 bg-slate-900 relative overflow-hidden">
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-teal-900/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-violet-900/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <span className="inline-flex items-center gap-2 bg-teal-900/50 border border-teal-700/50 text-teal-400 text-xs font-semibold px-4 py-2 rounded-full mb-4">
            Business Profile
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4 text-balance">
            About <span className="text-teal-400">Soldumb</span>
          </h2>
          <p className="text-slate-400 text-base">
            A digital solutions and growth agency built for independent healthcare clinics — starting with dental in Bengaluru.
          </p>
        </motion.div>

        {/* Tab nav */}
        <div className="flex justify-center mb-10">
          <div className="inline-flex bg-slate-800/60 border border-slate-700/50 rounded-2xl p-1 gap-1 flex-wrap justify-center">
            {TABS.map((tab, i) => (
              <motion.button
                key={tab}
                onClick={() => setActiveTab(i)}
                className={`relative px-4 py-2.5 text-sm font-medium rounded-xl transition-colors cursor-pointer ${
                  activeTab === i ? "text-white" : "text-slate-400 hover:text-slate-200"
                }`}
                whileTap={{ scale: 0.97 }}
              >
                {activeTab === i && (
                  <motion.div
                    layoutId="biz-tab-bg"
                    className="absolute inset-0 bg-teal-700/50 border border-teal-600/40 rounded-xl"
                    transition={{ type: "spring", stiffness: 400, damping: 35 }}
                  />
                )}
                <span className="relative z-10">{tab}</span>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Tab content */}
        <AnimatePresence mode="wait">
          {activeTab === 0 && (
            <motion.div
              key="who"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.4 }}
              className="grid md:grid-cols-2 gap-8 items-start"
            >
              <div>
                <h3 className="text-xl font-bold text-white mb-4">Who is Soldumb?</h3>
                <p className="text-slate-400 leading-relaxed mb-4">
                  Soldumb is a digital solutions and web growth agency focused on independent healthcare clinics. We start where the need is clearest — independent dental clinics in Bengaluru, India — a large, underserved market where most clinics have no digital presence or one that's actively losing them patients.
                </p>
                <p className="text-slate-400 leading-relaxed mb-4">
                  We build professional, mobile-ready websites, improve Google Search and Google Business Profile visibility, and set up simple but effective appointment and WhatsApp enquiry flows — so clinics can be found, trusted, and contacted by patients who are actively looking for their services.
                </p>
                <p className="text-slate-400 leading-relaxed">
                  Our approach is straightforward: audit first, propose second, build third. No vague promises, no inflated ranking claims, no one-size-fits-all packages.
                </p>
              </div>
              <div>
                <RevenueSnapshotTable />
                <div className="mt-6 grid grid-cols-3 gap-4">
                  {[
                    { icon: Target, label: "Bengaluru", sub: "Primary market" },
                    { icon: Users, label: "Dental First", sub: "Starting segment" },
                    { icon: TrendingUp, label: "Healthcare", sub: "Expansion roadmap" },
                  ].map((item) => (
                    <div key={item.label} className="bg-slate-800/50 border border-slate-700/40 rounded-xl p-4 text-center">
                      <item.icon size={20} className="text-teal-400 mx-auto mb-2" />
                      <p className="text-white text-sm font-semibold">{item.label}</p>
                      <p className="text-slate-500 text-xs">{item.sub}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 1 && (
            <motion.div
              key="serve"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.4 }}
            >
              <h3 className="text-xl font-bold text-white mb-6 text-center">Target Segments — Bengaluru Dental Clinics</h3>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto">
                {DENTAL_SEGMENTS.map((seg, i) => (
                  <motion.div
                    key={seg}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.08 }}
                    className="bg-slate-800/50 border border-slate-700/40 rounded-xl p-4 flex items-start gap-3"
                  >
                    <span className="w-2 h-2 rounded-full bg-teal-500 flex-shrink-0 mt-1.5" />
                    <p className="text-slate-300 text-sm leading-snug">{seg}</p>
                  </motion.div>
                ))}
              </div>
              <p className="text-slate-500 text-sm text-center mt-8 max-w-xl mx-auto">
                Primary focus is Bengaluru's dense independent dental clinic market — estimated at thousands of clinics, most without effective digital presence.
              </p>
            </motion.div>
          )}

          {activeTab === 2 && (
            <motion.div
              key="expand"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.4 }}
            >
              <h3 className="text-xl font-bold text-white mb-3 text-center">Healthcare Expansion Roadmap</h3>
              <p className="text-slate-400 text-sm text-center max-w-xl mx-auto mb-8">
                Once Soldumb builds a proven track record and delivery systems in dental, we expand to serve the broader healthcare clinic ecosystem.
              </p>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 max-w-4xl mx-auto">
                {HEALTHCARE_EXPANSION.map((item, i) => {
                  const Icon = iconMap[item.icon];
                  return (
                    <motion.div
                      key={item.name}
                      initial={{ opacity: 0, y: 24 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.09 }}
                      whileHover={{ y: -4, transition: { duration: 0.2 } }}
                      className="bg-slate-800/60 border border-slate-700/40 hover:border-teal-700/50 rounded-2xl p-5 text-center transition-all"
                    >
                      <div className="w-12 h-12 rounded-xl bg-teal-900/40 flex items-center justify-center mx-auto mb-3">
                        <Icon size={22} className="text-teal-400" />
                      </div>
                      <p className="text-slate-200 text-sm font-medium leading-snug">{item.name}</p>
                    </motion.div>
                  );
                })}
              </div>
              <p className="text-slate-500 text-xs text-center mt-8 max-w-lg mx-auto">
                Expansion timeline depends on delivery capacity, proven results in dental, and market validation in each segment.
              </p>
            </motion.div>
          )}

          {activeTab === 3 && (
            <motion.div
              key="ethics"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.4 }}
              className="max-w-3xl mx-auto"
            >
              <h3 className="text-xl font-bold text-white mb-3 text-center">Ethics &amp; Operational Standards</h3>
              <p className="text-slate-400 text-sm text-center mb-8">
                These aren't aspirations — they're the baseline standards we operate from, every project.
              </p>
              <div className="space-y-4">
                {ETHICAL_STANDARDS.map((standard, i) => (
                  <motion.div
                    key={standard}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.09 }}
                    className="flex items-start gap-3 bg-slate-800/50 border border-slate-700/40 rounded-xl p-4"
                  >
                    <ShieldCheck size={18} className="text-teal-400 flex-shrink-0 mt-0.5" />
                    <p className="text-slate-300 text-sm leading-relaxed">{standard}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
