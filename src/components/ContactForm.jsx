import React, { useState } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import {
  Send, CheckCircle, Loader, Phone, Mail, Globe, Building2, MessageSquare, User, AlertCircle
} from "lucide-react";

const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

const CLINIC_TYPES = [
  "Independent Dental Clinic",
  "Solo Dentist / Single Practitioner",
  "Multi-Speciality Dental Clinic",
  "Small Dental Hospital",
  "New Clinic (No Website Yet)",
  "Dermatology Clinic",
  "Physiotherapy Centre",
  "Eye Hospital",
  "Other Healthcare",
];

const PACKAGES_OPTS = [
  "Not Sure Yet — Help Me Decide",
  "Starter Website (₹15K–₹20K)",
  "Growth Website (₹30K–₹45K)",
  "Premium Digital Growth (₹60K–₹1L+)",
  "Monthly Maintenance Plan",
];

const INITIAL = {
  clinicName: "",
  contactName: "",
  phone: "",
  email: "",
  website: "",
  clinicType: "",
  package: "",
  message: "",
};

function FieldError({ message }) {
  if (!message) return null;
  return (
    <motion.p
      initial={{ opacity: 0, y: -4 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex items-center gap-1.5 text-red-500 text-xs mt-1"
    >
      <AlertCircle size={12} />
      {message}
    </motion.p>
  );
}

function FormField({ label, required, error, children }) {
  return (
    <div>
      <label className="block text-sm font-medium text-slate-700 mb-1.5">
        {label} {required && <span className="text-red-400">*</span>}
      </label>
      {children}
      <FieldError message={error} />
    </div>
  );
}

function inputClass(error) {
  return `w-full px-4 py-3 rounded-xl border text-sm text-slate-900 placeholder-slate-400 outline-none transition-all focus:ring-2 focus:ring-teal-500/30 focus:border-teal-400 ${
    error ? "border-red-300 bg-red-50/40" : "border-slate-200 bg-white hover:border-slate-300"
  }`;
}

export default function ContactForm() {
  const [form, setForm] = useState(INITIAL);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error

  const validate = () => {
    const e = {};
    if (!form.clinicName.trim()) e.clinicName = "Clinic name is required";
    if (!form.contactName.trim()) e.contactName = "Contact name is required";
    if (!form.phone.trim()) e.phone = "Phone / WhatsApp number is required";
    else if (!/^[+]?[\d\s\-()]{8,16}$/.test(form.phone.trim())) e.phone = "Enter a valid phone number";
    if (!form.email.trim()) e.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) e.email = "Enter a valid email address";
    if (!form.clinicType) e.clinicType = "Please select your clinic type";
    return e;
  };

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    setStatus("submitting");

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          clinic_name: form.clinicName,
          contact_name: form.contactName,
          owner_name: form.contactName,
          phone: form.phone,
          email: form.email,
          email_address: form.email,
          website: form.website || "Not provided",
          clinic_type: form.clinicType,
          package: form.package || "Not Sure Yet",
          message: form.message || "No additional details provided",
          time: new Intl.DateTimeFormat("en-IN", {
            dateStyle: "medium",
            timeStyle: "short",
          }).format(new Date()),
        },
        { publicKey: EMAILJS_PUBLIC_KEY }
      );
      setStatus("success");
    } catch (error) {
      console.error("EmailJS submission failed:", error);
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center justify-center text-center py-16 px-6"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 300, damping: 20, delay: 0.1 }}
          className="w-20 h-20 rounded-full bg-teal-100 flex items-center justify-center mb-6"
        >
          <CheckCircle size={40} className="text-teal-600" />
        </motion.div>
        <h3 className="text-2xl font-bold text-slate-900 mb-3">
          Enquiry Received! 🎉
        </h3>
        <p className="text-slate-500 text-base max-w-sm leading-relaxed mb-2">
          Thanks, <strong>{form.contactName}</strong>. We've noted your interest from{" "}
          <strong>{form.clinicName}</strong>.
        </p>
        <p className="text-slate-400 text-sm max-w-sm leading-relaxed">
          We'll review your details and reach out within 24–48 business hours to schedule your discovery call.
        </p>
        <motion.button
          onClick={() => { setForm(INITIAL); setStatus("idle"); }}
          className="mt-8 text-teal-600 text-sm font-medium hover:text-teal-800 underline underline-offset-2 cursor-pointer"
          whileHover={{ scale: 1.03 }}
        >
          Submit another enquiry
        </motion.button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="grid sm:grid-cols-2 gap-5">
        <FormField label="Clinic / Business Name" required error={errors.clinicName}>
          <div className="relative">
            <Building2 size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="e.g. Smile Care Dental"
              value={form.clinicName}
              onChange={(e) => handleChange("clinicName", e.target.value)}
              className={`${inputClass(errors.clinicName)} pl-10`}
            />
          </div>
        </FormField>

        <FormField label="Your Name" required error={errors.contactName}>
          <div className="relative">
            <User size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Dr. / Owner name"
              value={form.contactName}
              onChange={(e) => handleChange("contactName", e.target.value)}
              className={`${inputClass(errors.contactName)} pl-10`}
            />
          </div>
        </FormField>
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        <FormField label="Phone / WhatsApp" required error={errors.phone}>
          <div className="relative">
            <Phone size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="tel"
              placeholder="+91 98765 43210"
              value={form.phone}
              onChange={(e) => handleChange("phone", e.target.value)}
              className={`${inputClass(errors.phone)} pl-10`}
            />
          </div>
        </FormField>

        <FormField label="Email Address" required error={errors.email}>
          <div className="relative">
            <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="email"
              placeholder="you@yourclinic.com"
              value={form.email}
              onChange={(e) => handleChange("email", e.target.value)}
              className={`${inputClass(errors.email)} pl-10`}
            />
          </div>
        </FormField>
      </div>

      <FormField label="Current Website (if any)" error={errors.website}>
        <div className="relative">
          <Globe size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="url"
            placeholder="https://yourclinic.com (leave blank if none)"
            value={form.website}
            onChange={(e) => handleChange("website", e.target.value)}
            className={`${inputClass(errors.website)} pl-10`}
          />
        </div>
      </FormField>

      <div className="grid sm:grid-cols-2 gap-5">
        <FormField label="Clinic Type" required error={errors.clinicType}>
          <select
            value={form.clinicType}
            onChange={(e) => handleChange("clinicType", e.target.value)}
            className={`${inputClass(errors.clinicType)} appearance-none`}
          >
            <option value="">Select clinic type…</option>
            {CLINIC_TYPES.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </FormField>

        <FormField label="Package of Interest" error={errors.package}>
          <select
            value={form.package}
            onChange={(e) => handleChange("package", e.target.value)}
            className={`${inputClass(errors.package)} appearance-none`}
          >
            <option value="">Select a package…</option>
            {PACKAGES_OPTS.map((p) => (
              <option key={p} value={p}>{p}</option>
            ))}
          </select>
        </FormField>
      </div>

      <FormField label="Tell Us More" error={errors.message}>
        <div className="relative">
          <MessageSquare size={16} className="absolute left-3.5 top-3.5 text-slate-400" />
          <textarea
            rows={4}
            placeholder="Share any context about your clinic, current challenges, or questions…"
            value={form.message}
            onChange={(e) => handleChange("message", e.target.value)}
            className={`${inputClass(errors.message)} pl-10 resize-none`}
          />
        </div>
      </FormField>

      <motion.button
        type="submit"
        disabled={status === "submitting"}
        className="w-full flex items-center justify-center gap-2 bg-teal-600 hover:bg-teal-700 disabled:bg-teal-400 text-white font-semibold py-3.5 rounded-xl transition-colors cursor-pointer"
        whileHover={status !== "submitting" ? { scale: 1.02, boxShadow: "0 6px 24px rgba(13,148,136,0.35)" } : {}}
        whileTap={status !== "submitting" ? { scale: 0.98 } : {}}
      >
        {status === "submitting" ? (
          <>
            <Loader size={16} className="animate-spin" />
            Sending Enquiry…
          </>
        ) : (
          <>
            <Send size={16} />
            Send Discovery Enquiry
          </>
        )}
      </motion.button>

      {status === "error" && (
        <motion.p
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-center gap-1.5 text-red-500 text-xs text-center"
          role="alert"
        >
          <AlertCircle size={13} />
          We couldn&apos;t send your enquiry. Please try again or contact us directly.
        </motion.p>
      )}

      <p className="text-xs text-slate-400 text-center leading-relaxed">
        No spam, ever. Your details are used only to prepare for your discovery call.
      </p>
    </form>
  );
}
