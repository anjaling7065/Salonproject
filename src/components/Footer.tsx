import React, { useState } from "react";
import { Mail, Sparkles, Send, Phone, MapPin, Clock, Heart } from "lucide-react";
import { motion } from "motion/react";
import { RudraLogoHorizontal } from "./RudraLogo";

interface FooterProps {
  darkMode: boolean;
}

export default function Footer({ darkMode }: FooterProps) {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
    setTimeout(() => {
      setSubscribed(false);
    }, 3000);
  };

  return (
    <footer
      className={`border-t transition-colors duration-500 ${
        darkMode ? "bg-luxury-black border-luxury-gold/15" : "bg-luxury-beige border-luxury-gold/20"
      } pt-16 pb-8`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Column 1: Brand & Aesthetics */}
        <div className="space-y-4">
          <a href="#" className="flex items-center gap-2">
            <RudraLogoHorizontal />
          </a>
          <p className="font-serif text-xs text-luxury-gray italic leading-relaxed">
            "A sanctuary designed for sensory revival, where elite styling techniques meet bespoke grooming excellence."
          </p>
          <div className="flex gap-4 pt-2">
            {["instagram", "facebook", "pinterest"].map((net) => (
              <a
                key={net}
                href="#"
                className="font-mono text-[10px] tracking-widest uppercase text-luxury-gold hover:text-luxury-white transition-colors duration-300"
              >
                {net}
              </a>
            ))}
          </div>
        </div>

        {/* Column 2: Quick Links */}
        <div className="space-y-4">
          <h4 className="font-cinzel text-xs font-semibold tracking-widest text-luxury-gold uppercase">
            Quick links
          </h4>
          <ul className="space-y-2.5 font-sans text-xs text-luxury-gray">
            <li>
              <a href="#rituals" className="hover:text-luxury-gold transition-colors duration-200">
                Therapies & Rituals
              </a>
            </li>
            <li>
              <a href="#about" className="hover:text-luxury-gold transition-colors duration-200">
                Sanctuary Story
              </a>
            </li>
            <li>
              <a href="#experts" className="hover:text-luxury-gold transition-colors duration-200">
                Elite Specialists
              </a>
            </li>
            <li>
              <a href="#portfolio" className="hover:text-luxury-gold transition-colors duration-200">
                Before & After Gallery
              </a>
            </li>
            <li>
              <a href="#pricing" className="hover:text-luxury-gold transition-colors duration-200">
                Curated Tiers
              </a>
            </li>
          </ul>
        </div>

        {/* Column 3: Contact coordinates */}
        <div className="space-y-4">
          <h4 className="font-cinzel text-xs font-semibold tracking-widest text-luxury-gold uppercase">
            Sanctuary Office
          </h4>
          <ul className="space-y-3 font-sans text-xs text-luxury-gray">
            <li className="flex items-start gap-3">
              <MapPin size={14} className="text-luxury-gold shrink-0 mt-0.5" />
              <span>Gali No. 3, Hajipur, Sector 104, Noida, UP 201304</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone size={14} className="text-luxury-gold shrink-0" />
              <a href="tel:+918172931277" className="hover:text-luxury-gold transition-colors">+91 81729 31277</a>
            </li>
            <li className="flex items-start gap-3">
              <Clock size={14} className="text-luxury-gold shrink-0 mt-0.5" />
              <div>
                <p>Mon - Sat: 9:00 AM - 9:00 PM</p>
                <p className="mt-0.5">Sun: 10:00 AM - 6:00 PM</p>
              </div>
            </li>
          </ul>
        </div>

        {/* Column 4: Newsletter sign up */}
        <div className="space-y-4">
          <h4 className="font-cinzel text-xs font-semibold tracking-widest text-luxury-gold uppercase">
            Sanctuary Journal
          </h4>
          <p className="font-serif text-xs text-luxury-gray leading-relaxed">
            Receive invitations to seasonal retreats, luxury product drops, and beauty insights.
          </p>

          <form onSubmit={handleSubscribe} className="flex gap-2">
            <div className="relative flex-1">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter email"
                className={`w-full bg-luxury-charcoal border border-luxury-gold/20 text-luxury-white placeholder:text-luxury-gray text-xs rounded-lg px-3 py-2.5 focus:outline-none focus:border-luxury-gold transition-colors duration-200`}
              />
            </div>
            <button
              type="submit"
              className="px-4 bg-luxury-gold hover:bg-luxury-gold-dark text-luxury-black rounded-lg flex items-center justify-center transition-colors duration-300 cursor-pointer"
            >
              {subscribed ? <Heart className="fill-current text-luxury-black" size={14} /> : <Send size={14} />}
            </button>
          </form>
          {subscribed && (
            <p className="font-mono text-[10px] text-luxury-gold animate-pulse">
              Thank you. You are now subscribed.
            </p>
          )}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 mt-12 pt-8 border-t border-luxury-gold/10 flex flex-col sm:flex-row justify-between items-center gap-4">
        <p className="font-mono text-[10px] text-luxury-gray uppercase tracking-widest">
          &copy; {new Date().getFullYear()} Rudra Unisex Salon. All Rights Reserved.
        </p>
        <p className="font-serif text-[11px] text-luxury-gold italic flex items-center gap-1">
          Crafted for Excellence <Sparkles size={12} />
        </p>
      </div>
    </footer>
  );
}
