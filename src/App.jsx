import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import ErrorBoundary from "./components/ui/ErrorBoundary";
import LoadingScreen from "./components/layout/LoadingScreen";
import ScrollProgress from "./components/layout/ScrollProgress";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import FloatingWhatsApp from "./components/layout/FloatingWhatsApp";
import BackToTop from "./components/layout/BackToTop";
import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import Services from "./components/sections/Services";
import FeaturedProjects from "./components/sections/FeaturedProjects";
import Gallery from "./components/sections/Gallery";
import Process from "./components/sections/Process";
import WhyChooseUs from "./components/sections/WhyChooseUs";
import Statistics from "./components/sections/Statistics";
import Testimonials from "./components/sections/Testimonials";
import InstagramGallery from "./components/sections/InstagramGallery";
import Contact from "./components/sections/Contact";

function AppContent() {
  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main id="main-content">
        <Hero />
        <About />
        <Services />
        <FeaturedProjects />
        <Gallery />
        <Process />
        <WhyChooseUs />
        <Statistics />
        <Testimonials />
        <InstagramGallery />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
      <BackToTop />
    </>
  );
}

export default function App() {
  const [loading, setLoading] = useState(true);

  return (
    <ErrorBoundary>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[300] focus:px-4 focus:py-2 focus:bg-gold focus:text-ink focus:text-sm"
      >
        Skip to content
      </a>

      <AnimatePresence mode="wait">
        {loading ? (
          <LoadingScreen key="loader" onComplete={() => setLoading(false)} />
        ) : (
          <motion.div
            key="app"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <AppContent />
          </motion.div>
        )}
      </AnimatePresence>
    </ErrorBoundary>
  );
}
