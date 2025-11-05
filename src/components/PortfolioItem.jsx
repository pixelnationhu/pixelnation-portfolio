import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function PortfolioItem({ img, title }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* --- Kártyanézet --- */}
      <motion.div
        className="relative overflow-hidden rounded-xl shadow-md bg-white/70 backdrop-blur-sm cursor-pointer mb-6 border border-neutral-200/50"
        whileHover={{ scale: 1.02 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        onClick={() => setIsOpen(true)}
      >
        <img
          src={img}
          alt={title}
          className="w-full h-auto object-cover rounded-xl transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-black/20 opacity-0 hover:opacity-100 transition-opacity duration-300 flex items-center justify-center text-white text-sm font-medium">
          Click to view
        </div>
      </motion.div>

      {/* --- Fullscreen lightbox --- */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="overlay"
            className="fixed inset-0 z-[9999] bg-neutral-950/90 backdrop-blur-lg flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            {/* Kép container */}
            <motion.div
              key="image-container"
              className="relative w-full h-full flex items-center justify-center"
              initial={{ scale: 0.98, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.98, opacity: 0 }}
              transition={{ duration: 0.4, ease: 'easeInOut' }}
            >
              <img
                src={img}
                alt={title}
                className="max-h-[90vh] max-w-[90vw] object-contain rounded-xl shadow-2xl border border-white/20"
              />

              {/* Cím (opcionális) */}
              <p className="absolute bottom-10 text-white/90 font-serif text-lg tracking-tight bg-black/40 px-6 py-2 rounded-full shadow-lg backdrop-blur-sm">
                {title}
              </p>

              {/* ✕ Bezáró gomb */}
              <button
                onClick={() => setIsOpen(false)}
                className="absolute top-6 right-8 text-white/70 hover:text-white text-4xl font-light transition-all duration-300"
              >
                ✕
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
