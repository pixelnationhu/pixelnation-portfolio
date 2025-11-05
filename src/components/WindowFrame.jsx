import { motion } from "framer-motion";

export default function WindowFrame({ children, title }) {
  return (
    <motion.div
      whileHover={{ scale: 1.0, y: -0 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="break-inside-avoid mb-6 inline-block w-full bg-white/70 backdrop-blur-md border border-neutral-200 rounded-2xl shadow-[0_8px_30px_rgba(0,0,0,0.05)] hover:shadow-[0_12px_40px_rgba(0,0,0,0.08)] transition-shadow"
    >
      <div className="flex items-center gap-2 px-3 py-1 bg-neutral-100 border-b border-neutral-200">
        <span className="w-3 h-3 bg-red-400 rounded-full" />
        <span className="w-3 h-3 bg-yellow-400 rounded-full" />
        <span className="w-3 h-3 bg-green-400 rounded-full" />
        <span className="ml-3 text-xs text-neutral-500">{title}</span>
      </div>
      <div className="p-3">
      
        {children}
      </div>
    </motion.div>
  );
}
