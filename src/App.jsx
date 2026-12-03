import React, { useState } from "react";
import { MotionConfig } from "framer-motion";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ProblemSection from "./components/ProblemSection";
import PackagesSection from "./components/PackagesSection";
// import MaintenanceSection from "./components/MaintenanceSection";
// import ProcessSection from "./components/ProcessSection";
// import BusinessProfileSection from "./components/BusinessProfileSection";
import FaqAndContactSection from "./components/FaqAndContactSection";
import Footer from "./components/Footer";
import BookCallModal from "./components/BookCallModal";

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);

  const openModal = () => setModalOpen(true);
  const closeModal = () => setModalOpen(false);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen font-sans text-slate-900 bg-white">
        <Navbar onBookCall={openModal} />
        <main>
          <Hero onBookCall={openModal} />
          <ProblemSection />
          <PackagesSection onBookCall={openModal} />
          {/* <MaintenanceSection onBookCall={openModal} /> */}
          {/* <ProcessSection onBookCall={openModal} /> */}
          {/* <BusinessProfileSection /> */}
          <FaqAndContactSection onBookCall={openModal} />
        </main>
        <Footer />
        <BookCallModal open={modalOpen} onClose={closeModal} />
      </div>
    </MotionConfig>
  );
}
