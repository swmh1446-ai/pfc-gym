import { useState, useEffect, FormEvent } from "react";
import { Star, MessageSquarePlus, CheckCircle, Quote, Medal } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { REVIEWS_LIST, GYM_CONTACT_INFO } from "../data";
import { Review } from "../types";

export default function Reviews() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [newAuthor, setNewAuthor] = useState("");
  const [newRole, setNewRole] = useState("Local Athlete");
  const [newRating, setNewRating] = useState(5);
  const [newText, setNewText] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // Load reviews from data source and local storage
  useEffect(() => {
    const savedReviews = localStorage.getItem("pfc_gym_reviews");
    if (savedReviews) {
      try {
        const parsed: Review[] = JSON.parse(savedReviews);
        setReviews([...parsed, ...REVIEWS_LIST]);
      } catch (err) {
        setReviews(REVIEWS_LIST);
      }
    } else {
      setReviews(REVIEWS_LIST);
    }
  }, []);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!newAuthor.trim() || !newText.trim()) return;

    const newReview: Review = {
      id: `local-${Date.now()}`,
      author: newAuthor,
      role: newRole,
      rating: newRating,
      text: newText,
      date: "Just now",
      avatarUrl: `https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=150`,
      isLocal: true
    };

    const updatedReviews = [newReview, ...reviews.filter(r => r.isLocal)];
    localStorage.setItem("pfc_gym_reviews", JSON.stringify(updatedReviews));
    setReviews([newReview, ...reviews]);
    
    // Reset form
    setNewAuthor("");
    setNewText("");
    setNewRating(5);
    setNewRole("Local Athlete");
    setSubmitted(true);
    
    setTimeout(() => {
      setSubmitted(false);
      setShowForm(false);
    }, 2500);
  };

  return (
    <section id="reviews" className="py-24 bg-[#0A0A0A] border-t border-b border-[#2A2A2A] scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Rating Banner Overviews */}
        <div className="bg-[#111111] border-2 border-[#2A2A2A] p-8 sm:p-12 rounded-none mb-16 flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl">
          <div className="text-left">
            <span className="text-[10px] font-mono uppercase bg-[#FF3E00]/10 text-[#FF3E00] border border-[#FF3E00]/30 py-1 px-3 font-bold">Google Maps Status</span>
            <h2 className="text-4xl sm:text-5xl font-black text-white uppercase mt-4 tracking-tighter">
              CHAMPIONS <span className="stroke-text">FEEDBACK</span>
            </h2>
            <p className="text-zinc-500 text-xs sm:text-sm mt-2 max-w-xl font-light">
              Authentic reports from builders and athletes training inside PFC Malakpet daily. High-retention physical culture.
            </p>
          </div>
          
          <div className="flex flex-col items-center bg-black border-2 border-[#2A2A2A] p-6 rounded-none text-center shrink-0 min-w-[210px]">
            <span className="text-6xl font-display font-black text-[#FF3E00] leading-none">{GYM_CONTACT_INFO.averageRating}</span>
            <div className="flex text-[#FF3E00] mt-2">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-current" />
              ))}
            </div>
            <span className="text-[10px] text-zinc-500 font-mono mt-3 uppercase tracking-wider">Based on {GYM_CONTACT_INFO.totalReviews} Reviews</span>
          </div>
        </div>

        {/* Section Actions */}
        <div className="flex justify-between items-center mb-12 border-b-2 border-[#2A2A2A] pb-4">
          <h3 className="text-lg sm:text-xl font-black uppercase text-white tracking-wider flex items-center space-x-2">
            <Medal className="w-5 h-5 text-[#FF3E00]" />
            <span>Wall of Champions</span>
          </h3>
          
          <button
            onClick={() => setShowForm(!showForm)}
            className="flex items-center space-x-2 bg-[#FF3E00] text-black hover:bg-white font-display text-xs sm:text-sm uppercase font-black py-2.5 px-4 rounded-none cursor-pointer transition-colors"
          >
            <MessageSquarePlus className="w-4 h-4 fill-current" />
            <span>{showForm ? "Close Form" : "Write a Review"}</span>
          </button>
        </div>

        {/* Interactive Add Review Form */}
        <AnimatePresence>
          {showForm && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden mb-12"
            >
              <div className="bg-[#111111] border-2 border-[#2A2A2A] p-6 sm:p-8 rounded-none max-w-2xl mx-auto shadow-2xl">
                {submitted ? (
                  <div className="text-center py-8">
                    <CheckCircle className="w-16 h-16 text-emerald-500 mx-auto mb-4" />
                    <h4 className="text-lg font-black text-white uppercase">Thank You So Much!</h4>
                    <p className="text-sm text-zinc-400 mt-2">Your review has been successfully indexed onto the member wall below!</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <h4 className="text-base font-black text-white uppercase block mb-2 border-b-2 border-[#2A2A2A] pb-2 text-left">Your PFC Gym Feedback</h4>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="text-left">
                        <label className="text-[10px] font-mono text-zinc-500 uppercase block mb-1">Your Full Name</label>
                        <input
                          type="text"
                          required
                          value={newAuthor}
                          onChange={(e) => setNewAuthor(e.target.value)}
                          placeholder="e.g. Amit Kumar"
                          className="w-full bg-black border-2 border-[#2A2A2A] rounded-none px-4 py-2.5 text-white text-sm focus:outline-none focus:border-[#FF3E00] transition-colors"
                        />
                      </div>
                      <div className="text-left">
                        <label className="text-[10px] font-mono text-zinc-500 uppercase block mb-1">Your Title / Role</label>
                        <select
                          value={newRole}
                          onChange={(e) => setNewRole(e.target.value)}
                          className="w-full bg-black border-2 border-[#2A2A2A] rounded-none px-4 py-2.5 text-zinc-300 text-sm focus:outline-none focus:border-[#FF3E00] transition-colors"
                        >
                          <option value="Local Athlete">Local Athlete</option>
                          <option value="Regular Gym Member">Regular Gym Member</option>
                          <option value="Weightlifter">Weightlifter</option>
                          <option value="Cardio Runner">Cardio Runner</option>
                          <option value="First-time Visitor">First-time Visitor</option>
                        </select>
                      </div>
                    </div>

                    <div className="text-left">
                      <label className="text-[10px] font-mono text-zinc-500 uppercase block mb-1">Star Rating</label>
                      <div className="flex space-x-1.5 items-center">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            key={star}
                            type="button"
                            onClick={() => setNewRating(star)}
                            className="p-1 focus:outline-none focus:scale-110 transition-transform"
                          >
                            <Star 
                               className={`w-6 h-6 ${
                                 star <= newRating ? "fill-[#FF3E00] text-[#FF3E00]" : "text-zinc-800"
                               }`} 
                            />
                          </button>
                        ))}
                        <span className="text-xs text-zinc-400 font-mono ml-2">({newRating}/5 Stars)</span>
                      </div>
                    </div>

                    <div className="text-left">
                      <label className="text-[10px] font-mono text-zinc-500 uppercase block mb-1">Your Review Message</label>
                      <textarea
                        required
                        rows={3}
                        value={newText}
                        onChange={(e) => setNewText(e.target.value)}
                        placeholder="Detail your highlights of PFC Group batches, equipment premium quality, or expert coach Sohail's gym styling..."
                        className="w-full bg-black border-2 border-[#2A2A2A] rounded-none px-4 py-2.5 text-white text-sm focus:outline-none focus:border-[#FF3E00] transition-colors resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-[#FF3E00] hover:bg-white text-black font-display font-black py-4 px-6 rounded-none transition-colors text-xs uppercase italic tracking-widest"
                    >
                      Publish Feedback on Page
                    </button>
                  </form>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Reviews Masonry Grids */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {reviews.map((rev) => (
            <motion.div
              layout
              key={rev.id}
              className={`bg-[#111111] border-2 p-6 rounded-none flex flex-col justify-between transition-all duration-300 relative ${
                rev.isLocal 
                  ? "border-[#FF3E00]/60 bg-[#FF3E00]/[0.02]" 
                  : "border-[#2A2A2A] hover:border-[#FF3E00]"
              }`}
            >
              <Quote className="absolute top-4 right-4 w-10 h-10 text-zinc-800 opacity-20 pointer-events-none" />
              
              <div className="text-left">
                <div className="flex text-[#FF3E00] mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      className={`w-4 h-4 ${
                        i < Math.floor(rev.rating) ? "fill-current" : "opacity-30"
                      }`} 
                    />
                  ))}
                </div>
                
                <p className="text-zinc-300 text-xs sm:text-sm leading-relaxed mb-6 font-light italic">
                  "{rev.text}"
                </p>
              </div>

              <div className="flex items-center space-x-3 border-t border-[#2A2A2A] pt-4 mt-auto text-left">
                <img
                  src={rev.avatarUrl}
                  alt={rev.author}
                  referrerPolicy="no-referrer"
                  className="w-9 h-9 rounded-none object-cover border-2 border-[#2A2A2A]"
                />
                <div>
                  <h4 className="text-xs sm:text-sm font-black text-white uppercase tracking-tight">{rev.author}</h4>
                  <div className="flex items-center space-x-2 text-[10px] font-mono text-zinc-500 mt-0.5">
                    <span>{rev.role}</span>
                    <span>•</span>
                    <span>{rev.date}</span>
                    {rev.isLocal && (
                      <span className="text-[9px] text-[#FF3E00] border border-[#FF3E00]/30 px-1.5 rounded-none uppercase font-bold">LOCAL</span>
                    )}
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
