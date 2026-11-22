import React from "react";
import { motion } from "framer-motion";
import { NAV_LINKS } from "../data";
import { MapPin, Mail, Shield } from "lucide-react";

const SoldumbLogo = () => (
  <svg width="28" height="28" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="32" height="32" rx="8" fill="#0d9488" />
    <path d="M8 20 C8 20 10 24 16 24 C22 24 24 20 24 20" stroke="white" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
    <circle cx="12" cy="13" r="2.5" fill="white" />
    <circle cx="20" cy="13" r="2.5" fill="white" />
    <path d="M10 10 L10 8 C10 7 11 6 12 6 C13 6 14 7 14 8 L14 10" stroke="white" strokeWidth="1.8" strokeLinecap="round" fill="none"/>
    <path d="M18 10 L18 8 C18 7 19 6 20 6 C21 6 22 7 22 8 L22 10" stroke="white" strokeWidth="1.8" strokeLinecap="round" fill="none"/>
  </svg>
);

const QUICK_LINKS = [
  { label: "Problems We Solve", href: "#problems" },
  { label: "Packages & Pricing", href: "#packages" },
  { label: "How We Work", href: "#process" },
  { label: "Business Profile", href: "#business-profile" },
  { label: "FAQ & Contact", href: "#faq" },
];

export default function Footer() {
  const handleNav = (href) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-slate-900 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <SoldumbLogo />
              <span className="text-xl font-bold text-white tracking-tight">
                Sol<span className="text-teal-400">dumb</span>
              </span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed max-w-sm mb-4">
              Digital growth &amp; patient acquisition for dental clinics in Bengaluru, India. Building the online infrastructure that helps independent clinics be found, trusted, and contacted by patients.
            </p>
            <div className="flex items-center gap-2 text-slate-500 text-xs mb-2">
              <MapPin size={13} className="text-teal-500" />
              <span>Primarily serving Bengaluru, Karnataka, India</span>
            </div>
            <div className="flex items-center gap-2 text-slate-500 text-xs">
              <Shield size={13} className="text-teal-500" />
              <span>Ethical practices · Transparent pricing · You own your website</span>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-4">Quick Links</p>
            <ul className="space-y-2.5">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => handleNav(link.href)}
                    className="text-slate-400 hover:text-teal-400 text-sm transition-colors cursor-pointer text-left"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Focus areas */}
          <div>
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-4">We Help With</p>
            <ul className="space-y-2.5 text-sm text-slate-400">
              {[
                "Dental clinic websites",
                "Google Business Profile",
                "Local SEO setup",
                "WhatsApp enquiry flows",
                "Appointment request systems",
                "Doctor & treatment pages",
              ].map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <span className="w-1 h-1 rounded-full bg-teal-600 flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-slate-800 pt-8">
          {/* Disclaimer */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-slate-800/50 border border-slate-700/40 rounded-xl p-4 mb-6 text-xs text-slate-500 leading-relaxed"
          >
            <strong className="text-slate-400">Business Disclaimer:</strong> Soldumb is a digital solutions and web growth agency. We build websites, improve online visibility, and set up enquiry systems for healthcare clinics. We do not guarantee specific patient volumes, artificial search rankings, or medical outcomes. All revenue figures shown on this site are illustrative projections for planning purposes only and exclude expenses, taxes, payment delays, and delivery capacity. Services are subject to written agreement. Domain and hosting ownership always remains with the client.
          </motion.div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-600">
            <p>© {new Date().getFullYear()} Soldumb. All rights reserved. Bengaluru, India.</p>
            <p className="text-center sm:text-right">
              Built with care for independent healthcare clinics 🦷
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
