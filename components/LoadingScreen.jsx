"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function LoadingScreen({ children }) {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1800);

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <AnimatePresence>
        {loading && (
          <motion.div
            className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#020617]"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
          >
            <motion.h1
              initial={{ scale: 0.8 }}
              animate={{ scale: [0.8, 1.05, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
              className="text-5xl font-black text-cyan-400"
            >
              &lt;RK /&gt;
            </motion.h1>

            <div className="mt-8 w-56 h-1 bg-gray-800 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-cyan-400"
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ duration: 1.8 }}
              />
            </div>

            <p className="mt-5 text-gray-400">
              Loading Portfolio...
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {!loading && children}
    </>
  );
}