import { MouseEvent } from "react";
import { Dumbbell, Instagram, Phone, MapPin } from "lucide-react";
import { GYM_CONTACT_INFO } from "../data";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleScrollToTop = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  const handleNavLink = (e: MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    const element = document.querySelector(targetId);
    if (element) {
      const topOffset = element.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({
        top: topOffset,
        behavior: "smooth"
      });
    }
  };

  return (
    <footer className="bg-[#0C0C0C] border-t-2 border-[#2A2A2A] pt-16 pb-8 text-sm text-zinc-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b-2 border-[#2A2A2A]">
          
          {/* Col 1: Bio Title (5 Columns) */}
          <div className="md:col-span-5 space-y-4 text-left">
            <a
              href="#"
              onClick={handleScrollToTop}
              className="flex items-center space-x-2 group focus:outline-none w-fit"
            >
              <div className="bg-[#FF3E00] text-black px-2.5 py-1 font-black uppercase text-xs tracking-tighter select-none scale-95 group-hover:bg-white transition-colors">
                PFC
              </div>
              <span className="font-display font-black text-lg tracking-tighter text-white uppercase">
                GYM <span className="text-[#FF3E00]">UNISEX</span>
              </span>
            </a>
            
            <p className="text-xs sm:text-sm text-zinc-400 max-w-sm leading-relaxed font-light">
              Premium physical fitness and bodybuilding infrastructure right above Zudio in New Malakpet, Hyderabad. Delivering highly supportive, unisex guidance to push your absolute core limits daily.
            </p>
 
            <div className="flex items-center space-x-3 pt-2">
              <a
                href={GYM_CONTACT_INFO.instagram}
                target="_blank"
                rel="noreferrer"
                className="p-2 sm:p-2.5 bg-zinc-900 border border-[#2A2A2A] hover:border-[#FF3E00] rounded-none text-zinc-400 hover:text-[#FF3E00] transition-all"
                aria-label="Instagram Profile"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={`tel:${GYM_CONTACT_INFO.phone}`}
                className="p-2 sm:p-2.5 bg-zinc-900 border border-[#2A2A2A] hover:border-[#FF3E00] rounded-none text-zinc-400 hover:text-[#FF3E00] transition-all flex items-center space-x-2 text-xs font-mono"
                aria-label="Call Gym Phone"
              >
                <Phone className="w-4 h-4 text-[#FF3E00]" />
                <span className="text-zinc-300 font-bold">{GYM_CONTACT_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>
 
          {/* Col 2: Navigation Links (3 Columns) */}
          <div className="md:col-span-3 space-y-4 text-left">
            <h4 className="text-xs font-black text-white uppercase tracking-widest font-mono">QUICK NAVIGATION</h4>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              {[
                { name: "Programs", href: "#programs" },
                { name: "Equipment & Hardware", href: "#equipment" },
                { name: "Price Fee Estimator", href: "#estimator" },
                { name: "Google Reviews Wall", href: "#reviews" },
                { name: "Visit & Timings Details", href: "#contact" }
              ].map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => handleNavLink(e, link.href)}
                    className="text-zinc-400 hover:text-[#FF3E00] transition-colors uppercase tracking-widest font-mono text-2xs"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
 
          {/* Col 3: Contact Summary / Spot (4 Columns) */}
          <div className="md:col-span-4 space-y-4 text-left">
            <h4 className="text-xs font-black text-white uppercase tracking-widest font-mono">CAMPUS SPOT</h4>
            <div className="space-y-3 text-xs sm:text-sm text-zinc-400">
              <div className="flex items-start space-x-2.5">
                <MapPin className="w-4 h-4 text-[#FF3E00] mt-0.5 shrink-0" />
                <p className="leading-relaxed text-zinc-300 font-light">
                  {GYM_CONTACT_INFO.addressDisplay} <br />
                  <span className="text-xs text-zinc-500 font-mono uppercase">Opposite Metro Pillar 1456, New Malakpet, Hyderabad, Telangana 500036</span>
                </p>
              </div>
              
              <div className="border-t border-[#2A2A2A] pt-3">
                <span className="text-[10px] uppercase text-zinc-500 font-mono block">Enquiries operating timings</span>
                <span className="text-xs text-zinc-300 font-mono font-bold">{GYM_CONTACT_INFO.timings[0].hours} ({GYM_CONTACT_INFO.timings[0].days})</span>
              </div>
            </div>
          </div>
 
        </div>
 
        {/* Footer Bottom metadata info */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between text-xs font-mono text-zinc-600 gap-4">
          <div>
            <p>© {currentYear} PFC Unisex Gym Malakpet. All rights reserved.</p>
          </div>
          
          <div className="flex space-x-5 text-center uppercase text-[10px] tracking-wider">
            <span className="hover:text-zinc-400 transition-colors cursor-help">Safety Guidelines Apply</span>
            <span>•</span>
            <span className="hover:text-zinc-400 transition-colors cursor-help">Hyderabad fitness Hub</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
