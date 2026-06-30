import { motion } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";
import { company } from "../../data/company";

export default function FloatingWhatsApp() {
  return (
    <motion.a
      href={`https://wa.me/${company.whatsapp}?text=Hi%20Fab%20Interiors,%20I%20would%20like%20to%20book%20a%20consultation.`}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ delay: 2, type: "spring", stiffness: 200 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 bg-[#25D366] text-white rounded-full shadow-2xl shadow-[#25D366]/30"
      aria-label="Chat on WhatsApp"
    >
      <FaWhatsapp size={28} />
    </motion.a>
  );
}
