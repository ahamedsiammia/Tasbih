import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

const DHIKR_LIST = [
  { id: 0, latin: "Subhanallah", arabic: "سُبْحَانَ اللَّهِ", meaning: "Glory be to Allah", target: 33 },
  { id: 1, latin: "Alhamdulillah", arabic: "الْحَمْدُ لِلَّهِ", meaning: "All praise is due to Allah", target: 33 },
  { id: 2, latin: "Allahu Akbar", arabic: "اللَّهُ أَكْبَرُ", meaning: "Allah is the Greatest", target: 34 },
  { id: 3, latin: "La ilaha illallah", arabic: "لَا إِلَٰهَ إِلَّا اللَّهُ", meaning: "There is no god but Allah", target: 100 },
  { id: 4, latin: "Astaghfirullah", arabic: "أَسْتَغْفِرُ اللَّهَ", meaning: "I seek forgiveness from Allah", target: 100 },
];

export default function Tasbih() {
  const [selectedId, setSelectedId] = useState(0);
  const [counts, setCounts] = useState({});
  const [total, setTotal] = useState(0);

  const dhikr = DHIKR_LIST[selectedId];
  const count = counts[selectedId] || 0;
  const completed = count >= dhikr.target;

  const increment = useCallback(() => {
    if (completed) return;
    setCounts(prev => ({ ...prev, [selectedId]: (prev[selectedId] || 0) + 1 }));
    setTotal(prev => prev + 1);
  }, [selectedId, completed]);

  const reset = () => {
    setCounts(prev => ({ ...prev, [selectedId]: 0 }));
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 relative overflow-hidden
      bg-[#0f172a]">

      {/* Glow Background */}
      <div className="absolute w-[400px] h-[400px] bg-cyan-400/20 blur-3xl rounded-full top-10 right-10" />
      <div className="absolute w-[300px] h-[300px] bg-blue-400/20 blur-3xl rounded-full bottom-10 left-10" />

      {/* Header */}
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-3xl font-bold mb-6 text-cyan-300 tracking-wide"
      >
      Tasbih
      </motion.h1>

      {/* Selector */}
      <div className="flex flex-wrap gap-2 justify-center mb-6 max-w-md">
        {DHIKR_LIST.map(d => (
          <motion.button
            whileTap={{ scale: 0.9 }}
            key={d.id}
            onClick={() => setSelectedId(d.id)}
            className={`px-4 py-1 rounded-full text-sm backdrop-blur-md border transition-all duration-300
              ${selectedId === d.id
                ? "border-cyan-400 text-cyan-300 bg-cyan-400/10 shadow-lg"
                : "border-white/20 text-white/60 bg-white/5 hover:bg-white/10"}`}
          >
            {d.latin}
          </motion.button>
        ))}
      </div>

      {/* Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-white/10 backdrop-blur-2xl border border-white/20 rounded-3xl p-6 text-center max-w-md w-full shadow-2xl"
      >
        <p className="text-3xl text-cyan-200 mb-2" dir="rtl">{dhikr.arabic}</p>
        <p className="italic text-lg text-white">{dhikr.latin}</p>
        <p className="text-sm text-white/60">{dhikr.meaning}</p>
      </motion.div>

      {/* Counter */}
      <div className="mt-8 text-center">
        <motion.div
          key={count}
          initial={{ scale: 0.6, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 200 }}
          className={`text-5xl font-bold ${completed ? "text-cyan-300 drop-shadow-lg" : "text-white"}`}
        >
          {count}
        </motion.div>
        <p className="text-sm text-white/50">/ {dhikr.target}</p>
      </div>

      {/* Button */}
      <motion.button
        whileTap={{ scale: 0.85 }}
        whileHover={{ scale: 1.05 }}
        transition={{ type: "spring", stiffness: 300 }}
        onClick={increment}
        disabled={completed}
        className={`mt-6 w-32 h-32 rounded-full flex flex-col items-center justify-center text-3xl shadow-2xl relative overflow-hidden
          ${completed
            ? "bg-cyan-400/20 border border-cyan-300 text-cyan-300"
            : "bg-gradient-to-br from-cyan-400 to-blue-500 hover:from-cyan-500 hover:to-blue-600"}`}
      >
        <motion.div
          className="absolute inset-0 bg-white/10"
          animate={{ opacity: [0.1, 0.3, 0.1] }}
          transition={{ duration: 2, repeat: Infinity }}
        />

        📿
        <span className="text-xs mt-1">{completed ? "Done" : "Tap"}</span>
      </motion.button>

      {/* Completion */}
      <AnimatePresence>
        {completed && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ type: "spring" }}
            className="mt-4 px-5 py-1 rounded-full bg-cyan-400/20 border border-cyan-300 text-cyan-300 text-sm shadow-lg"
          >
            Mashallah! Completed 🌙
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer */}
      <div className="mt-8 flex items-center gap-4">
        <div className="text-center px-5 py-2 rounded-xl
          bg-white/10 backdrop-blur-xl border border-white/20
          shadow-[0_0_20px_rgba(34,211,238,0.25)]">
          <p className="text-xs text-cyan-200/70 tracking-wide">Total</p>
          <p className="text-2xl font-semibold text-cyan-300 drop-shadow-[0_0_8px_rgba(34,211,238,0.8)]">
            {total}
          </p>
        </div>

        <button
          onClick={reset}
          className="px-5 py-2 rounded-xl backdrop-blur-xl
            bg-white/10 border border-white/20 text-cyan-200
            shadow-[0_0_15px_rgba(34,211,238,0.2)]
            hover:bg-white/20 hover:text-white transition-all duration-300"
        >
          Reset
        </button>
      </div>

          {/* Creator Info */}
      <div className="mt-10 text-center">
        <p className="text-xs text-white/40">Created by</p>
        <p className="text-sm text-cyan-300 tracking-wide font-medium drop-shadow-[0_0_8px_rgba(34,211,238,0.6)]">
          Siam Ahamed
        </p>
      </div>

    </div>
  );
}
