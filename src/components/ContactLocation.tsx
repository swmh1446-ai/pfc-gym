import { useState, FormEvent } from "react";
import { Phone, MapPin, Clock, Send, Landmark, CheckCircle2, RotateCw } from "lucide-react";
import { motion } from "motion/react";
import { GYM_CONTACT_INFO } from "../data";

export default function ContactLocation() {
  const [name, setName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [enquiryType, setEnquiryType] = useState("General Gym Access");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [completed, setCompleted] = useState(false);

  const handleCallbackSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phoneNumber.trim()) return;

    setLoading(true);

    // Simulate callback scheduling registry
    setTimeout(() => {
      const pendingCalls = localStorage.getItem("pfc_gym_callbacks") || "[]";
      try {
        const parsed = JSON.parse(pendingCalls);
        parsed.push({
          id: Date.now(),
          name,
          phone: phoneNumber,
          enquiry: enquiryType,
          message,
          timestamp: new Date().toISOString()
        });
        localStorage.setItem("pfc_gym_callbacks", JSON.stringify(parsed));
      } catch (err) {
        console.error(err);
      }
      
      setLoading(false);
      setCompleted(true);
      
      // Reset after success
      setName("");
      setPhoneNumber("");
      setMessage("");
      
      setTimeout(() => {
        setCompleted(false);
      }, 5000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 bg-[#0C0C0C] relative scroll-mt-20 border-t-2 border-[#2A2A2A]">
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-[#FF3E00]/[0.02] blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mb-16 text-left">
          <div className="flex items-center space-x-2">
            <div className="h-6 w-1.5 bg-[#FF3E00]" />
            <span className="text-[#FF3E00] font-mono text-xs uppercase tracking-[0.2em] font-extrabold">
              VISIT & REACH US
            </span>
          </div>
          <h2 className="text-4xl sm:text-6xl font-black text-white uppercase mt-4 tracking-tighter">
            GET IN <span className="stroke-text">TOUCH</span>
          </h2>
          <p className="text-zinc-500 text-sm sm:text-base max-w-xl mt-4 font-light">
            Located conveniently on the New Malakpet main road. Drop in for a customized walkthrough of our heavy duty power racks.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-6xl mx-auto">
          
          {/* Column 1 - Rich Details / Info (5 Columns) */}
          <div className="lg:col-span-5 space-y-6 flex flex-col justify-between">
            <div className="space-y-6">
              <h3 className="text-xl font-black uppercase text-white tracking-widest border-b-2 border-[#2A2A2A] pb-3 text-left">
                DIRECT LINES
              </h3>

              {/* Box 1: Address Card */}
              <div className="bg-[#111111] border-2 border-[#2A2A2A] hover:border-[#FF3E00] p-5 rounded-none flex items-start space-x-4 text-left transition-all">
                <div className="bg-[#FF3E00]/10 p-3 rounded-none text-[#FF3E00] shrink-0 border border-[#FF3E00]/20">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-mono font-black text-white uppercase tracking-wider mb-2">Our Location Address</h4>
                  <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed font-light">
                    {GYM_CONTACT_INFO.address}
                  </p>
                  
                  {/* Local Landmark Guide */}
                  <div className="mt-3 flex flex-wrap gap-2">
                    <div className="inline-flex items-center space-x-1.5 bg-black px-2.5 py-1 rounded-none border border-[#2A2A2A]">
                      <Landmark className="w-3.5 h-3.5 text-[#FF3E00]" />
                      <span className="text-[9px] font-mono text-zinc-400 uppercase">2nd Floor, Zudio Building</span>
                    </div>
                    <div className="inline-flex items-center space-x-1.5 bg-black px-2.5 py-1 rounded-none border border-[#2A2A2A]">
                      <span className="text-[9px] font-mono text-zinc-400 uppercase">Opp. Metro Pillar 1456</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Box 2: Phone Card */}
              <a
                href={`tel:${GYM_CONTACT_INFO.phone}`}
                className="bg-[#111111] border-2 border-[#2A2A2A] hover:border-[#FF3E00] hover:bg-[#FF3E00]/[0.01] p-5 rounded-none flex items-start space-x-4 block transition-all text-left"
                id="contact-call-now-card"
              >
                <div className="bg-[#FF3E00]/10 p-3 rounded-none text-[#FF3E00] shrink-0 border border-[#FF3E00]/20">
                  <Phone className="w-5 h-5 fill-current" />
                </div>
                <div>
                  <h4 className="text-xs font-mono font-black text-white uppercase tracking-wider mb-2">HOTLINE / ENQUIRY DESK</h4>
                  <p className="text-2xl font-display font-black text-[#FF3E00] tracking-tighter">{GYM_CONTACT_INFO.phoneDisplay}</p>
                  <span className="text-[10px] font-mono text-zinc-500 block mt-1.5 uppercase">TAP TO CALL DIRECTLY FOR PRICING DETAILS</span>
                </div>
              </a>

              {/* Box 3: Timings */}
              <div className="bg-[#111111] border-2 border-[#2A2A2A] hover:border-[#FF3E00] p-5 rounded-none flex items-start space-x-4 text-left transition-all">
                <div className="bg-[#FF3E00]/10 p-3 rounded-none text-[#FF3E00] shrink-0 border border-[#FF3E00]/20">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-mono font-black text-white uppercase tracking-wider mb-2">slots schedule</h4>
                  <div className="space-y-1.5 mt-2">
                    {GYM_CONTACT_INFO.timings.map((time, idx) => (
                      <div key={idx} className="flex justify-between text-xs sm:text-sm font-mono text-zinc-300 w-56">
                        <span className="text-zinc-500 uppercase">{time.days}</span>
                        <span className="font-bold text-white">{time.hours}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Sub branding footer tag */}
            <p className="text-[10.5px] text-zinc-600 leading-relaxed font-mono select-none hidden lg:block uppercase tracking-tight text-left">
              * PFC Unisex Gym maintains elite high-standard facility hygiene. Restrooms, locker systems, and platforms are audited daily.
            </p>
          </div>

          {/* Column 2 - Callback Form & Map View (7 Columns) */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Quick Callback Form */}
            <div className="bg-[#111111] border-2 border-[#2A2A2A] p-6 sm:p-8 rounded-none shadow-xl relative overflow-hidden">
              <h3 className="text-base font-black text-white uppercase tracking-widest mb-6 border-b-2 border-[#2A2A2A] pb-3 text-left">
                REQUEST QUICK CALLBACK
              </h3>
              
              {completed ? (
                <div className="text-center py-10">
                  <CheckCircle2 className="w-16 h-16 text-[#FF3E00] mx-auto mb-4" />
                  <h4 className="text-lg font-black text-white uppercase">CALLBACK SCHEDULER ACTIVE!</h4>
                  <p className="text-xs sm:text-sm text-zinc-400 mt-2 max-w-md mx-auto">
                    We have queued your training inquiry. Sohail team or representative will ring you at <span className="text-white font-bold">{phoneNumber}</span>. Get ready to train.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleCallbackSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="text-left">
                      <label className="text-[10px] font-mono text-zinc-500 uppercase block mb-1">Your Full Name</label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Sameer Khan"
                        className="w-full bg-black border-2 border-[#2A2A2A] rounded-none px-4 py-2.5 text-white text-sm focus:outline-none focus:border-[#FF3E00] transition-colors"
                      />
                    </div>
                    <div className="text-left">
                      <label className="text-[10px] font-mono text-[#FF3E00] uppercase block mb-1 font-bold">Mobile Number</label>
                      <input
                        type="tel"
                        required
                        value={phoneNumber}
                        onChange={(e) => setPhoneNumber(e.target.value)}
                        placeholder="e.g. 07416769922"
                        className="w-full bg-black border-2 border-[#FF3E00] rounded-none px-4 py-2.5 text-white text-sm focus:outline-none focus:border-[#FF3E00] transition-colors font-bold text-[#FF3E00]"
                      />
                    </div>
                  </div>

                  <div className="text-left">
                    <label className="text-[10px] font-mono text-zinc-500 uppercase block mb-1">Enquiry program scope</label>
                    <select
                      value={enquiryType}
                      onChange={(e) => setEnquiryType(e.target.value)}
                      className="w-full bg-black border-2 border-[#2A2A2A] rounded-none px-4 py-2.5 text-zinc-350 text-sm focus:outline-none focus:border-[#FF3E00] transition-colors"
                    >
                      <option value="General Gym Access">General Gym Access (Cardio + Strength)</option>
                      <option value="Daily Batch Slots">Check Available Batch Slots</option>
                      <option value="Personal Trainer Inquiry">Certified Personal Trainer package</option>
                      <option value="Student Special Discount">Student Batch Discounts</option>
                    </select>
                  </div>

                  <div className="text-left">
                    <label className="text-[10px] font-mono text-zinc-500 uppercase block mb-1">Specific Goals / Time Preference (Optional)</label>
                    <textarea
                      rows={2}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="e.g. Looking to start Monday at 6:00 AM slot..."
                      className="w-full bg-black border-2 border-[#2A2A2A] rounded-none px-4 py-2.5 text-white text-sm focus:outline-none focus:border-[#FF3E00] transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-[#FF3E00] hover:bg-white disabled:bg-zinc-800 text-black disabled:text-zinc-500 font-display font-black py-4 px-6 rounded-none transition-colors text-xs uppercase italic tracking-widest flex items-center justify-center space-x-2 cursor-pointer"
                    id="contact-form-submit"
                  >
                    {loading ? (
                      <>
                        <RotateCw className="w-4 h-4 animate-spin" />
                        <span>REGISTERING TOUR PROTOCOL...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-3.5 h-3.5 text-black stroke-[3px]" />
                        <span>Request Callback Call</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>

            {/* Custom Embedded Map placeholder styled extremely modernly */}
            <div className="bg-[#111111] border-2 border-[#2A2A2A] p-2 rounded-none shadow-xl overflow-hidden">
              <div className="relative h-64 sm:h-80 rounded-none overflow-hidden bg-zinc-950 group">
                <iframe
                  title="PFC Unisex Gym Malakpet Location Map"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3808.2838521092677!2d78.50428587602057!3d17.37415128350567!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb99bf09e5b78f%3A0xcda8d01150ed96f7!2sZudio%20-%20Malakpet!5e0!3m2!1sen!2sin!4v1718800000000!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0, filter: "invert(90%) hue-rotate(180deg) order(2) grayscale(60%) brightness(95%) contrast(90%)" }}
                  allowFullScreen={true}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full"
                />
                
                {/* Direct Directions CTA badge on map */}
                <div className="absolute bottom-4 left-4 right-4 bg-black border-2 border-[#2A2A2A] p-3.5 rounded-none flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-2xl">
                  <div className="text-left">
                    <h5 className="text-xs font-black text-white uppercase tracking-tight">PFC UNISEX GYM MALAKPET</h5>
                    <p className="text-[10px] text-zinc-400 mt-0.5">2nd Floor, Above Zudio Store, Opp. Metro Pillar 1456</p>
                  </div>
                  <a
                    href={GYM_CONTACT_INFO.googleMapsLink}
                    target="_blank"
                    rel="noreferrer"
                    className="bg-[#FF3E00] hover:bg-white text-black text-[10px] font-display uppercase font-black px-4 py-2.5 rounded-none transition-colors shrink-0 text-center"
                    id="map-embedded-cta"
                  >
                    GET DIRECTIONS
                  </a>
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
