import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  MapPin,
  Globe,
  ShieldCheck,
  MessageCircle,
  PhoneCall,
  ArrowRight,
  Star,
  Sparkles,
  Calendar,
  CheckCircle2,
  TrendingUp,
  Clock,
  ChevronRight,
  Zap,
} from "lucide-react";
import { JOURNEY_STEPS } from "../data";

const iconMap = {
  Search,
  MapPin,
  Globe,
  ShieldCheck,
  MessageCircle,
  PhoneCall,
};

function LiveClinicPreviewCard() {
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % JOURNEY_STEPS.length);
    }, 2800);
    return () => clearInterval(timer);
  }, []);

  const currentStep = JOURNEY_STEPS[activeStep];
  const StepIcon = iconMap[currentStep.icon];

  return (
    <div className="relative w-full max-w-lg mx-auto">
      {/* Decorative Glow Behind */}
      <div className="absolute -inset-1.5 bg-gradient-to-r from-teal-500/20 via-emerald-500/20 to-teal-400/20 rounded-3xl blur-xl opacity-75 group-hover:opacity-100 transition duration-1000"></div>

      {/* Main Glass Showcase Card */}
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ delay: 0.3, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="relative bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl border border-slate-100/80 p-6 md:p-7 overflow-hidden"
      >
        {/* Top Browser / App Mock Header */}
        <div className="flex items-center justify-between pb-4 mb-5 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-rose-400" />
            <div className="w-3 h-3 rounded-full bg-amber-400" />
            <div className="w-3 h-3 rounded-full bg-emerald-400" />
            <span className="ml-2 text-[11px] font-semibold text-slate-400 bg-slate-50 px-2.5 py-0.5 rounded-full border border-slate-100">
              clinicname.in • Bengaluru
            </span>
          </div>

          <div className="flex items-center gap-1.5 text-[11px] font-medium text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-100/60">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
            Live Flow
          </div>
        </div>

        {/* Live Patient Journey Header */}
        <div className="flex items-center justify-between mb-4">
          <div>
            <h4 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
              <Sparkles size={15} className="text-teal-600" />
              Patient Acquisition Journey
            </h4>
            <p className="text-xs text-slate-500 mt-0.5">
              How a local search converts into a confirmed chair visit
            </p>
          </div>
          <span className="text-xs font-bold text-teal-700 bg-teal-50 px-2.5 py-1 rounded-full border border-teal-100">
            Step {activeStep + 1} of {JOURNEY_STEPS.length}
          </span>
        </div>

        {/* Dynamic Progress Timeline Dots */}
        <div className="flex items-center gap-1.5 mb-6">
          {JOURNEY_STEPS.map((s, i) => (
            <button
              key={s.step}
              onClick={() => setActiveStep(i)}
              className="group flex-1 py-1 cursor-pointer focus:outline-none"
              aria-label={`Jump to step ${s.step}: ${s.label}`}
            >
              <div
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === activeStep
                    ? "bg-gradient-to-r from-teal-500 to-emerald-500 shadow-sm shadow-teal-500/30 scale-y-110"
                    : i < activeStep
                    ? "bg-teal-200"
                    : "bg-slate-100 group-hover:bg-slate-200"
                }`}
              />
            </button>
          ))}
        </div>

        {/* Featured Step Card with AnimatePresence */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="bg-gradient-to-br from-teal-50/70 via-slate-50/50 to-emerald-50/40 rounded-2xl p-4 md:p-5 border border-teal-100/60 mb-5 relative"
          >
            <div className="flex items-start gap-3.5">
              <div className="w-12 h-12 rounded-xl bg-teal-600 text-white flex items-center justify-center flex-shrink-0 shadow-md shadow-teal-600/20">
                <StepIcon size={22} />
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-teal-700">
                    Stage {currentStep.step}
                  </span>
                  <span className="text-[10px] text-slate-400 font-medium">Interactive Demo</span>
                </div>
                <h5 className="font-bold text-slate-900 text-base mt-0.5 leading-snug">
                  {currentStep.label}
                </h5>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                  {currentStep.detail}
                </p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Grid of all 6 stages for fast tapping */}
        <div className="grid grid-cols-3 gap-2 pt-3 border-t border-slate-100">
          {JOURNEY_STEPS.map((s, i) => {
            const ItemIcon = iconMap[s.icon];
            const isSelected = i === activeStep;
            return (
              <button
                key={s.step}
                onClick={() => setActiveStep(i)}
                className={`p-2.5 rounded-xl text-left transition-all cursor-pointer border ${
                  isSelected
                    ? "bg-teal-500/10 border-teal-300 text-teal-800 shadow-xs"
                    : "bg-slate-50/80 border-slate-100 text-slate-600 hover:bg-slate-100 hover:border-slate-200"
                }`}
              >
                <div className="flex items-center gap-1.5 mb-1">
                  <ItemIcon
                    size={14}
                    className={isSelected ? "text-teal-600" : "text-slate-400"}
                  />
                  <span className="text-[10px] font-bold">
                    0{s.step}
                  </span>
                </div>
                <p className="text-[11px] font-medium truncate leading-tight">
                  {s.label}
                </p>
              </button>
            );
          })}
        </div>

        {/* Floating Notification Pills Over the Card */}
        <div className="mt-4 pt-3.5 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
          <span className="flex items-center gap-1 text-slate-600 font-medium">
            <CheckCircle2 size={13} className="text-emerald-500" />
            Clear WhatsApp enquiries
          </span>
          <span className="flex items-center gap-1 text-slate-600 font-medium">
            <CheckCircle2 size={13} className="text-emerald-500" />
            No rank manipulation
          </span>
        </div>
      </motion.div>

      {/* Floating Badge 1: New Enquiry Alert */}
      <motion.div
        initial={{ opacity: 0, x: -20, y: 10 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ delay: 0.7, duration: 0.6 }}
        className="hidden sm:flex absolute -left-6 -bottom-5 bg-white/95 backdrop-blur-md border border-slate-100 rounded-2xl shadow-xl p-3 items-center gap-3 z-10 max-w-[220px]"
      >
        <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center flex-shrink-0">
          <MessageCircle size={18} />
        </div>
        <div>
          <p className="text-[11px] font-bold text-slate-900 leading-tight">New WhatsApp Lead</p>
          <p className="text-[10px] text-slate-500 truncate">"Root canal slot for Friday?"</p>
        </div>
      </motion.div>

      {/* Floating Badge 2: Google Review Rating */}
      <motion.div
        initial={{ opacity: 0, x: 20, y: -10 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ delay: 0.9, duration: 0.6 }}
        className="hidden sm:flex absolute -right-4 -top-5 bg-white/95 backdrop-blur-md border border-slate-100 rounded-2xl shadow-xl py-2 px-3.5 items-center gap-2 z-10"
      >
        <div className="flex text-amber-400">
          {[...Array(5)].map((_, idx) => (
            <Star key={idx} size={12} fill="currentColor" />
          ))}
        </div>
        <span className="text-[11px] font-bold text-slate-800">4.9 GBP Optimized</span>
      </motion.div>
    </div>
  );
}

export default function Hero({ onBookCall }) {
  const scrollToProblems = () => {
    document.querySelector("#problems")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToPackages = () => {
    document.querySelector("#packages")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-[92vh] flex flex-col justify-center overflow-hidden bg-gradient-to-b from-teal-50/60 via-slate-50/30 to-white pt-24 pb-16 md:pt-28 md:pb-20">
      {/* Dynamic Background Geometry & Glow */}
      <div
        className="absolute inset-0 opacity-[0.035] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(#0d9488 1.2px, transparent 1.2px)`,
          backgroundSize: "28px 28px",
        }}
      />
      <div className="absolute top-12 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-gradient-to-tr from-teal-300/20 via-emerald-200/20 to-teal-400/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-emerald-200/20 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column (7 cols): Copy & CTAs */}
          <div className="lg:col-span-7 max-w-2xl">
            {/* Eyebrow Pill */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 bg-white/90 backdrop-blur-sm border border-teal-200/80 text-teal-800 text-xs font-semibold px-3.5 py-1.5 rounded-full shadow-xs mb-5"
            >
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-600"></span>
              </span>
              <span className="tracking-wide">Bengaluru Dental &amp; Healthcare Digital Growth</span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.6 }}
              className="text-4xl sm:text-5xl lg:text-5xl xl:text-6xl font-black text-slate-900 tracking-tight leading-[1.12] mb-5"
            >
              Turn Local Dental Searches Into{" "}
              <span className="bg-gradient-to-r from-teal-600 via-teal-700 to-emerald-600 bg-clip-text text-transparent">
                Booked Patient Enquiries.
              </span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="text-base sm:text-lg text-slate-600 leading-relaxed mb-8"
            >
              Soldumb helps Bengaluru dental clinics build high-converting modern websites, optimize Google Business Profile visibility, and establish seamless WhatsApp appointment enquiry flows — so nearby patients find you, trust your doctors, and book with confidence.
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="flex flex-wrap items-center gap-3.5 mb-9"
            >
              <motion.button
                onClick={onBookCall}
                className="group relative flex items-center gap-2 bg-teal-600 hover:bg-teal-700 text-white font-semibold text-sm sm:text-base px-6 py-3.5 rounded-xl shadow-lg shadow-teal-600/25 hover:shadow-teal-600/40 transition-all cursor-pointer overflow-hidden"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Calendar size={17} />
                <span>Book 15-Min Call</span>
                <ArrowRight
                  size={16}
                  className="transition-transform group-hover:translate-x-1"
                />
              </motion.button>

              <motion.button
                onClick={scrollToPackages}
                className="flex items-center gap-2 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200/80 font-semibold text-sm sm:text-base px-5 py-3.5 rounded-xl shadow-xs transition-colors cursor-pointer"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <span>View Packages (from ₹15K)</span>
              </motion.button>

              <button
                onClick={scrollToProblems}
                className="text-xs sm:text-sm font-medium text-slate-500 hover:text-teal-700 underline underline-offset-4 px-2 py-1 transition-colors cursor-pointer"
              >
                Why clinics lose patients ➔
              </button>
            </motion.div>

            {/* Key Value Prop Highlights Strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.45, duration: 0.6 }}
              className="pt-6 border-t border-slate-200/70 grid grid-cols-3 gap-3 sm:gap-6 text-slate-600"
            >
              <div className="flex flex-col">
                <span className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                  100%
                </span>
                <span className="text-[11px] sm:text-xs text-slate-500 font-medium">
                  Client Domain &amp; Site Ownership
                </span>
              </div>

              <div className="flex flex-col border-l border-slate-200 pl-3 sm:pl-6">
                <span className="text-xl sm:text-2xl font-extrabold text-teal-700 tracking-tight">
                  50-30-20
                </span>
                <span className="text-[11px] sm:text-xs text-slate-500 font-medium">
                  Milestone-Based Transparent Pay
                </span>
              </div>

              <div className="flex flex-col border-l border-slate-200 pl-3 sm:pl-6">
                <span className="text-xl sm:text-2xl font-extrabold text-emerald-700 tracking-tight">
                  Zero
                </span>
                <span className="text-[11px] sm:text-xs text-slate-500 font-medium">
                  Fake Rankings or Vanity Claims
                </span>
              </div>
            </motion.div>
          </div>

          {/* Right Column (5 cols): Interactive Showcase Card */}
          <div className="lg:col-span-5 flex justify-center">
            <LiveClinicPreviewCard />
          </div>
        </div>
      </div>
    </section>
  );
}
