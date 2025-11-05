import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Share2,
  MoreHorizontal,
  Copy,
  ExternalLink,
  Download,
  Maximize2,
} from "lucide-react";

export default function MacWindow({ children, title, onOpenLightbox }) {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isShareOpen, setIsShareOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // ✅ A kép elem lekérése
  const getImageSrc = () => {
    const imgElement = document.querySelector(`img[alt="${title}"]`);
    return imgElement?.src || "";
  };

  // ✅ Copy Link (csak a kép linkjét)
  const handleCopyLink = () => {
    const link = getImageSrc();
    if (link) {
      navigator.clipboard.writeText(link);
      alert("📋 Image link copied!");
    }
    setIsShareOpen(false);
    setIsMenuOpen(false);
  };

  // ✅ Open image in new tab
  const handleOpenInNewTab = () => {
    const link = getImageSrc();
    if (link) window.open(link, "_blank");
    setIsShareOpen(false);
    setIsMenuOpen(false);
  };

  // ✅ Download image
  const handleDownload = () => {
    const link = getImageSrc();
    if (!link) return;
    const a = document.createElement("a");
    a.href = link;
    a.download = title || "image";
    a.click();
    setIsShareOpen(false);
    setIsMenuOpen(false);
  };

  // ✅ View Full (lightbox nyitás)
  const handleViewFull = () => {
    onOpenLightbox?.();
    setIsShareOpen(false);
    setIsMenuOpen(false);
  };

  return (
    <motion.div
      whileHover={{ y: -3 }}
      transition={{ duration: 0.3 }}
      className="relative bg-white/60 backdrop-blur-xl border border-white/70 rounded-2xl shadow-[0_8px_30px_rgba(0,0,0,0.08)] overflow-hidden"
    >
      {/* --- Böngészősáv --- */}
      <div className="flex items-center justify-between px-3 py-1.5 bg-white/80 border-b border-neutral-200">
        {/* Bal oldali pöttyök */}
        <div className="flex gap-2">
          <span className="w-3 h-3 bg-red-400 rounded-full cursor-pointer" />
          <span className="w-3 h-3 bg-yellow-400 rounded-full cursor-pointer" />
          <span className="w-3 h-3 bg-green-400 rounded-full cursor-pointer" />
          <span className="ml-3 text-xs text-neutral-500">{title}</span>
        </div>

        {/* Jobb oldali ikonok */}
        <div className="flex items-center gap-3 pr-1 text-neutral-500 relative">
          {/* Keresés */}
          <button
            onClick={() => {
              setIsSearchOpen(!isSearchOpen);
              setIsShareOpen(false);
              setIsMenuOpen(false);
            }}
            className="hover:text-neutral-800 transition"
          >
            <Search size={16} />
          </button>

          {/* Megosztás */}
          <button
            onClick={() => {
              setIsShareOpen(!isShareOpen);
              setIsMenuOpen(false);
              setIsSearchOpen(false);
            }}
            className="hover:text-neutral-800 transition"
          >
            <Share2 size={16} />
          </button>

          {/* Menü */}
          <button
            onClick={() => {
              setIsMenuOpen(!isMenuOpen);
              setIsShareOpen(false);
              setIsSearchOpen(false);
            }}
            className="hover:text-neutral-800 transition"
          >
            <MoreHorizontal size={16} />
          </button>

          {/* --- SHARE MENU --- */}
          <AnimatePresence>
            {isShareOpen && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="absolute right-0 top-7 bg-white border border-neutral-200 shadow-lg rounded-lg p-3 text-sm z-50"
              >
                <p className="mb-2 text-neutral-600 font-medium">
                  Share this image:
                </p>
                <button
                  onClick={handleCopyLink}
                  className="flex items-center gap-2 hover:text-pink-500 transition"
                >
                  <Copy size={14} /> Copy Link
                </button>
                <button
                  onClick={handleOpenInNewTab}
                  className="flex items-center gap-2 hover:text-pink-500 transition mt-2"
                >
                  <ExternalLink size={14} /> Open in new tab
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* --- EXTRA MENU --- */}
          <AnimatePresence>
            {isMenuOpen && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="absolute right-0 top-7 bg-white border border-neutral-200 shadow-lg rounded-lg p-3 text-sm z-50"
              >
                <button
                  onClick={handleDownload}
                  className="flex items-center gap-2 hover:text-pink-500 transition"
                >
                  <Download size={14} /> Download
                </button>
                <button
                  onClick={handleViewFull}
                  className="flex items-center gap-2 hover:text-pink-500 transition mt-2"
                >
                  <Maximize2 size={14} /> View Full
                </button>
                <button
                  onClick={handleOpenInNewTab}
                  className="flex items-center gap-2 hover:text-pink-500 transition mt-2"
                >
                  <ExternalLink size={14} /> Open in new tab
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* --- Tartalom (kép pontos illesztéssel) --- */}
      <div className="aspect-[4/3] overflow-hidden">{children}</div>
    </motion.div>
  );
}
