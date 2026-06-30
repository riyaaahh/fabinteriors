import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";

export default function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const completedRef = useRef(false);

  const finish = () => {
    if (completedRef.current) return;
    completedRef.current = true;
    onComplete();
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(interval);
          setTimeout(finish, 200);
          return 100;
        }
        return p + 5;
      });
    }, 20);
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div
      key="loader"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-ink"
    >
      <div className="text-center">
        <h1 className="font-display text-5xl md:text-7xl font-light text-cream tracking-wider">
          Fab
        </h1>
        <p className="font-display text-sm md:text-base text-gold tracking-[0.5em] uppercase mt-2">
          Interiors
        </p>
      </div>

      <div className="mt-12 w-48 h-px bg-white/10 relative overflow-hidden">
        <div
          className="absolute inset-y-0 left-0 bg-gold transition-all duration-200"
          style={{ width: `${progress}%` }}
        />
      </div>

      <button
        type="button"
        onClick={finish}
        className="mt-8 text-cream/30 text-xs tracking-widest uppercase hover:text-gold transition-colors"
      >
        Skip
      </button>
    </motion.div>
  );
}
