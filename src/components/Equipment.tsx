import { useState } from "react";
import { Dumbbell, ShieldCheck, Zap, Layers } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { GYM_EQUIPMENT } from "../data";

export default function Equipment() {
  const [activeTab, setActiveTab] = useState<"All" | "Strength" | "Cardio" | "Free Weights">("All");

  const tabs = ["All", "Strength", "Cardio", "Free Weights"] as const;

  const filteredEquipment = activeTab === "All" 
    ? GYM_EQUIPMENT 
    : GYM_EQUIPMENT.filter(item => item.category === activeTab);

  return (
    <section id="equipment" className="py-24 bg-[#0A0A0A] border-t border-b border-[#2A2A2A] scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mb-16">
          <div className="flex items-center space-x-2">
            <div className="h-6 w-1.5 bg-[#FF3E00]" />
            <span className="text-[#FF3E00] font-mono text-xs uppercase tracking-[0.2em] font-extrabold">
              COMMERCIAL MECHANICS
            </span>
          </div>
          <h2 className="text-4xl sm:text-6xl font-black text-white uppercase mt-4 tracking-tighter">
            ELITE <span className="stroke-text">HARDWARE</span>
          </h2>
          <p className="text-zinc-500 text-sm sm:text-base max-w-xl mt-4 font-light">
            Train with specialized mechanical gear calibrated for high movement precision and maximum peak load.
          </p>
        </div>

        {/* Tab Controls */}
        <div className="flex flex-wrap justify-start gap-2 mb-12">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-3 rounded-none text-xs font-display font-black uppercase tracking-widest transition-all cursor-pointer ${
                activeTab === tab
                  ? "bg-[#FF3E00] text-black"
                  : "bg-[#111111] text-zinc-400 border border-[#2A2A2A] hover:text-white hover:border-[#FF3E00]"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Grid Display */}
        <motion.div 
          layout 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredEquipment.map((item, idx) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                key={item.name}
                className="bg-[#111111] border-2 border-[#2A2A2A] hover:border-[#FF3E00] p-6 rounded-none flex flex-col justify-between transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[9px] font-mono uppercase bg-[#1A1A1A] border border-[#2A2A2A] text-zinc-300 px-2 py-1 font-bold">
                      {item.category}
                    </span>
                    <Layers className="w-4 h-4 text-[#FF3E00]/50" />
                  </div>
                  
                  <h3 className="text-lg sm:text-xl font-black text-white uppercase mb-2 tracking-tight">
                    {item.name}
                  </h3>
                  
                  <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed mb-6 font-light">
                    {item.description}
                  </p>
                </div>

                <div className="border-t border-[#2A2A2A] pt-4">
                  <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider block mb-2 font-bold select-none">MECHANICAL UTILITIES</span>
                  <ul className="space-y-1.5">
                    {item.features.map((feature, fIdx) => (
                      <li key={fIdx} className="flex items-start text-xs text-zinc-300">
                        <ShieldCheck className="w-4 h-4 text-[#FF3E00] mr-2 shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
