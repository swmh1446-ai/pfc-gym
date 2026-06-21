import { Dumbbell, Activity, UserCheck, Users, TrendingDown, Check } from "lucide-react";
import { motion } from "motion/react";
import { GYM_PROGRAMS } from "../data";

export default function Programs() {
  const getIcon = (name: string) => {
    switch (name) {
      case "Dumbbell":
        return <Dumbbell className="w-5 h-5 text-[#FF3E00]" />;
      case "Activity":
        return <Activity className="w-5 h-5 text-[#FF3E00]" />;
      case "UserCheck":
        return <UserCheck className="w-5 h-5 text-[#FF3E00]" />;
      case "Users":
        return <Users className="w-5 h-5 text-[#FF3E00]" />;
      case "TrendingDown":
        return <TrendingDown className="w-5 h-5 text-[#FF3E00]" />;
      default:
        return <Dumbbell className="w-5 h-5 text-[#FF3E00]" />;
    }
  };

  return (
    <section id="programs" className="py-24 bg-[#0C0C0C] border-t border-[#2A2A2A] relative scroll-mt-20">
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#FF3E00]/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-16">
          <div className="flex items-center space-x-2">
            <div className="h-6 w-1.5 bg-[#FF3E00]" />
            <span className="text-[#FF3E00] font-mono text-xs uppercase tracking-[0.2em] font-extrabold">
              OUR TARGET PROGRAMS
            </span>
          </div>
          <h2 className="text-4xl sm:text-6xl font-black text-white uppercase mt-4 tracking-tighter">
            CHOOSE YOUR <span className="stroke-text">BATTLEGROUND</span>
          </h2>
          <p className="text-zinc-500 text-sm sm:text-base max-w-xl mt-4 font-light">
            Engineered for pure physical growth, directed by verified training leads. Select your high-intensity focus.
          </p>
        </div>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {GYM_PROGRAMS.map((program, index) => (
            <motion.div
              key={program.id}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group bg-[#111111] border-2 border-[#2A2A2A] hover:border-[#FF3E00] rounded-none overflow-hidden transition-all duration-300 flex flex-col h-full"
            >
              {/* Image Header with Tagline Overlay */}
              <div className="relative h-48 overflow-hidden bg-zinc-950">
                <img
                  src={program.imageUrl}
                  alt={program.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-transparent to-transparent" />
                <span className="absolute bottom-4 left-4 bg-[#FF3E00] text-black text-[9px] font-mono uppercase font-black tracking-widest py-1 px-3">
                  {program.tagline}
                </span>
              </div>

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="p-2 bg-zinc-900 border border-[#2A2A2A] group-hover:border-[#FF3E00] transition-colors rounded-none">
                    {getIcon(program.iconName)}
                  </div>
                  <h3 className="text-xl font-black text-white uppercase group-hover:text-[#FF3E00] transition-colors tracking-tight leading-tight">
                    {program.title}
                  </h3>
                </div>
                <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed flex-1 font-light">
                  {program.description}
                </p>
                
                {/* List items */}
                <div className="mt-5 pt-5 border-t border-[#2A2A2A] flex items-center justify-between text-xs font-mono text-zinc-500 group-hover:text-zinc-400 transition-colors">
                  <span>UNISEX BATCHES Available</span>
                  <div className="flex items-center text-[#FF3E00]">
                    <Check className="w-4 h-4 mr-1 text-[#FF3E00]" />
                    <span className="font-bold">INCLUDED</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
