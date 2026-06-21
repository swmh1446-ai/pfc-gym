import { MouseEvent } from "react";
import { Phone, ArrowRight, Star, Heart, Flame, Shield } from "lucide-react";
import { motion } from "motion/react";
import { GYM_CONTACT_INFO } from "../data";

export default function Hero() {
  const scrollToEstimator = (e: MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    const element = document.querySelector("#estimator");
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-28 pb-16 bg-[#0C0C0C]">
      {/* Visual Background with subtle athletic gym grid overlay */}
      <div className="absolute inset-0 z-0">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-15"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&q=80&w=1920')`
          }}
        />
        {/* Deep modern radial & linear dark gradients to ensure readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0C0C0C] via-[#0C0C0C]/90 to-[#0C0C0C]/75" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0C0C0C] via-transparent to-[#0C0C0C]/40" />
        
        {/* Decorative Grid Mesh */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#2a2a2a40_1px,transparent_1px),linear-gradient(to_bottom,#2a2a2a40_1px,transparent_1px)] bg-[size:40px_40px]" />
      </div>

      {/* Massive floating letter in backdrop */}
      <div className="absolute -left-16 sm:-left-24 top-1/2 -translate-y-1/2 text-[18rem] sm:text-[32rem] md:text-[40rem] font-black text-[#151515] leading-none z-0 select-none pointer-events-none tracking-tighter">
        PFC
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-8">
          
          {/* Main Typography Column (7 Cols) */}
          <div className="lg:col-span-8 space-y-6">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center space-x-2 bg-[#1A1A1A] border border-[#2A2A2A] px-4.5 py-1.5"
            >
              <span className="h-2 w-2 rounded-full bg-[#FF3E00] animate-ping" />
              <span className="text-[10px] font-mono tracking-widest text-[#F5F5F5] uppercase font-bold">
                UNISEX FITNESS REVOLUTION
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
            >
              <h1 className="text-[65px] sm:text-[110px] md:text-[135px] font-black leading-[0.82] tracking-tighter uppercase select-none">
                DOMINATE<br />
                <span className="stroke-text">YOUR</span><br />
                LIMITS
              </h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.3 }}
              className="text-[#AAA] text-base sm:text-lg md:text-xl max-w-2xl leading-relaxed font-light"
            >
              Hyderabad's premier unisex fitness destination. High-intensity training, premium plate-loaded strength equipment, and a local community built strictly on grit. Located on the <span className="text-white font-bold">2nd Floor, Zudio Building</span>.
            </motion.p>

            {/* Dynamic Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4"
            >
              <a
                href={`tel:${GYM_CONTACT_INFO.phone}`}
                className="bg-[#FF3E00] text-black font-display font-black text-sm uppercase italic tracking-tighter py-4.5 px-9 text-center hover:bg-white hover:text-black transition-all"
                id="hero-call-now"
              >
                Start Now: {GYM_CONTACT_INFO.phoneDisplay}
              </a>
              <button
                onClick={scrollToEstimator}
                className="bg-transparent text-[#F5F5F5] border-2 border-white/80 hover:border-[#FF3E00] hover:bg-[#FF3E00]/5 font-display font-black text-sm uppercase italic tracking-tighter py-4 px-8 text-center transition-all cursor-pointer"
                id="hero-view-prices"
              >
                Calculate Fees & Options
              </button>
            </motion.div>
          </div>

          {/* Stats and Rating Deck Column (4 Cols offset 1) */}
          <div className="lg:col-span-4 lg:col-start-9 space-y-8 lg:border-l lg:border-[#2A2A2A] lg:pl-10">
            {/* Live Counter Display */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="bg-[#111111]/90 border-2 border-[#2A2A2A] p-6 space-y-4"
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase tracking-widest text-[#888] font-mono">GOOGLE MAPS STATUS</span>
                <span className="text-[9px] bg-[#FF3E00]/10 text-[#FF3E00] border border-[#FF3E00]/30 font-bold px-2 py-0.5 uppercase tracking-wide">VERIFIED</span>
              </div>
              
              <div className="flex items-end gap-2">
                <p className="text-6xl sm:text-7xl font-black text-[#FF3E00] tracking-tighter leading-none select-none">
                  {GYM_CONTACT_INFO.averageRating}
                </p>
                <div className="pb-1">
                  <div className="flex text-amber-500 mb-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current text-[#FF3E00]" />
                    ))}
                  </div>
                  <p className="text-[10px] uppercase font-mono tracking-widest text-zinc-400">Average Score</p>
                </div>
              </div>

              <div className="border-t border-[#2A2A2A] pt-4 flex justify-between items-center text-zinc-300">
                <div>
                  <p className="text-2xl font-black text-white">{GYM_CONTACT_INFO.totalReviews}</p>
                  <p className="text-[9px] uppercase font-mono text-zinc-500">Google Reviews</p>
                </div>
                <div>
                  <p className="text-2xl font-black text-white">100%</p>
                  <p className="text-[9px] uppercase font-mono text-zinc-500">Unisex Welcoming</p>
                </div>
              </div>
            </motion.div>

            {/* Quick Micro Guidelines info badge */}
            <div className="space-y-4 text-[#888]">
              <span className="text-[10px] uppercase tracking-[0.25em] text-[#FF3E00] font-bold block">
                CAMPUS LANDMARKS
              </span>
              <p className="text-xs font-mono leading-relaxed uppercase">
                • 2ND FLOOR, ZUDIO BUILDING<br />
                • OPPOSITE METRO PILLAR 1456<br />
                • ANAND NAGAR COLONY, NEW MALAKPET
              </p>
            </div>
          </div>

        </div>
      </div>

      {/* Hero Bottom Slope */}
      <div className="absolute bottom-0 left-0 right-0 h-10 bg-gradient-to-t from-[#0C0C0C] to-transparent" />
    </section>
  );
}
