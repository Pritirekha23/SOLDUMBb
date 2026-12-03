import React, { useEffect, useState } from "react";
import { MotionConfig, AnimatePresence, motion } from "framer-motion";
import { ArrowUp } from "lucide-react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ProblemSection from "./components/ProblemSection";
import PackagesSection from "./components/PackagesSection";
// import MaintenanceSection from "./components/MaintenanceSection";
import ProcessSection from "./components/ProcessSection";
// import BusinessProfileSection from "./components/BusinessProfileSection";
import FaqAndContactSection from "./components/FaqAndContactSection";
import Footer from "./components/Footer";
import BookCallModal from "./components/BookCallModal";

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  const openModal = () => setModalOpen(true);
  const closeModal = () => setModalOpen(false);

  useEffect(() => {
    const handleScroll = () => setShowBackToTop(window.scrollY > 400);
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const whatsappUrl =
    "https://wa.me/917682086693?text=" +
    encodeURIComponent("Hi Soldumb, I would like to discuss a website for my clinic.");

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen font-sans text-slate-900 bg-white">
        <Navbar onBookCall={openModal} />
        <main>
          <Hero onBookCall={openModal} />
          <ProblemSection />
          <PackagesSection onBookCall={openModal} />
          {/* <MaintenanceSection onBookCall={openModal} /> */}
          <ProcessSection onBookCall={openModal} />
          {/* <BusinessProfileSection /> */}
          <FaqAndContactSection onBookCall={openModal} />
        </main>
        <Footer />
        <BookCallModal open={modalOpen} onClose={closeModal} />
        <div className="fixed right-4 bottom-4 z-50 flex flex-col items-end gap-3 sm:right-6 sm:bottom-6">
          <AnimatePresence>
            {showBackToTop && (
              <motion.button
                initial={{ opacity: 0, scale: 0.8, y: 8 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.8, y: 8 }}
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-teal-400 bg-teal-600 text-white shadow-lg shadow-teal-600/30 transition-colors hover:bg-teal-700 cursor-pointer"
                aria-label="Scroll to top"
              >
                <ArrowUp size={21} />
              </motion.button>
            )}
          </AnimatePresence>

          <motion.a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-colors hover:bg-[#20BA5A] cursor-pointer"
            aria-label="Chat with Soldumb on WhatsApp"
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
          >
            <svg
              viewBox="0 0 24 24"
              width="27"
              height="27"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M12.04 2a9.83 9.83 0 0 0-8.52 14.72L2.1 21.9l5.32-1.39A9.93 9.93 0 1 0 12.04 2Zm0 17.98a8.08 8.08 0 0 1-4.12-1.13l-.3-.18-3.15.83.84-3.07-.19-.31A8.06 8.06 0 1 1 12.04 19.98Zm4.43-6.03c-.24-.12-1.44-.71-1.66-.79-.22-.08-.38-.12-.54.12-.16.24-.62.79-.76.95-.14.16-.28.18-.52.06-.24-.12-1.02-.38-1.94-1.2-.72-.64-1.2-1.43-1.34-1.67-.14-.24-.01-.37.11-.49.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.2-.47-.4-.4-.54-.41h-.46c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2 0 1.18.86 2.32.98 2.48.12.16 1.69 2.58 4.1 3.62.57.25 1.02.39 1.37.5.58.18 1.1.15 1.51.09.46-.07 1.44-.59 1.64-1.16.2-.57.2-1.06.14-1.16-.06-.1-.22-.16-.46-.28Z" />
            </svg>
          </motion.a>
        </div>
      </div>
    </MotionConfig>
  );
}
