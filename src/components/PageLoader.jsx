import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShieldCheck } from "lucide-react";

const EASE = [0.22, 1, 0.36, 1];

export default function PageLoader() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: 1.03,
            transition: { duration: 0.45, ease: EASE },
          }}
          style={{ fontFamily: "'Figtree', sans-serif" }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#061830] via-[#092b4f] to-[#083b46] text-white"
        >
          {/* Ambient Glow Orbs */}
          <motion.div
            animate={{ scale: [1, 1.18, 1], opacity: [0.35, 0.55, 0.35] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute -top-28 -left-24 w-80 h-80 rounded-full bg-sky-500/25 blur-3xl"
          />
          <motion.div
            animate={{ scale: [1.1, 0.95, 1.1], opacity: [0.25, 0.45, 0.25] }}
            transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute -bottom-28 -right-24 w-80 h-80 rounded-full bg-teal-400/25 blur-3xl"
          />

          {/* Orbital Emblem */}
          <div className="relative flex items-center justify-center w-24 h-24 mb-7">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2.4, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 rounded-full border border-transparent border-t-sky-400 border-r-teal-300/70"
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 3.6, repeat: Infinity, ease: "linear" }}
              className="absolute inset-2.5 rounded-full border border-dashed border-sky-200/30"
            />
            <motion.div
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{ scale: [0.95, 1.05, 1], opacity: 1 }}
              transition={{ duration: 0.55, ease: EASE }}
              className="relative z-10 w-13 h-13 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center shadow-[0_0_30px_rgba(56,189,248,0.35)]"
            >
              <ShieldCheck className="w-7 h-7 text-sky-300" />
            </motion.div>
          </div>

          {/* Animated Brand Wordmark */}
          <motion.div
            initial={{ y: 12, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.45, delay: 0.1, ease: EASE }}
            className="text-xl sm:text-3xl font-extrabold tracking-[0.14em] uppercase"
          >
            SEC
            <span className="bg-gradient-to-r from-sky-300 via-cyan-200 to-teal-300 bg-clip-text text-transparent">
              MENTO
            </span>
          </motion.div>

          {/* Smooth Determinate-Feel Progress Track */}
          <div className="mt-6 w-52 h-1.5 rounded-full bg-white/10 overflow-hidden border border-white/10">
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: "0%" }}
              transition={{ duration: 1.05, ease: EASE }}
              className="h-full w-full bg-gradient-to-r from-sky-400 via-cyan-300 to-teal-300 rounded-full"
            />
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            className="mt-3.5 text-[11px] font-semibold tracking-[0.22em] uppercase text-sky-200/85"
          >
            Verifying workspace...
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
