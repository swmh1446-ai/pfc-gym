import { Award, ShieldCheck, Trophy } from "lucide-react";
import { motion } from "motion/react";
import { GYM_TRAINERS } from "../data";

export default function Trainers() {
  return (
    <section id="trainers" className="py-24 bg-[#0C0C0C] scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mb-16 text-left">
          <div className="flex items-center space-x-2">
            <div className="h-6 w-1.5 bg-[#FF3E00]" />
            <span className="text-[#FF3E00] font-mono text-xs uppercase tracking-[0.2em] font-extrabold">
              EXPERTISE COMMITTED
            </span>
          </div>
          <h2 className="text-4xl sm:text-6xl font-black text-white uppercase mt-4 tracking-tighter">
            ELITE <span className="stroke-text">COACHES</span>
          </h2>
          <p className="text-zinc-500 text-sm sm:text-base max-w-xl mt-4 font-light">
            Instructors certified in muscle hypertrophy, corrective exercise, and target weight loss protocols.
          </p>
        </div>

        {/* Coaches Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {GYM_TRAINERS.map((trainer, index) => (
            <motion.div
              key={trainer.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-[#111111] border-2 border-[#2A2A2A] hover:border-[#FF3E00] rounded-none overflow-hidden transition-all group flex flex-col sm:flex-row h-full"
            >
              {/* Picture Frame */}
              <div className="sm:w-1/2 h-64 sm:h-auto overflow-hidden relative bg-zinc-950">
                <img
                  src={trainer.imageUrl}
                  alt={trainer.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t sm:bg-gradient-to-r from-zinc-950 via-zinc-950/45 to-transparent" />
                <div className="absolute bottom-4 left-4 sm:hidden">
                  <span className="text-[9px] font-mono text-[#FF3E00] uppercase tracking-widest bg-zinc-900/90 px-2 py-1 rounded-none border border-[#2A2A2A]">
                    {trainer.role}
                  </span>
                </div>
              </div>

              {/* Coach details */}
              <div className="p-6 sm:w-1/2 flex flex-col justify-between text-left">
                <div>
                  <div className="hidden sm:block">
                    <span className="text-[10px] font-mono text-[#FF3E00] uppercase tracking-[0.15em] font-bold">
                      {trainer.role}
                    </span>
                  </div>
                  
                  <h3 className="text-xl sm:text-2xl font-black text-white uppercase tracking-tight mt-1.5 mb-2 leading-none">
                    {trainer.name}
                  </h3>
                  
                  <span className="text-xs text-zinc-500 block mb-4 italic font-bold">
                    Speciality: {trainer.specialty}
                  </span>

                  <div className="border-t border-[#2A2A2A] pt-4">
                    <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider block mb-2.5 font-bold">Credentials</span>
                    <div className="space-y-2">
                      {trainer.certifications.map((cert) => (
                        <div key={cert} className="flex items-center text-xs text-zinc-300">
                          <Award className="w-3.5 h-3.5 text-[#FF3E00] mr-2 shrink-0" />
                          <span>{cert}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-[#2A2A2A] flex items-center text-xs font-mono text-zinc-500">
                  <Trophy className="w-4 h-4 text-[#FF3E00] mr-2" />
                  <span>ELITE TRANSFORMATION TEAM</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
