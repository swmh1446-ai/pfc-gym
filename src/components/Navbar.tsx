import { useState, useEffect, MouseEvent } from "react";
import { Phone, Instagram, Menu, X, Dumbbell, Award } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { GYM_CONTACT_INFO } from "../data";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Programs", href: "#programs" },
    { name: "Equipment", href: "#equipment" },
    { name: "Price Estimator", href: "#estimator" },
    { name: "Reviews", href: "#reviews" },
    { name: "Contact & Timings", href: "#contact" },
  ];

  const handleLinkClick = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      const topOffset = element.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({
        top: topOffset,
        behavior: "smooth",
      });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#0C0C0C]/95 backdrop-blur-md border-b border-[#2A2A2A] shadow-2xl py-3"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo/Brand */}
            <a
              href="#"
              className="flex items-center space-x-2 group focus:outline-none"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
            >
              <div className="bg-[#FF3E00] text-black px-2.5 py-1.5 font-black uppercase text-sm tracking-tighter select-none scale-95 group-hover:bg-white transition-colors">
                PFC
              </div>
              <div>
                <span className="font-display font-black text-xl tracking-tighter text-white block">
                  GYM <span className="text-[#FF3E00]">UNISEX</span>
                </span>
                <span className="text-[9px] font-mono tracking-[0.25em] text-zinc-500 block -mt-1 uppercase">
                  Malakpet, Hyd
                </span>
              </div>
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="font-display font-extrabold text-xs text-zinc-300 hover:text-[#FF3E00] hover:scale-105 transition-all uppercase tracking-wider"
                >
                  {link.name}
                </a>
              ))}
            </nav>

            {/* Desktop Contact CTA */}
            <div className="hidden lg:flex items-center space-x-4">
              <a
                href={GYM_CONTACT_INFO.instagram}
                target="_blank"
                rel="noreferrer"
                className="text-zinc-400 hover:text-[#FF3E00] transition-colors p-2 hover:bg-zinc-900"
                aria-label="Instagram Page"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={`tel:${GYM_CONTACT_INFO.phone}`}
                className="flex items-center space-x-2 bg-transparent border-2 border-white hover:border-[#FF3E00] hover:bg-[#FF3E00] hover:text-black text-white font-display font-black text-xs py-2 px-4 rounded-none uppercase transition-all tracking-tight"
                id="nav-call-phone"
              >
                <Phone className="w-3.5 h-3.5 fill-current" />
                <span>Call: {GYM_CONTACT_INFO.phoneDisplay}</span>
              </a>
            </div>

            {/* Mobile Actions and Hamburger Toggle */}
            <div className="flex md:hidden items-center space-x-3">
              <a
                href={`tel:${GYM_CONTACT_INFO.phone}`}
                className="p-2 bg-zinc-900 text-[#FF3E00] border border-[#2A2A2A]"
                aria-label="Call Gym"
              >
                <Phone className="w-4 h-4" />
              </a>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 text-zinc-300 hover:text-white focus:outline-none"
                aria-label="Toggle Menu"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed top-[69px] left-0 right-0 z-40 bg-[#0C0C0C] border-b border-[#2A2A2A] shadow-2xl px-4 py-6 md:hidden"
          >
            <div className="flex flex-col space-y-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="font-display font-extrabold text-sm py-2.5 text-zinc-300 hover:text-[#FF3E00] border-b border-[#2A2A2A] transition-colors uppercase tracking-wider"
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-4 flex items-center justify-between">
                <a
                  href={`tel:${GYM_CONTACT_INFO.phone}`}
                  className="flex items-center space-x-2 bg-[#FF3E00] text-black font-display font-black py-3 px-6 rounded-none w-full justify-center hover:bg-white transition-all uppercase tracking-tighter"
                  id="mobile-nav-call"
                >
                  <Phone className="w-4 h-4 fill-current" />
                  <span>Call {GYM_CONTACT_INFO.phoneDisplay}</span>
                </a>
              </div>
              <div className="flex justify-center space-x-6 pt-4">
                <a
                  href={GYM_CONTACT_INFO.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="text-zinc-400 hover:text-[#FF3E00] transition-all text-xs font-mono flex items-center space-x-1 uppercase"
                >
                  <Instagram className="w-4 h-4" />
                  <span>Instagram Profile</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
