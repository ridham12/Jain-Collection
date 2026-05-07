"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

export function CinematicLoader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (window.sessionStorage.getItem("jc-loader-seen")) {
      const frame = window.requestAnimationFrame(() => setVisible(false));
      return () => window.cancelAnimationFrame(frame);
    }

    const timer = window.setTimeout(() => {
      window.sessionStorage.setItem("jc-loader-seen", "true");
      setVisible(false);
    }, 1850);

    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          className="fixed inset-0 z-[90] grid place-items-center overflow-hidden bg-matte text-ivory"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: "-100%" }}
          transition={{ duration: 0.95, ease: [0.76, 0, 0.24, 1] }}
        >
          <motion.div
            className="absolute inset-x-0 top-1/2 h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent"
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: [0, 1, 0.45] }}
            transition={{ duration: 1.2, ease: [0.19, 1, 0.22, 1] }}
          />
          <div className="relative text-center">
            <motion.p
              className="eyebrow mb-5"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15 }}
            >
              Private Menswear Atelier
            </motion.p>
            <motion.div
              className="font-serif text-6xl leading-none text-champagne sm:text-8xl"
              initial={{ opacity: 0, filter: "blur(14px)", y: 18 }}
              animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
              transition={{ duration: 1, delay: 0.25, ease: [0.19, 1, 0.22, 1] }}
            >
              JC
            </motion.div>
            <motion.p
              className="mt-5 text-xs font-semibold uppercase tracking-[0.28em] text-ivory/55"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.75 }}
            >
              Jain Collections
            </motion.p>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
