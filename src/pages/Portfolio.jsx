import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import MacWindow from "../components/MacWindow";

export default function Portfolio() {
  const works = [
    { img: "../assets/logo1.png", title: "Logo 1 – Brand Concept" },
    { img: "../assets/logo3.png", title: "Logo 3 – Visual Identity" },
    { img: "../assets/3 Coffee Cup Mockups.png", title: "Coffee Cup Mockups" },
    { img: "../assets/Mockup2.png", title: "Mockup Layout" },
    { img: "../assets/Névjegy mockup1.png", title: "Business Card Mockup 2" },
    { img: "../assets/sticker box.png", title: "Sticker Box Packaging" },
    { img: "../assets/businesss card.png", title: "Business Card Mockup" },
    { img: "../assets/Top View - Paper Bag Mockup.png", title: "Paper Bag Mockup" },
  ];

  const [activeIndex, setActiveIndex] = useState(null);
  const closeLightbox = () => setActiveIndex(null);

  return (
    <div className="min-h-screen bg-[linear-gradient(180deg,#fff0f3_0%,#ffeef5_100%)] p-10 font-sans">
      {/* Menü sáv */}
      <div className="flex justify-between items-center text-sm text-neutral-600 mb-8 px-4">
        <div className="flex gap-5">
          <button className="hover:text-pink-600 transition">Finder</button>
          <button className="hover:text-pink-600 transition">Edit</button>
          <button className="hover:text-pink-600 transition">View</button>
          <button className="hover:text-pink-600 transition">Window</button>
          <button className="hover:text-pink-600 transition">Help</button>
        </div>
        <div className="flex gap-3 items-center text-neutral-500">
          <span>📶</span>
          <span>🔊</span>
          <span>🔋 97%</span>
          <span>🕓 {new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</span>
          <span>⚙️</span>
        </div>
      </div>

      <header className="text-center mb-10">
        <h1 className="text-4xl font-serif text-neutral-800 tracking-tight">
          Pixelnation Creative Workspace 🍓
        </h1>
        <p className="text-neutral-500">My aesthetic design portfolio & projects</p>
      </header>

      {/* --- MacOS stílusú ablakok --- */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {works.map((w, i) => (
          <MacWindow key={i} title={w.title} onOpenLightbox={() => setActiveIndex(i)}>
            <img
              src={w.img}
              alt={w.title}
              className="w-full h-full object-cover"
            />
          </MacWindow>
        ))}
      </div>

      {/* --- Lightbox --- */}
      <AnimatePresence>
        {activeIndex !== null && (
          <motion.div
            className="fixed inset-0 z-[9999] bg-black/80 backdrop-blur-md flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={closeLightbox}
          >
            <motion.img
              key={works[activeIndex].img}
              src={works[activeIndex].img}
              alt={works[activeIndex].title}
              className="max-h-[90vh] max-w-[90vw] object-contain rounded-xl shadow-2xl"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.4 }}
              onClick={(e) => e.stopPropagation()}
            />
            <button
              onClick={closeLightbox}
              className="absolute top-10 right-12 text-white text-4xl font-light hover:text-pink-200 transition"
            >
              ✕
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
