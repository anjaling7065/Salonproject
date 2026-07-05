import { useState, useEffect } from "react";
import { Sun, Moon, Menu, X, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { RudraLogoHorizontal } from "./RudraLogo";

interface HeaderProps {
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
}

export default function Header({ darkMode, setDarkMode }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Rituals", href: "#rituals" },
    { label: "About", href: "#about" },
    { label: "Experts", href: "#experts" },
    { label: "Portfolio", href: "#portfolio" },
    { label: "Tiers & Pricing", href: "#pricing" },
    { label: "Bespoke Reserve", href: "#reserve" },
  ];

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-500 ${
        isScrolled
          ? darkMode
            ? "bg-luxury-black/90 backdrop-blur-md border-b border-luxury-gold/15 py-3 shadow-lg"
            : "bg-luxury-beige/90 backdrop-blur-md border-b border-luxury-gold/20 py-3 shadow-lg"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        {/* Brand Logo */}
        <a href="#" className="flex items-center gap-2 group">
          <RudraLogoHorizontal />
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className={`font-sans text-xs tracking-widest uppercase transition-all duration-300 relative py-1 group ${
                darkMode ? "text-luxury-beige hover:text-luxury-gold" : "text-luxury-black hover:text-luxury-gold-dark"
              }`}
            >
              {link.label}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-luxury-gold transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        {/* Right side CTA & Toggles */}
        <div className="flex items-center gap-4">
          {/* Light/Dark Toggle */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`w-9 h-9 rounded-full border flex items-center justify-center transition-all duration-300 cursor-pointer ${
              darkMode
                ? "border-luxury-gold/20 text-luxury-gold hover:border-luxury-gold"
                : "border-luxury-gold/30 text-luxury-black hover:bg-luxury-gold/10"
            }`}
            title={darkMode ? "Switch to light mode" : "Switch to dark mode"}
          >
            {darkMode ? <Sun size={15} /> : <Moon size={15} />}
          </button>

          {/* Reserve Booking CTA Button */}
          <a
            href="#reserve"
            className="hidden sm:flex items-center gap-1.5 bg-luxury-gold hover:bg-luxury-gold-dark text-luxury-black font-mono text-[10px] tracking-widest uppercase font-semibold px-4 py-2.5 rounded transition-all duration-300"
          >
            <Sparkles size={12} /> Bespoke Reserve
          </a>

          {/* Mobile Menu trigger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`lg:hidden w-9 h-9 rounded-full border flex items-center justify-center cursor-pointer ${
              darkMode ? "border-luxury-gold/20 text-luxury-gold" : "border-luxury-gold/30 text-luxury-black"
            }`}
          >
            {mobileMenuOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className={`lg:hidden border-b border-luxury-gold/10 ${
              darkMode ? "bg-luxury-black text-luxury-white" : "bg-luxury-beige text-luxury-black"
            }`}
          >
            <nav className="flex flex-col gap-4 p-6 font-mono text-xs tracking-widest uppercase border-t border-luxury-gold/10">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="hover:text-luxury-gold transition-colors duration-200"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#reserve"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center bg-luxury-gold hover:bg-luxury-gold-dark text-luxury-black py-3 rounded font-semibold mt-2"
              >
                Bespoke Reserve
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
