import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Programs from "./components/Programs";
import Equipment from "./components/Equipment";
import PriceEstimator from "./components/PriceEstimator";
import Trainers from "./components/Trainers";
import Reviews from "./components/Reviews";
import ContactLocation from "./components/ContactLocation";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="relative min-h-screen bg-[#0C0C0C] text-zinc-100 overflow-x-hidden selection:bg-[#FF3E00] selection:text-black">
      {/* Translucent Glassmorphism Header */}
      <Navbar />

      {/* Main Sections flow */}
      <main>
        {/* Hero Segment */}
        <Hero />

        {/* Section divider with sleek skew */}
        <div className="relative h-1 bg-gradient-to-r from-transparent via-[#FF3E00]/45 to-transparent shadow-[0_0_20px_rgba(255,62,0,0.3)] z-10" />

        {/* Dynamic workout programs */}
        <Programs />

        {/* Specialized hardware equipment */}
        <Equipment />

        {/* Dynamic pricing and custom plan model */}
        <PriceEstimator />

        {/* Expert professional training coaching team */}
        <Trainers />

        {/* Live ratings, Google Maps status, and local review append wall */}
        <Reviews />

        {/* Timings log, map, Landmark highlights, and callback forms */}
        <ContactLocation />
      </main>

      {/* Bottom styled footer */}
      <Footer />
    </div>
  );
}
