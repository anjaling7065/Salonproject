import React, { useState, useEffect } from "react";
import { X, Mail, Sparkles, Check } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function NewsletterPopup() {
  const [isVisible, setIsVisible] = useState(false);
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);

  useEffect(() => {
    // Check if user has already subscribed or dismissed
    const hasInteracted = localStorage.getItem("laura_newsletter_dismissed");
    if (!hasInteracted) {
      // Trigger modal after 5 seconds
      const timer = setTimeout(() => {
        setIsVisible(true);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleDismiss = () => {
    setIsVisible(false);
    localStorage.setItem("laura_newsletter_dismissed", "true");
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    // Simulate successful luxury subscription
    setIsSubscribed(true);
    localStorage.setItem("laura_newsletter_dismissed", "true");

    setTimeout(() => {
      setIsVisible(false);
    }, 2500);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-luxury-black/85 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 180 }}
            className="relative w-full max-w-md p-8 md:p-10 rounded-2xl bg-luxury-black border border-luxury-gold/30 shadow-[0_0_50px_rgba(212,175,55,0.15)] overflow-hidden"
          >
            {/* Elegant Background Accents */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-luxury-gold via-luxury-white to-luxury-gold" />
            <div className="absolute -top-12 -left-12 w-24 h-24 rounded-full bg-luxury-gold/5 blur-xl pointer-events-none" />

            {/* Close Button */}
            <button
              onClick={handleDismiss}
              className="absolute top-4 right-4 text-luxury-gray hover:text-luxury-gold transition-colors duration-200 cursor-pointer"
            >
              <X size={18} />
            </button>

            <div className="text-center">
              <div className="w-12 h-12 bg-luxury-gold/10 border border-luxury-gold/30 text-luxury-gold rounded-full flex items-center justify-center mx-auto mb-6">
                <Sparkles size={20} />
              </div>

              {!isSubscribed ? (
                <>
                  <span className="font-mono text-[9px] text-luxury-gold tracking-widest uppercase block mb-2">
                    Rudra Salon Privilege
                  </span>
                  <h3 className="font-cinzel text-xl text-luxury-white tracking-widest mb-3">
                    Unlock Premium Welcome Rituals
                  </h3>
                  <p className="font-serif text-xs text-luxury-beige leading-relaxed max-w-xs mx-auto mb-6">
                    Join Rudra's Private Circle. Subscribe to receive invitations to private previews, luxury masterclasses, and an exclusive welcome credit for your first treatment.
                  </p>

                  <form onSubmit={handleSubscribe} className="space-y-3">
                    <div className="relative">
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter your email address"
                        className="w-full bg-luxury-charcoal border border-luxury-gold/20 text-luxury-beige placeholder:text-luxury-gray text-xs rounded-lg px-10 py-3 focus:outline-none focus:border-luxury-gold transition-colors duration-200"
                      />
                      <Mail size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-luxury-gray" />
                    </div>
                    <button
                      type="submit"
                      className="w-full bg-luxury-gold hover:bg-luxury-gold-dark text-luxury-black font-mono text-xs tracking-widest uppercase font-semibold py-3.5 rounded-lg transition-all duration-300 shadow-md hover:shadow-luxury-gold/10 cursor-pointer"
                    >
                      Receive Invitation
                    </button>
                  </form>
                </>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-6"
                >
                  <div className="w-12 h-12 bg-emerald-500/10 border border-emerald-500 text-emerald-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Check size={20} />
                  </div>
                  <h4 className="font-cinzel text-lg text-luxury-white tracking-wider mb-2">Welcome to the Sanctuary</h4>
                  <p className="font-serif text-xs text-luxury-beige max-w-xs mx-auto leading-relaxed">
                    "Your welcome privilege credit has been dispatched to your email inbox. We look forward to crafting your sensory experience."
                  </p>
                </motion.div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
