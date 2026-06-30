import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useCallback } from "react";

export default function Lightbox({ items, currentIndex, onClose, onNavigate }) {
  const item = items[currentIndex];

  const handleKey = useCallback(
    (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onNavigate(-1);
      if (e.key === "ArrowRight") onNavigate(1);
    },
    [onClose, onNavigate]
  );

  useEffect(() => {
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [handleKey]);

  if (!item) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/95 backdrop-blur-sm"
        onClick={onClose}
        role="dialog"
        aria-modal="true"
        aria-label="Media lightbox"
      >
        <button
          onClick={onClose}
          className="absolute top-6 right-6 z-10 p-2 text-cream/80 hover:text-cream transition-colors"
          aria-label="Close lightbox"
        >
          <X size={28} />
        </button>

        <button
          onClick={(e) => {
            e.stopPropagation();
            onNavigate(-1);
          }}
          className="absolute left-4 md:left-8 z-10 p-3 glass rounded-full text-cream hover:bg-white/20 transition-colors"
          aria-label="Previous"
        >
          <ChevronLeft size={24} />
        </button>

        <button
          onClick={(e) => {
            e.stopPropagation();
            onNavigate(1);
          }}
          className="absolute right-4 md:right-8 z-10 p-3 glass rounded-full text-cream hover:bg-white/20 transition-colors"
          aria-label="Next"
        >
          <ChevronRight size={24} />
        </button>

        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.3 }}
          className="max-w-[90vw] max-h-[85vh] flex flex-col items-center"
          onClick={(e) => e.stopPropagation()}
        >
          {item.type === "video" ? (
            <video
              src={item.src}
              controls
              autoPlay
              className="max-h-[75vh] max-w-full rounded-lg"
            />
          ) : (
            <img
              src={item.src}
              alt={item.alt || "Gallery image"}
              className="max-h-[75vh] max-w-full object-contain rounded-lg"
            />
          )}
          {item.caption && (
            <p className="mt-4 text-cream/70 text-sm text-center max-w-lg px-4">
              {item.caption}
            </p>
          )}
        </motion.div>

        <span className="absolute bottom-6 text-cream/50 text-sm">
          {currentIndex + 1} / {items.length}
        </span>
      </motion.div>
    </AnimatePresence>
  );
}
