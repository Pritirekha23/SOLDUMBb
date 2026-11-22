import React from "react";
import { motion } from "framer-motion";
import FAQAccordion from "./FAQAccordion";
import ContactForm from "./ContactForm";
import { PhoneCall, MessageCircle } from "lucide-react";

export default function FaqAndContactSection({ onBookCall }) {
  return (
    <section id="faq" className="py-20 md:py-28 bg-slate-50 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-white via-slate-50 to-teal-50/30 pointer-events-none" />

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
            FAQ &amp; Discovery Call
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4 text-balance">
            Questions Answered,{" "}
            <span className="text-teal-600">Conversation Started</span>
          </h2>
          <p className="text-slate-500 text-base">
            Common questions from clinic owners — answered honestly. Then tell us about your clinic below.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left: FAQ */}
          <div>
            <motion.h3
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2"
            >
              <MessageCircle size={20} className="text-teal-500" />
              Frequently Asked Questions
            </motion.h3>
            <FAQAccordion />
          </div>

          {/* Right: Contact form */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.6 }}
          >
            <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-7 md:p-9 sticky top-24">
              {/* Form header */}
              <div className="flex items-start gap-3 mb-6">
                <div className="w-11 h-11 rounded-xl bg-teal-50 flex items-center justify-center flex-shrink-0">
                  <PhoneCall size={20} className="text-teal-600" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-lg leading-tight">
                    Book Your Free Discovery Call
                  </h3>
                  <p className="text-slate-500 text-sm mt-0.5">
                    15–20 minutes. No pitch, no pressure. Just a conversation.
                  </p>
                </div>
              </div>

              <ContactForm />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
