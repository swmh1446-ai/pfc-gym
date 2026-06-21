import { useState, useEffect } from "react";
import { Calculator, Check, ArrowRight, Sparkles, MessageCircleCode } from "lucide-react";
import { motion } from "motion/react";
import { GYM_CONTACT_INFO } from "../data";

interface MembershipPlan {
  id: string;
  name: string;
  durationMonths: number;
  basePrice: number;
  monthlyEquivalent: number;
  popular: boolean;
  tagline: string;
}

export default function PriceEstimator() {
  const plans: MembershipPlan[] = [
    {
      id: "silver-1",
      name: "1 Month Starter",
      durationMonths: 1,
      basePrice: 1500,
      monthlyEquivalent: 1500,
      popular: false,
      tagline: "No commitment, pure training"
    },
    {
      id: "gold-3",
      name: "3 Months Trim",
      durationMonths: 3,
      basePrice: 3999,
      monthlyEquivalent: 1333,
      popular: true,
      tagline: "Build a solid routine & form"
    },
    {
      id: "platinum-6",
      name: "6 Months Shred",
      durationMonths: 6,
      basePrice: 6999,
      monthlyEquivalent: 1166,
      popular: false,
      tagline: "Serious lifestyle transformation"
    },
    {
      id: "lifetime-12",
      name: "12 Months Athletic-Elite",
      durationMonths: 12,
      basePrice: 11999,
      monthlyEquivalent: 1000,
      popular: false,
      tagline: "The absolute best value"
    }
  ];

  const [selectedPlanId, setSelectedPlanId] = useState<string>("gold-3");
  const [personalTrainer, setPersonalTrainer] = useState(false);
  const [dietPlan, setDietPlan] = useState(false);
  const [steamLocker, setSteamLocker] = useState(false);
  const [calculatedTotal, setCalculatedTotal] = useState(0);

  const selectedPlan = plans.find(p => p.id === selectedPlanId) || plans[1];

  // Recalculate price dynamically when options change
  useEffect(() => {
    let price = selectedPlan.basePrice;
    
    // Add-on fees are scaleable by membership duration months
    if (personalTrainer) {
      price += 2500 * selectedPlan.durationMonths; // 2500 per month
    }
    if (dietPlan) {
      price += 500 * selectedPlan.durationMonths; // 500 per month
    }
    if (steamLocker) {
      price += 300 * selectedPlan.durationMonths; // 300 per month
    }
    
    setCalculatedTotal(price);
  }, [selectedPlanId, personalTrainer, dietPlan, steamLocker]);

  // Construct WhatsApp enquiry message linking properties
  const getWhatsAppURL = () => {
    const spaceChar = "%20";
    const lineBreakChar = "%0A";
    
    const addOnsList: string[] = [];
    if (personalTrainer) addOnsList.push("Personal Trainer Coaching (₹2500/mo)");
    if (dietPlan) addOnsList.push("Diet & Nutrition Chart (₹500/mo)");
    if (steamLocker) addOnsList.push("Locker & Steam Access (₹300/mo)");

    const addOnsString = addOnsList.length > 0 
      ? addOnsList.map(a => `• ${a}`).join(lineBreakChar)
      : "• None (General Gym Membership)";

    const msg = `Hello PFC Unisex Gym Malakpet,${lineBreakChar}${lineBreakChar}I have customized a membership plan using your dynamic fee estimator and would love to check availability to join!${lineBreakChar}${lineBreakChar}📋 My Selected Package:${lineBreakChar}Plan Name: ${selectedPlan.name}${lineBreakChar}Duration: ${selectedPlan.durationMonths} Month(s)${lineBreakChar}Estimated Total: ₹${calculatedTotal.toLocaleString("en-IN")}${lineBreakChar}${lineBreakChar}➕ My Add-ons:${lineBreakChar}${addOnsString}${lineBreakChar}${lineBreakChar}Please guide me with the immediate registration hours and slot booking!`;
    
    return `https://wa.me/917416769922?text=${encodeURIComponent(msg)}`;
  };

  return (
    <section id="estimator" className="py-24 bg-[#0C0C0C] scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mb-16">
          <div className="flex items-center space-x-2">
            <div className="h-6 w-1.5 bg-[#FF3E00]" />
            <span className="text-[#FF3E00] font-mono text-xs uppercase tracking-[0.2em] font-extrabold">
              FEE ESTIMATOR
            </span>
          </div>
          <h2 className="text-4xl sm:text-6xl font-black text-white uppercase mt-4 tracking-tighter">
            ESTIMATE <span className="stroke-text">YOUR FEES</span>
          </h2>
          <p className="text-zinc-500 text-sm sm:text-base max-w-xl mt-4 font-light">
            Zero hidden charges. Customize your duration and choose real physical add-ons to simulate your final bill.
          </p>
        </div>

        {/* Dynamic Calculator Box */}
        <div className="bg-[#111111] border-2 border-[#2A2A2A] rounded-none p-6 sm:p-10 lg:p-12 max-w-5xl mx-auto shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            
            {/* Column 1 - Plan Selections (7 Columns) */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center space-x-2 text-white mb-2">
                <Calculator className="w-4 h-4 text-[#FF3E00]" />
                <h3 className="font-display font-black text-sm uppercase tracking-wider">1. Select Membership Duration</h3>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {plans.map((plan) => (
                  <button
                    key={plan.id}
                    onClick={() => setSelectedPlanId(plan.id)}
                    className={`relative p-5 rounded-none flex flex-col justify-between text-left transition-all cursor-pointer border-2 ${
                      selectedPlanId === plan.id
                        ? "bg-[#161616] border-[#FF3E00] text-white"
                        : "bg-transparent border-[#2A2A2A] text-zinc-400 hover:border-[#FF3E00]"
                    }`}
                  >
                    {plan.popular && (
                      <span className="absolute -top-3 right-4 bg-[#FF3E00] text-black text-[9px] font-display font-black uppercase px-2.5 py-1">
                        Most Popular
                      </span>
                    )}
                    
                    <div>
                      <h4 className="font-black text-sm sm:text-base uppercase tracking-tight text-zinc-100">{plan.name}</h4>
                      <p className="text-[10px] text-zinc-500 mt-1 uppercase font-mono">{plan.tagline}</p>
                    </div>

                    <div className="mt-4 pt-4 border-t border-[#2A2A2A] flex items-baseline justify-between w-full">
                      <span className="text-[10px] font-mono uppercase text-zinc-500">Rate</span>
                      <div className="text-right">
                        <span className="text-lg sm:text-xl font-display font-black text-white">₹{plan.basePrice.toLocaleString("en-IN")}</span>
                        <span className="text-[9px] text-zinc-500 block font-mono">~₹{plan.monthlyEquivalent}/mo</span>
                      </div>
                    </div>
                  </button>
                ))}
              </div>

              {/* Column 1 Pt 2: Addon Toggles */}
              <div className="pt-6 border-t border-[#2A2A2A] space-y-4">
                <h3 className="font-display font-black text-sm text-white uppercase tracking-wider">2. Choose Custom Add-ons</h3>
                
                <div className="space-y-3">
                  {/* Personal Coaching */}
                  <div 
                    onClick={() => setPersonalTrainer(!personalTrainer)}
                    className={`p-4 rounded-none border-2 flex items-center justify-between cursor-pointer transition-all ${
                      personalTrainer
                        ? "bg-[#1A1A1A] border-[#FF3E00] text-white"
                        : "bg-transparent border-[#2A2A2A] text-zinc-400 hover:border-zinc-500"
                    }`}
                  >
                    <div className="flex items-start space-x-3 pr-4">
                      <div className={`mt-0.5 p-1 rounded-none ${personalTrainer ? 'bg-[#FF3E00] text-black' : 'bg-[#2A2A2A] text-zinc-600'}`}>
                        <Check className="w-3.5 h-3.5 stroke-[3px]" />
                      </div>
                      <div>
                        <span className="font-black text-xs sm:text-sm text-zinc-200 block uppercase tracking-tight">1-on-1 Certified Personal Trainer</span>
                        <span className="text-2xs sm:text-xs text-zinc-500">Custom timing schedules, core form correction & progress tracking.</span>
                      </div>
                    </div>
                    <span className="font-display font-extrabold text-xs sm:text-sm text-[#FF3E00] shrink-0">
                      +₹2,500<span className="text-[10px] text-zinc-500 font-normal">/mo</span>
                    </span>
                  </div>

                  {/* Nutrition Diet Plan */}
                  <div 
                    onClick={() => setDietPlan(!dietPlan)}
                    className={`p-4 rounded-none border-2 flex items-center justify-between cursor-pointer transition-all ${
                      dietPlan
                        ? "bg-[#1A1A1A] border-[#FF3E00] text-white"
                        : "bg-transparent border-[#2A2A2A] text-zinc-400 hover:border-zinc-500"
                    }`}
                  >
                    <div className="flex items-start space-x-3 pr-4">
                      <div className={`mt-0.5 p-1 rounded-none ${dietPlan ? 'bg-[#FF3E00] text-black' : 'bg-[#2A2A2A] text-zinc-600'}`}>
                        <Check className="w-3.5 h-3.5 stroke-[3px]" />
                      </div>
                      <div>
                        <span className="font-black text-xs sm:text-sm text-zinc-200 block uppercase tracking-tight">Diet & Target Nutrition Schedule</span>
                        <span className="text-2xs sm:text-xs text-zinc-500">Caloric intake goals, macronutrient splits, and regular reviews.</span>
                      </div>
                    </div>
                    <span className="font-display font-extrabold text-xs sm:text-sm text-[#FF3E00] shrink-0">
                      +₹500<span className="text-[10px] text-zinc-500 font-normal">/mo</span>
                    </span>
                  </div>

                  {/* Steam Room / Locker */}
                  <div 
                    onClick={() => setSteamLocker(!steamLocker)}
                    className={`p-4 rounded-none border-2 flex items-center justify-between cursor-pointer transition-all ${
                      steamLocker
                        ? "bg-[#1A1A1A] border-[#FF3E00] text-white"
                        : "bg-transparent border-[#2A2A2A] text-zinc-400 hover:border-zinc-500"
                    }`}
                  >
                    <div className="flex items-start space-x-3 pr-4">
                      <div className={`mt-0.5 p-1 rounded-none ${steamLocker ? 'bg-[#FF3E00] text-black' : 'bg-[#2A2A2A] text-zinc-600'}`}>
                        <Check className="w-3.5 h-3.5 stroke-[3px]" />
                      </div>
                      <div>
                        <span className="font-black text-xs sm:text-sm text-zinc-200 block uppercase tracking-tight">Lock & Key Storage & Steam Access</span>
                        <span className="text-2xs sm:text-xs text-zinc-500">Private safe storage with periodic relaxing steam room visits.</span>
                      </div>
                    </div>
                    <span className="font-display font-extrabold text-xs sm:text-sm text-[#FF3E00] shrink-0">
                      +₹300<span className="text-[10px] text-zinc-500 font-normal">/mo</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Column 2 - Living Calculations & CTA (5 Columns) */}
            <div className="lg:col-span-5 flex flex-col justify-between bg-black border-2 border-[#2A2A2A] p-6 sm:p-8 rounded-none">
              <div>
                <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest block mb-1">Workout Statement</span>
                <h4 className="font-display font-black text-base text-white uppercase tracking-wider border-b border-[#2A2A2A] pb-4 mb-4">Investment Summary</h4>
                
                {/* Cost breakup list */}
                <div className="space-y-3.5 text-xs">
                  <div className="flex justify-between items-center text-zinc-400 uppercase font-mono">
                    <span>Base Duration ({selectedPlan.durationMonths} Months)</span>
                    <span className="text-white font-bold">₹{selectedPlan.basePrice.toLocaleString("en-IN")}</span>
                  </div>
                  
                  {personalTrainer && (
                    <div className="flex justify-between items-center text-zinc-400 uppercase font-mono">
                      <span>Personal Trainer Addon</span>
                      <span className="text-[#FF3E00] font-bold">+₹{(2500 * selectedPlan.durationMonths).toLocaleString("en-IN")}</span>
                    </div>
                  )}

                  {dietPlan && (
                    <div className="flex justify-between items-center text-zinc-400 uppercase font-mono">
                      <span>Nutrition Schedule</span>
                      <span className="text-[#FF3E00] font-bold">+₹{(500 * selectedPlan.durationMonths).toLocaleString("en-IN")}</span>
                    </div>
                  )}

                  {steamLocker && (
                    <div className="flex justify-between items-center text-zinc-400 uppercase font-mono">
                      <span>Locker & Steam Cabin</span>
                      <span className="text-[#FF3E00] font-bold">+₹{(300 * selectedPlan.durationMonths).toLocaleString("en-IN")}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Real time Price Counter and direct action */}
              <div className="mt-8 pt-6 border-t border-[#2A2A2A]">
                <div className="flex items-baseline justify-between mb-6">
                  <span className="text-2xs uppercase font-mono text-zinc-400 font-black">Estimated Value:</span>
                  <div className="text-right">
                    <motion.span
                      layout
                      key={calculatedTotal}
                      className="text-4xl sm:text-5xl font-display font-black text-[#FF3E00] block tracking-tighter"
                    >
                      ₹{calculatedTotal.toLocaleString("en-IN")}
                    </motion.span>
                    <span className="text-[10px] uppercase font-mono text-zinc-500 block">Total for {selectedPlan.durationMonths} Months</span>
                  </div>
                </div>

                <a
                  href={getWhatsAppURL()}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full flex items-center justify-center space-x-2 bg-[#FF3E00] hover:bg-white text-black font-display font-black py-4.5 px-6 rounded-none transition-all text-xs uppercase italic tracking-widest"
                  id="estimator-whatsapp-inquiry"
                >
                  <MessageCircleCode className="w-4 h-4 fill-current" />
                  <span>Request Custom Plan</span>
                  <ArrowRight className="w-3.5 h-3.5 ml-1 stroke-[3px]" />
                </a>

                <p className="text-[10px] font-mono text-zinc-500 text-center mt-3 uppercase tracking-tight leading-relaxed">
                  Bypasses backend setup. Instantly directs you to the certified PFC Malakpet team via WhatsApp.
                </p>
              </div>

            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
