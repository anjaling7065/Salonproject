import React, { useState, useEffect, useRef } from "react";
import {
  Scissors, Sparkles, Star, ArrowRight, Clock, Heart, ShoppingCart, Plus, Minus,
  Send, Eye, User, MapPin, MessageSquare, Calendar, Award, Shield, ArrowUp, Check,
  Instagram, HelpCircle, ChevronDown, Sparkle, ShoppingBag, X, Sofa
} from "lucide-react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import BookingSection from "./components/BookingSection";
import BeforeAfterSlider from "./components/BeforeAfterSlider";
import NewsletterPopup from "./components/NewsletterPopup";
import ChatBot from "./components/ChatBot";
import LuxuryBackground from "./components/LuxuryBackground";
import { SERVICES, EXPERTS, PRODUCTS, TESTIMONIALS, PORTFOLIO, FAQS } from "./data";
import { Service, Product, Review } from "./types";
import { motion, AnimatePresence } from "motion/react";

// Real Salon Images (Generated based on User Photos of Rudra Unisex Salon)
import rudraInterior from "./assets/images/rudra_salon_interior_1783098508868.jpg";
import rudraExterior from "./assets/images/rudra_salon_exterior_1783098533307.jpg";
import rudraStation from "./assets/images/rudra_salon_station_1783098551484.jpg";
import rudraLounge from "./assets/images/rudra_salon_lounge_1783099627950.jpg";

interface CartItem {
  product: Product;
  quantity: number;
}

export default function App() {
  // Theme state (Dark/Light)
  const [darkMode, setDarkMode] = useState<boolean>(false);

  // Cart & Wishlist states
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState<boolean>(false);
  const [wishlist, setWishlist] = useState<string[]>([]);

  // Interaction states
  const [activeServiceCategory, setActiveServiceCategory] = useState<string>("all");
  const [activePortfolioCategory, setActivePortfolioCategory] = useState<string>("all");
  const [activeTestimonial, setActiveTestimonial] = useState<number>(0);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  // About active image carousel state & content
  const [aboutActiveImage, setAboutActiveImage] = useState<number>(0);
  const aboutImages = [
    {
      url: rudraInterior,
      title: "Illuminated Arch Mirrors & Styling Atelier",
      desc: "Our primary master styling layout boasts high-end grey leather adjustable chairs, elegant halo-lit archway vanity mirrors, and clean white lacquer drawer chests."
    },
    {
      url: rudraLounge,
      title: "Plush Leather Waiting Lounge",
      desc: "An inviting, luxurious reception and wait space featuring comfortable rich chocolate-brown leather sofas and warm horizontal timber-patterned paneling."
    },
    {
      url: rudraStation,
      title: "Precision Barbering & Grooming Desks",
      desc: "Elite specialized workstations outfitted with high-velocity blow dryers, premium clippers, and exquisite hair-care formulations for bespoke care."
    },
    {
      url: rudraExterior,
      title: "Rudra Front Facade & Entryway",
      desc: "Step through the impressive glass-door entryway of Rudra Unisex Salon at Hajipur, Noida, beneath our premium gold-and-black signage."
    }
  ];

  // Auto-play timer for About active image
  useEffect(() => {
    const timer = setInterval(() => {
      setAboutActiveImage((prev) => (prev + 1) % 4);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  // Gallery Lightbox State
  const [selectedGalleryImage, setSelectedGalleryImage] = useState<{
    url: string;
    title: string;
    desc: string;
  } | null>(null);

  // Reviews and Ratings states
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loadingReviews, setLoadingReviews] = useState<boolean>(true);
  const [selectedReviewsService, setSelectedReviewsService] = useState<Service | null>(null);

  // Contact form state
  const [contactName, setContactName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactMessage, setContactMessage] = useState("");
  const [contactSuccess, setContactSuccess] = useState(false);

  // Scroll Progress and Back-to-Top states
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);

  // Mouse Coordinates for Luxury Ambient Glow
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  // Custom Cursor & Trailing Glow States
  const [viewportMouse, setViewportMouse] = useState({ x: -100, y: -100 });
  const [isHoveringClickable, setIsHoveringClickable] = useState(false);

  // Magnetic Button State & Ripples for CTA Buttons
  const [btnHover1, setBtnHover1] = useState({ x: 0, y: 0 });
  const [btnHover2, setBtnHover2] = useState({ x: 0, y: 0 });
  const [ripples1, setRipples1] = useState<{ x: number; y: number; id: number }[]>([]);
  const [ripples2, setRipples2] = useState<{ x: number; y: number; id: number }[]>([]);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        setScrollProgress((window.scrollY / totalScroll) * 100);
      }
      setShowBackToTop(window.scrollY > 400);
    };

    const handleMouseMove = (e: MouseEvent) => {
      setViewportMouse({ x: e.clientX, y: e.clientY });
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        setMousePos({
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
        });
      }
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target) return;
      if (
        target.tagName === "A" ||
        target.tagName === "BUTTON" ||
        target.closest("a") ||
        target.closest("button") ||
        target.classList.contains("cursor-pointer") ||
        target.closest(".cursor-pointer")
      ) {
        setIsHoveringClickable(true);
      } else {
        setIsHoveringClickable(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseover", handleMouseOver);

    // Load Cart and Wishlist from LocalStorage
    try {
      const storedCart = localStorage.getItem("rudra_salon_cart");
      if (storedCart) setCart(JSON.parse(storedCart));
      const storedWish = localStorage.getItem("rudra_salon_wishlist");
      if (storedWish) setWishlist(JSON.parse(storedWish));
    } catch (e) {
      console.error(e);
    }

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseover", handleMouseOver);
    };
  }, []);

  // Fetch Reviews from API
  const fetchReviews = async () => {
    try {
      const res = await fetch("/api/reviews");
      if (res.ok) {
        const data = await res.json();
        setReviews(data);
      }
    } catch (err) {
      console.error("Failed to fetch reviews from server:", err);
    } finally {
      setLoadingReviews(false);
    }
  };

  useEffect(() => {
    fetchReviews();

    const handleReviewSubmitted = () => {
      fetchReviews();
    };

    window.addEventListener("rudra_review_submitted", handleReviewSubmitted);
    return () => {
      window.removeEventListener("rudra_review_submitted", handleReviewSubmitted);
    };
  }, []);

  // Calculate live rating stats for each service
  const getServiceRatingStats = (serviceId: string) => {
    const serviceReviews = reviews.filter((r) => r.serviceId === serviceId);
    if (serviceReviews.length === 0) {
      // Elegant default mock ratings to preserve high-end brand look prior to user reviews
      const seedRatings: { [key: string]: { average: number; count: number } } = {
        "hair-1": { average: 4.9, count: 18 },
        "hair-2": { average: 5.0, count: 24 },
        "hair-3": { average: 4.9, count: 15 },
        "skin-1": { average: 4.8, count: 14 },
        "skin-2": { average: 5.0, count: 21 },
        "skin-3": { average: 4.9, count: 11 },
        "body-1": { average: 4.8, count: 16 },
        "body-2": { average: 4.7, count: 9 },
        "nails-1": { average: 5.0, count: 19 },
      };
      return seedRatings[serviceId] || { average: 5.0, count: 5 };
    }
    const sum = serviceReviews.reduce((acc, r) => acc + r.rating, 0);
    return { average: sum / serviceReviews.length, count: serviceReviews.length };
  };

  const handleOpenServiceReviewsModal = (service: Service) => {
    setSelectedReviewsService(service);
  };

  // Sync Cart to LocalStorage
  const updateCart = (newCart: CartItem[]) => {
    setCart(newCart);
    localStorage.setItem("rudra_salon_cart", JSON.stringify(newCart));
  };

  // Sync Wishlist to LocalStorage
  const updateWishlist = (newWish: string[]) => {
    setWishlist(newWish);
    localStorage.setItem("rudra_salon_wishlist", JSON.stringify(newWish));
  };

  const handleAddToCart = (product: Product) => {
    const existing = cart.find((item) => item.product.id === product.id);
    if (existing) {
      const updated = cart.map((item) =>
        item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
      );
      updateCart(updated);
    } else {
      updateCart([...cart, { product, quantity: 1 }]);
    }
    setCartOpen(true);
  };

  const handleUpdateCartQuantity = (productId: string, delta: number) => {
    const updated = cart
      .map((item) => {
        if (item.product.id === productId) {
          const qty = item.quantity + delta;
          return { ...item, quantity: qty };
        }
        return item;
      })
      .filter((item) => item.quantity > 0);
    updateCart(updated);
  };

  const handleToggleWishlist = (productId: string) => {
    if (wishlist.includes(productId)) {
      updateWishlist(wishlist.filter((id) => id !== productId));
    } else {
      updateWishlist([...wishlist, productId]);
    }
  };

  // Auto-sliding Testimonials
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const serviceCategories = [
    { id: "all", label: "All Hair Rituals" },
    { id: "cut-style", label: "Cuts & Styling" },
    { id: "color-highlights", label: "Color & Balayage" },
    { id: "treatment-spa", label: "Treatments & Spa" },
    { id: "extensions-bridal", label: "Extensions & Bridal" },
    { id: "grooming", label: "Men's & Beard" },
  ];

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName.trim() || !contactEmail.trim() || !contactMessage.trim()) return;

    setContactSuccess(true);
    setContactName("");
    setContactEmail("");
    setContactMessage("");

    setTimeout(() => {
      setContactSuccess(false);
    }, 4000);
  };

  // Cart pricing math
  const cartSubtotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);

  return (
    <div
      ref={containerRef}
      style={{
        "--x": `${mousePos.x}px`,
        "--y": `${mousePos.y}px`,
      } as React.CSSProperties}
      className={`min-h-screen font-sans antialiased selection:bg-luxury-gold selection:text-luxury-black transition-colors duration-700 relative ${
        darkMode ? "bg-luxury-black text-luxury-white" : "bg-luxury-beige text-luxury-black"
      }`}
    >
      {/* Scroll Progress Bar */}
      <div
        className="fixed top-0 left-0 h-1 bg-gradient-to-r from-luxury-gold via-luxury-white to-luxury-gold z-50 transition-all duration-100"
        style={{ width: `${scrollProgress}%` }}
      />

      {/* Dynamic Animated Luxury Background Layer */}
      <LuxuryBackground darkMode={darkMode} />

      {/* Header Sticky Navbar */}
      <Header darkMode={darkMode} setDarkMode={setDarkMode} />

      {/* HERO SECTION */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        {/* Full-screen luxurious background video with slow zoom */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover transition-transform duration-[10s] scale-105 animate-zoom-slow opacity-[0.22] mix-blend-multiply filter sepia-[0.1]"
            src="https://player.vimeo.com/external/435674703.sd.mp4?s=cfd330ee0bf7d5267b2ff966c072483d3e8e2e28&profile_id=165&oauth2_token_id=57447761"
          />
          
          {/* Slow-moving mist/smoke behind the hero section */}
          <div className="absolute top-[30%] left-[10%] w-[45vw] h-[45vw] rounded-full bg-luxury-gold/10 slow-smoke-mist pointer-events-none z-10" />
          <div className="absolute bottom-[20%] right-[5%] w-[40vw] h-[40vw] rounded-full bg-luxury-sage/10 slow-smoke-mist pointer-events-none z-10" style={{ animationDelay: "-12s" }} />

          {/* Vignette Gradients */}
          <div
            className={`absolute inset-0 bg-gradient-to-b ${
              darkMode ? "from-luxury-beige/40 via-transparent to-luxury-beige" : "from-luxury-beige/60 via-transparent to-luxury-beige"
            }`}
          />
        </div>

        {/* Floating beauty products with gentle floating motion & mouse parallax */}
        <motion.div
          animate={{
            y: [0, -12, 0],
            rotate: [0, 2, 0]
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          style={{
            x: (mousePos.x - window.innerWidth / 2) * 0.03,
            y: (mousePos.y - window.innerHeight / 2) * 0.03,
          }}
          className="absolute left-[8%] top-[38%] w-28 md:w-36 aspect-[3/4] rounded-[24px] overflow-hidden shadow-[0_20px_50px_rgba(183,132,91,0.12)] border border-luxury-gold/25 pointer-events-none hidden md:flex flex-col justify-between p-3 z-20 bg-white/70 backdrop-blur-md glass-reflection"
        >
          <img
            src="https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=300&q=80"
            alt="Bespoke Elixir"
            className="w-full h-[76%] object-cover rounded-xl transition-transform duration-[4s] hover:scale-105"
            referrerPolicy="no-referrer"
          />
          <div className="text-[8px] font-mono tracking-[0.25em] text-luxury-black uppercase text-center font-bold">
            L'AURA ELIXIR
          </div>
        </motion.div>

        <motion.div
          animate={{
            y: [0, 12, 0],
            rotate: [0, -3, 0]
          }}
          transition={{
            duration: 9,
            repeat: Infinity,
            ease: "easeInOut",
            delay: -3
          }}
          style={{
            x: (mousePos.x - window.innerWidth / 2) * -0.025,
            y: (mousePos.y - window.innerHeight / 2) * -0.025,
          }}
          className="absolute right-[8%] top-[30%] w-30 md:w-38 aspect-[3/4] rounded-[24px] overflow-hidden shadow-[0_20px_50px_rgba(122,143,123,0.12)] border border-luxury-gold/25 pointer-events-none hidden md:flex flex-col justify-between p-3 z-20 bg-white/70 backdrop-blur-md glass-reflection"
        >
          <img
            src="https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=300&q=80"
            alt="Calming Serum"
            className="w-full h-[76%] object-cover rounded-xl transition-transform duration-[4s] hover:scale-105"
            referrerPolicy="no-referrer"
          />
          <div className="text-[8px] font-mono tracking-[0.25em] text-luxury-black uppercase text-center font-bold">
            SAGE BALANCE
          </div>
        </motion.div>

        {/* Content Container */}
        <div className="max-w-5xl mx-auto px-6 md:px-12 text-center z-10 relative space-y-10 mt-12">
          {/* Animated glowing light behind main heading */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[450px] h-[450px] bg-luxury-gold/15 rounded-full filter blur-[100px] pointer-events-none -z-10 animate-pulse" />

          <div className="space-y-4">
            <motion.span
              initial={{ opacity: 0, letterSpacing: "0.2em" }}
              animate={{ opacity: 1, letterSpacing: "0.5em" }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              className="font-mono text-[11px] md:text-xs uppercase text-luxury-gold block mb-2 font-medium"
            >
              Redefining Modern Luxury
            </motion.span>
            
            <h1 className="luxury-serif text-5xl md:text-7xl lg:text-[85px] leading-[0.95] font-light text-shadow text-luxury-black tracking-widest uppercase">
              {"The Art of".split(" ").map((word, i) => (
                <span key={i} className="inline-block overflow-hidden mr-4">
                  <motion.span
                    initial={{ y: "110%" }}
                    animate={{ y: 0 }}
                    transition={{ duration: 1.2, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] }}
                    className="inline-block"
                  >
                    {word}
                  </motion.span>
                </span>
              ))}
              <br />
              <span className="inline-block overflow-hidden py-2">
                <motion.span
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1.5, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="italic text-transparent bg-clip-text bg-gradient-to-r from-luxury-gold via-luxury-gold-dark to-luxury-gold-light block"
                >
                  Pure Radiance
                </motion.span>
              </span>
            </h1>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="font-sans text-sm md:text-base max-w-xl mx-auto leading-relaxed font-light text-luxury-gray tracking-wider"
          >
            Experience bespoke beauty services tailored to your unique essence. Where high-fashion technique meets holistic wellness.
          </motion.p>

          {/* CTA Buttons with Magnetic Hover & Ripple click effect */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-6 justify-center items-center pt-2"
          >
            {/* Primary Button */}
            <motion.a
              href="#reserve"
              onMouseMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const x = e.clientX - rect.left - rect.width / 2;
                const y = e.clientY - rect.top - rect.height / 2;
                setBtnHover1({ x: x * 0.3, y: y * 0.3 });
              }}
              onMouseLeave={() => setBtnHover1({ x: 0, y: 0 })}
              animate={{ x: btnHover1.x, y: btnHover1.y }}
              onClick={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                const r = { x, y, id: Date.now() };
                setRipples1((prev) => [...prev, r]);
                setTimeout(() => setRipples1((p) => p.filter((item) => item.id !== r.id)), 800);
              }}
              className="relative overflow-hidden w-full sm:w-auto bg-luxury-gold hover:bg-luxury-gold-dark text-white font-sans text-xs tracking-[0.3em] uppercase font-semibold px-10 py-4 transition-all duration-300 shadow-[0_10px_30px_rgba(183,132,91,0.2)] border border-luxury-gold cursor-pointer"
            >
              {/* Ripple elements */}
              {ripples1.map((ripple) => (
                <span
                  key={ripple.id}
                  style={{
                    left: ripple.x,
                    top: ripple.y,
                  }}
                  className="absolute w-20 h-20 -ml-10 -mt-10 rounded-full bg-white/30 scale-0 animate-ping pointer-events-none"
                />
              ))}
              <span className="relative z-10 flex items-center justify-center gap-2">
                Book Private Session <ArrowRight size={13} className="transition-transform group-hover:translate-x-1" />
              </span>
            </motion.a>

            {/* Secondary Button */}
            <motion.a
              href="#rituals"
              onMouseMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const x = e.clientX - rect.left - rect.width / 2;
                const y = e.clientY - rect.top - rect.height / 2;
                setBtnHover2({ x: x * 0.3, y: y * 0.3 });
              }}
              onMouseLeave={() => setBtnHover2({ x: 0, y: 0 })}
              animate={{ x: btnHover2.x, y: btnHover2.y }}
              onClick={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                const r = { x, y, id: Date.now() };
                setRipples2((prev) => [...prev, r]);
                setTimeout(() => setRipples2((p) => p.filter((item) => item.id !== r.id)), 800);
              }}
              className="relative overflow-hidden w-full sm:w-auto border border-luxury-gold/50 hover:border-luxury-gold hover:bg-luxury-gold/5 text-luxury-black font-sans text-xs tracking-[0.2em] uppercase px-10 py-4 transition-all duration-300 cursor-pointer"
            >
              {/* Ripple elements */}
              {ripples2.map((ripple) => (
                <span
                  key={ripple.id}
                  style={{
                    left: ripple.x,
                    top: ripple.y,
                  }}
                  className="absolute w-20 h-20 -ml-10 -mt-10 rounded-full bg-luxury-gold/20 scale-0 animate-ping pointer-events-none"
                />
              ))}
              <span className="relative z-10">Atelier Collections</span>
            </motion.a>
          </motion.div>

          {/* Luxury statistics banner */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
            className="flex flex-row justify-center items-center gap-12 pt-12 border-t border-luxury-gold/15 max-w-xl mx-auto"
          >
            <div className="flex flex-col">
              <span className="luxury-serif text-3xl md:text-4xl font-light text-luxury-black">100%</span>
              <span className="text-[9px] md:text-[10px] uppercase tracking-widest text-luxury-gray mt-1">
                Organic Serums
              </span>
            </div>
            <div className="flex flex-col border-x border-luxury-gold/15 px-12">
              <span className="luxury-serif text-3xl md:text-4xl font-light text-luxury-black">15+</span>
              <span className="text-[9px] md:text-[10px] uppercase tracking-widest text-luxury-gray mt-1">
                Global Masters
              </span>
            </div>
            <div className="flex flex-col">
              <span className="luxury-serif text-3xl md:text-4xl font-light text-luxury-black">09★</span>
              <span className="text-[9px] md:text-[10px] uppercase tracking-widest text-luxury-gray mt-1">
                Exclusive Rituals
              </span>
            </div>
          </motion.div>
        </div>

        {/* Ambient floating particle effect inside canvas */}
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-luxury-beige/40 to-transparent pointer-events-none" />
      </section>

      {/* RITUALS & THERAPIES SECTION */}
      <section id="rituals" className="py-24 max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center space-y-3 mb-12">
          <span className="font-mono text-xs text-luxury-gold tracking-widest uppercase">The Sanctuary Menu</span>
          <h2 className="font-cinzel text-3xl md:text-4xl font-bold tracking-widest uppercase">Rituals & Therapies</h2>
          <p className="font-serif text-xs md:text-sm italic text-luxury-gray max-w-md mx-auto leading-relaxed">
            "Every treatment is custom formulated with molecular extracts, micro-steam canopies, and hand-carved crystals."
          </p>

          {/* Category Selector */}
          <div className="flex flex-wrap gap-2 justify-center pt-8">
            {serviceCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveServiceCategory(cat.id)}
                className={`px-4 py-2.5 text-[10px] md:text-xs font-mono tracking-widest uppercase border rounded-full transition-all duration-300 cursor-pointer ${
                  activeServiceCategory === cat.id
                    ? "bg-luxury-gold border-luxury-gold text-luxury-black font-semibold"
                    : darkMode
                    ? "border-luxury-gold/20 text-luxury-beige hover:border-luxury-gold"
                    : "border-luxury-gold/30 text-luxury-black hover:bg-luxury-gold/5"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Services Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.filter((s) => activeServiceCategory === "all" || s.category === activeServiceCategory).map((s) => (
            <motion.div
              layout
              key={s.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className={`rounded-xl border group overflow-hidden relative flex flex-col justify-between ${
                darkMode
                  ? "border-luxury-gold/10 bg-luxury-charcoal/25"
                  : "border-luxury-gold/15 bg-luxury-white/50 backdrop-blur-sm"
              }`}
            >
              {/* Image with subtle hover zoom */}
              <div className="relative aspect-[16/10] overflow-hidden">
                <img
                  src={s.imageUrl}
                  alt={s.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-luxury-black/70 via-transparent to-transparent opacity-60" />
                <div className="absolute left-4 bottom-4 bg-luxury-black/60 backdrop-blur-md px-3 py-1 border border-luxury-gold/20 rounded">
                  <span className="font-mono text-[10px] text-luxury-gold font-bold uppercase tracking-widest">
                    {s.duration}
                  </span>
                </div>
              </div>

              {/* Card Details */}
              <div className="p-6 flex-1 flex flex-col justify-between gap-6">
                <div className="space-y-2">
                  <div className="flex justify-between items-baseline">
                    <span className="font-mono text-[9px] text-luxury-gold uppercase tracking-widest">
                      {s.category.toUpperCase()} RITUAL
                    </span>
                    <span className="font-mono text-sm font-semibold text-luxury-gold">${s.price}</span>
                  </div>
                  <h3 className={`font-serif text-base font-bold group-hover:text-luxury-gold transition-colors duration-300 ${
                    darkMode ? "text-luxury-white" : "text-luxury-black"
                  }`}>
                    {s.name}
                  </h3>
                  
                  {/* Service Rating & Reviews Count */}
                  {(() => {
                    const stats = getServiceRatingStats(s.id);
                    return (
                      <div className="flex items-center gap-1.5 text-[10px] mt-1.5 select-none">
                        <div className="flex text-luxury-gold">
                          {[...Array(5)].map((_, idx) => (
                            <Star
                              key={idx}
                              size={11}
                              className={idx < Math.round(stats.average) ? "fill-luxury-gold text-luxury-gold" : "text-luxury-gold/20"}
                            />
                          ))}
                        </div>
                        <span className="font-mono text-luxury-gold font-medium">{stats.average.toFixed(1)}</span>
                        <button
                          onClick={() => handleOpenServiceReviewsModal(s)}
                          className="text-luxury-gray hover:text-luxury-gold transition-colors duration-200 underline decoration-luxury-gold/30 underline-offset-2 cursor-pointer text-[10px]"
                        >
                          ({stats.count} reviews)
                        </button>
                      </div>
                    );
                  })()}

                  <p className="font-sans text-xs text-luxury-gray leading-relaxed pt-1.5">
                    {s.description}
                  </p>

                  {s.bestFor && (
                    <div className="mt-3 text-[10px] bg-luxury-gold/5 rounded px-2.5 py-1.5 border border-luxury-gold/10 inline-block">
                      <span className="font-mono text-luxury-gold font-semibold uppercase tracking-wider">Best for: </span>
                      <span className={darkMode ? "text-luxury-beige" : "text-luxury-black/75"}>{s.bestFor}</span>
                    </div>
                  )}
                </div>

                {/* Direct booking CTA linking to widget */}
                <a
                  href="#reserve"
                  className="w-full border border-luxury-gold/20 hover:border-luxury-gold text-center py-2.5 text-[10px] font-mono tracking-widest uppercase rounded text-luxury-gold hover:text-luxury-black hover:bg-luxury-gold transition-all duration-300"
                >
                  Book Now
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ABOUT SALON SECTION */}
      <section id="about" className={`py-24 transition-colors duration-500 ${
        darkMode ? "bg-luxury-charcoal/20" : "bg-luxury-beige-dark/20"
      }`}>
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid lg:grid-cols-12 gap-12 items-center">
          {/* Left: Luxury Image Carousel Collage */}
          <div className="lg:col-span-6 relative flex flex-col space-y-4">
            {/* Ambient gold glowing ring backing */}
            <div className="absolute -inset-4 rounded-xl border border-luxury-gold/25 pointer-events-none transform translate-x-1 translate-y-1 z-0" />
            
            {/* Main Image Slider with AnimatePresence */}
            <div 
              className="relative overflow-hidden rounded-xl border border-luxury-gold/30 bg-luxury-black aspect-[4/3] shadow-[0_0_50px_rgba(212,175,55,0.12)] z-10 group cursor-pointer"
              onClick={() => setSelectedGalleryImage({
                url: aboutImages[aboutActiveImage].url,
                title: aboutImages[aboutActiveImage].title,
                desc: aboutImages[aboutActiveImage].desc
              })}
            >
              {/* Auto-play gold timeline progress bar */}
              <div className="absolute top-0 left-0 right-0 h-[3px] bg-luxury-gold/20 z-30">
                <motion.div 
                  key={aboutActiveImage}
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 4.5, ease: "linear" }}
                  className="h-full bg-luxury-gold shadow-[0_0_8px_#d4af37]"
                />
              </div>

              {/* Slider image */}
              <AnimatePresence mode="wait">
                <motion.img
                  key={aboutActiveImage}
                  src={aboutImages[aboutActiveImage].url}
                  alt={aboutImages[aboutActiveImage].title}
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.6, ease: "easeInOut" }}
                  className="w-full h-full object-cover filter brightness-[0.9] group-hover:brightness-100"
                  referrerPolicy="no-referrer"
                />
              </AnimatePresence>

              {/* Corner Info Annotation Card */}
              <div className="absolute bottom-0 left-0 right-0 p-5 bg-gradient-to-t from-luxury-black via-luxury-black/75 to-transparent z-20">
                <motion.div
                  key={aboutActiveImage}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  className="space-y-1"
                >
                  <span className="font-mono text-[8px] text-luxury-gold tracking-widest uppercase font-bold flex items-center gap-1.5">
                    <Sparkles size={8} className="text-luxury-gold animate-pulse" /> Rudra Atelier View
                  </span>
                  <h3 className="font-cinzel text-sm text-luxury-white font-semibold tracking-wider">
                    {aboutImages[aboutActiveImage].title}
                  </h3>
                  <p className="font-sans text-[10px] text-luxury-gray leading-relaxed max-w-md line-clamp-1">
                    {aboutImages[aboutActiveImage].desc}
                  </p>
                </motion.div>
              </div>

              {/* Hover indicator cue */}
              <div className="absolute top-4 right-4 bg-luxury-black/60 backdrop-blur-md border border-luxury-gold/30 px-2.5 py-1 rounded-full text-luxury-gold font-mono text-[9px] tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-25 flex items-center gap-1">
                <Eye size={10} /> View details
              </div>
            </div>

            {/* Thumbnail selectors */}
            <div className="grid grid-cols-4 gap-3 z-10">
              {aboutImages.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setAboutActiveImage(idx)}
                  className={`relative rounded-lg overflow-hidden border transition-all duration-300 aspect-[1.5] group cursor-pointer ${
                    aboutActiveImage === idx 
                      ? "border-luxury-gold shadow-[0_0_15px_rgba(212,175,55,0.3)] scale-[1.02]" 
                      : "border-luxury-gold/15 hover:border-luxury-gold/40 filter grayscale hover:grayscale-0 opacity-70 hover:opacity-100"
                  }`}
                >
                  <img
                    src={img.url}
                    alt={img.title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  {/* Subtle hover label */}
                  <div className="absolute inset-0 bg-luxury-black/30 flex items-center justify-center">
                    <span className="font-mono text-[8px] text-luxury-white uppercase tracking-wider bg-luxury-black/75 px-1.5 py-0.5 rounded border border-luxury-gold/20 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                      Select
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Right: story, mission, vision */}
          <div className="lg:col-span-6 space-y-6">
            <span className="font-mono text-xs text-luxury-gold tracking-widest uppercase">Our Heritage</span>
            <h2 className="font-cinzel text-3xl font-bold tracking-widest uppercase">The Philosophy of Rudra</h2>
            
            <p className={`font-serif text-sm leading-relaxed italic border-l-2 border-luxury-gold/40 pl-4 ${
              darkMode ? "text-luxury-beige" : "text-luxury-black font-medium"
            }`}>
              "We believe that beauty is not painted, but unmasked. We approach grooming as an artistic sculpture of self, styling tailored experiences that highlight pure individual elegance."
            </p>

            <p className="font-sans text-xs text-luxury-gray leading-relaxed">
              Nestled in Noida NCR, Rudra Unisex Salon delivers bespoke aesthetic architecture. Under the directorship of our elite styling masters, we bring the absolute peak of modern salon and spa excellence to our clients, where styling and wellness are sculpted with flawless precision in our premium suites.
            </p>

            {/* Micro bento highlights */}
            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className={`p-4 rounded-lg border border-luxury-gold/10 ${
                darkMode ? "bg-luxury-black/30" : "bg-luxury-beige-dark/50"
              }`}>
                <h4 className="font-cinzel text-xs font-semibold text-luxury-gold tracking-wider">The Mission</h4>
                <p className="font-sans text-[11px] text-luxury-gray mt-1 leading-relaxed">
                  To provide absolute mastery in hair design, styling architecture, and premium skin rituals using pristine formulations.
                </p>
              </div>
              <div className={`p-4 rounded-lg border border-luxury-gold/10 ${
                darkMode ? "bg-luxury-black/30" : "bg-luxury-beige-dark/50"
              }`}>
                <h4 className="font-cinzel text-xs font-semibold text-luxury-gold tracking-wider">The Vision</h4>
                <p className="font-sans text-[11px] text-luxury-gray mt-1 leading-relaxed">
                  To elevate the benchmark of unisex grooming by fusing deep visual aesthetics with custom care and timeless comfort.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* RUDRA REAL-LIFE SALON ATELIER GALLERY */}
      <section className={`py-24 overflow-hidden relative border-t border-b border-luxury-gold/10 ${
        darkMode ? "bg-luxury-black" : "bg-luxury-beige/40"
      }`}>
        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
          <div className="text-center space-y-3 mb-16">
            <span className="font-mono text-xs text-luxury-gold tracking-widest uppercase block animate-pulse">Exclusive Atelier Tour</span>
            <h2 className="font-cinzel text-3xl md:text-4xl font-bold tracking-widest uppercase text-luxury-white">
              The Rudra Sanctuary
            </h2>
            <div className="w-16 h-[1px] bg-luxury-gold mx-auto my-4" />
            <p className="font-serif text-xs md:text-sm italic text-luxury-gray max-w-lg mx-auto leading-relaxed">
              "Witness the physical realization of high-end styling. An immersive glance into our premium grooming chambers, customized mirrors, and sophisticated workspace."
            </p>
          </div>

          {/* Staggered Animated Gallery Cards */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Card 1: Main Interior Lounge */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="group cursor-pointer"
              onClick={() => setSelectedGalleryImage({
                url: rudraInterior,
                title: "Styling Atelier & Light-Ring Arches",
                desc: "An interior landscape showing our spacious layout, premium grey leather recliners, wood panel accents, and state-of-the-art golden halo archway mirrors offering flattering, clear-day reflection."
              })}
            >
              <div className="relative overflow-hidden rounded-xl border border-luxury-gold/15 aspect-[4/3] bg-luxury-charcoal">
                {/* Neon-like gold halo hover ring inside card */}
                <div className="absolute inset-0 border-[3px] border-luxury-gold/0 group-hover:border-luxury-gold/50 rounded-xl transition-all duration-500 z-20 pointer-events-none" />
                
                {/* Slow zoom image */}
                <img
                  src={rudraInterior}
                  alt="Rudra Main Styling Lounge"
                  className="w-full h-full object-cover transition-transform duration-700 scale-100 group-hover:scale-110 filter brightness-[0.85] group-hover:brightness-100"
                  referrerPolicy="no-referrer"
                />
                
                {/* Overlay hover drawer */}
                <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-luxury-black/40 to-transparent opacity-60 group-hover:opacity-85 transition-opacity duration-300 z-10" />
                
                <div className="absolute bottom-0 left-0 right-0 p-5 z-20 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                  <div className="flex justify-between items-end">
                    <div>
                      <span className="font-mono text-[8px] text-luxury-gold tracking-widest uppercase">Atmosphere</span>
                      <h3 className="font-cinzel text-xs text-luxury-white tracking-wider mt-1 group-hover:text-luxury-gold transition-colors duration-300">
                        Main Styling Lounge
                      </h3>
                    </div>
                    <div className="w-7 h-7 rounded-full border border-luxury-gold/30 bg-luxury-black/50 flex items-center justify-center text-luxury-gold transform rotate-45 group-hover:rotate-0 transition-transform duration-500">
                      <Sparkles size={12} className="animate-spin-slow" />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Card 2: Bespoke Lounge & Waiting Area */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="group cursor-pointer"
              onClick={() => setSelectedGalleryImage({
                url: rudraLounge,
                title: "Bespoke Lounge & Waiting Area",
                desc: "A warm and inviting reception area featuring chocolate-brown leather sofa seating laid beautifully against elegant wood-paneled walls. Equipped with split air conditioning and comfort-first design."
              })}
            >
              <div className="relative overflow-hidden rounded-xl border border-luxury-gold/15 aspect-[4/3] bg-luxury-charcoal">
                <div className="absolute inset-0 border-[3px] border-luxury-gold/0 group-hover:border-luxury-gold/50 rounded-xl transition-all duration-500 z-20 pointer-events-none" />
                <img
                  src={rudraLounge}
                  alt="Rudra Waiting Lounge"
                  className="w-full h-full object-cover transition-transform duration-700 scale-100 group-hover:scale-110 filter brightness-[0.85] group-hover:brightness-100"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-luxury-black/40 to-transparent opacity-60 group-hover:opacity-85 transition-opacity duration-300 z-10" />
                
                <div className="absolute bottom-0 left-0 right-0 p-5 z-20 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                  <div className="flex justify-between items-end">
                    <div>
                      <span className="font-mono text-[8px] text-luxury-gold tracking-widest uppercase">Lounge</span>
                      <h3 className="font-cinzel text-xs text-luxury-white tracking-wider mt-1 group-hover:text-luxury-gold transition-colors duration-300">
                        Plush Waiting Suite
                      </h3>
                    </div>
                    <div className="w-7 h-7 rounded-full border border-luxury-gold/30 bg-luxury-black/50 flex items-center justify-center text-luxury-gold transform rotate-45 group-hover:rotate-0 transition-transform duration-500">
                      <Sofa size={12} />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Card 3: Bespoke Styling Station */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="group cursor-pointer"
              onClick={() => setSelectedGalleryImage({
                url: rudraStation,
                title: "Executive Grooming Stations",
                desc: "A detailed view highlighting our custom-fitted styling stations. Features high-power blowers, clean marble counter setups, wood panels, and fine grooming formulations to ensure pristine comfort."
              })}
            >
              <div className="relative overflow-hidden rounded-xl border border-luxury-gold/15 aspect-[4/3] bg-luxury-charcoal">
                <div className="absolute inset-0 border-[3px] border-luxury-gold/0 group-hover:border-luxury-gold/50 rounded-xl transition-all duration-500 z-20 pointer-events-none" />
                <img
                  src={rudraStation}
                  alt="Rudra Styling Station"
                  className="w-full h-full object-cover transition-transform duration-700 scale-100 group-hover:scale-110 filter brightness-[0.85] group-hover:brightness-100"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-luxury-black/40 to-transparent opacity-60 group-hover:opacity-85 transition-opacity duration-300 z-10" />
                
                <div className="absolute bottom-0 left-0 right-0 p-5 z-20 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                  <div className="flex justify-between items-end">
                    <div>
                      <span className="font-mono text-[8px] text-luxury-gold tracking-widest uppercase">Precision</span>
                      <h3 className="font-cinzel text-xs text-luxury-white tracking-wider mt-1 group-hover:text-luxury-gold transition-colors duration-300">
                        Atelier Detail Station
                      </h3>
                    </div>
                    <div className="w-7 h-7 rounded-full border border-luxury-gold/30 bg-luxury-black/50 flex items-center justify-center text-luxury-gold transform rotate-45 group-hover:rotate-0 transition-transform duration-500">
                      <Scissors size={12} />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Card 4: The Storefront Entrance */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="group cursor-pointer"
              onClick={() => setSelectedGalleryImage({
                url: rudraExterior,
                title: "Storefront & Luxury Entry",
                desc: "Welcome to our main entry. The storefront of Rudra Unisex Salon showcases our signature golden brand logo, sleek modern glass doors, and a bold aesthetic presenting our services in Hajipur Sector 104, Noida."
              })}
            >
              <div className="relative overflow-hidden rounded-xl border border-luxury-gold/15 aspect-[4/3] bg-luxury-charcoal">
                <div className="absolute inset-0 border-[3px] border-luxury-gold/0 group-hover:border-luxury-gold/50 rounded-xl transition-all duration-500 z-20 pointer-events-none" />
                <img
                  src={rudraExterior}
                  alt="Rudra Storefront"
                  className="w-full h-full object-cover transition-transform duration-700 scale-100 group-hover:scale-110 filter brightness-[0.85] group-hover:brightness-100"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-luxury-black/40 to-transparent opacity-60 group-hover:opacity-85 transition-opacity duration-300 z-10" />
                
                <div className="absolute bottom-0 left-0 right-0 p-5 z-20 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                  <div className="flex justify-between items-end">
                    <div>
                      <span className="font-mono text-[8px] text-luxury-gold tracking-widest uppercase">The Sanctuary</span>
                      <h3 className="font-cinzel text-xs text-luxury-white tracking-wider mt-1 group-hover:text-luxury-gold transition-colors duration-300">
                        Atelier Front Entrance
                      </h3>
                    </div>
                    <div className="w-7 h-7 rounded-full border border-luxury-gold/30 bg-luxury-black/50 flex items-center justify-center text-luxury-gold transform rotate-45 group-hover:rotate-0 transition-transform duration-500">
                      <MapPin size={12} />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Luxury Live Interactive Walkthrough Feature */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="mt-16 p-8 rounded-2xl border border-luxury-gold/20 bg-gradient-to-r from-luxury-charcoal via-luxury-black to-luxury-charcoal relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6"
          >
            <div className="absolute inset-0 bg-luxury-gold/5 mix-blend-color-dodge pointer-events-none" />
            <div className="relative z-10 max-w-xl text-left space-y-2">
              <span className="font-mono text-[9px] text-luxury-gold tracking-widest uppercase font-bold flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" /> LIVE ATELIER WALKTHROUGH
              </span>
              <h3 className="font-cinzel text-lg text-luxury-white uppercase tracking-wider">
                Virtual Tour & Interactive Blueprint
              </h3>
              <p className="font-sans text-xs text-luxury-gray leading-relaxed">
                Click any of our three high-end chambers above to initiate an immersive, cinematic walkthrough zoom detailing the precise aesthetic touchpoints of our Hajipur, Sector-104 sanctuary.
              </p>
            </div>
            <div className="relative z-10 flex gap-4 w-full md:w-auto">
              <button
                onClick={() => setSelectedGalleryImage({
                  url: rudraInterior,
                  title: "Panoramic Lounge Walkthrough",
                  desc: "This immersive visual captures our styling suite's beautiful wooden trim stripes, clean polished floors, premium adjustable recliners, and bright halo archway vanity lights. Full luxury comfort at every turn."
                })}
                className="w-full md:w-auto px-6 py-3 rounded-full border border-luxury-gold text-luxury-gold hover:bg-luxury-gold hover:text-luxury-black text-xs font-mono uppercase tracking-widest transition-all duration-300 shadow-lg shadow-luxury-gold/5"
              >
                Launch Walkthrough
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* MEET OUR EXPERTS */}
      <section id="experts" className="py-24 max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center space-y-3 mb-16">
          <span className="font-mono text-xs text-luxury-gold tracking-widest uppercase">Elite Artistry</span>
          <h2 className="font-cinzel text-3xl font-bold tracking-widest uppercase">Meet Our Masters</h2>
          <p className="font-serif text-xs md:text-sm italic text-luxury-gray max-w-md mx-auto leading-relaxed">
            "A rare gathering of global visionaries, hair architects, and cellular skincare scientists."
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {EXPERTS.map((exp) => (
            <div
              key={exp.id}
              className={`rounded-xl border overflow-hidden flex flex-col group relative ${
                darkMode ? "border-luxury-gold/10 bg-luxury-charcoal/25" : "border-luxury-gold/15 bg-luxury-white/50"
              }`}
            >
              {/* Photo with frame hover */}
              <div className="relative aspect-square overflow-hidden border-b border-luxury-gold/10">
                <img
                  src={exp.imageUrl}
                  alt={exp.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-luxury-black/60 via-transparent to-transparent opacity-60" />
              </div>

              {/* Details */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="font-mono text-[9px] text-luxury-gold tracking-widest uppercase">
                      {exp.experience} Experience
                    </span>
                    <div className="flex items-center gap-1 font-mono text-[10px] text-luxury-gold">
                      <Star className="fill-current" size={10} /> {exp.rating}
                    </div>
                  </div>
                  <h3 className={`font-cinzel text-base font-semibold ${
                    darkMode ? "text-luxury-white" : "text-luxury-black"
                  }`}>{exp.name}</h3>
                  <p className="font-mono text-[10px] text-luxury-gold tracking-wider uppercase">{exp.role}</p>
                  <p className="font-sans text-xs text-luxury-gray leading-relaxed pt-2">
                    {exp.bio}
                  </p>
                </div>

                <div className="pt-6 border-t border-luxury-gold/10 mt-6 flex justify-between items-center">
                  <span className="text-[10px] text-luxury-gray font-mono uppercase truncate max-w-[150px]">
                    Specialty: {exp.specialty}
                  </span>
                  <a
                    href="#reserve"
                    className="font-mono text-[10px] text-luxury-gold tracking-widest uppercase hover:text-luxury-white transition-colors"
                  >
                    Reserve with {exp.name.split(" ")[0]} →
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PORTFOLIO & BEFORE-AFTER SECTION */}
      <section id="portfolio" className={`py-24 transition-colors duration-500 ${
        darkMode ? "bg-luxury-charcoal/20" : "bg-luxury-beige-dark/20"
      }`}>
        <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-12">
          <div className="text-center space-y-3">
            <span className="font-mono text-xs text-luxury-gold tracking-widest uppercase">Visual Proof</span>
            <h2 className="font-cinzel text-3xl font-bold tracking-widest uppercase">Bespoke Portfolio</h2>
            <p className="font-serif text-xs md:text-sm italic text-luxury-gray max-w-md mx-auto leading-relaxed">
              "Exquisite transitions. Move the interactive sliders below to view detailed before and after stages."
            </p>
          </div>

          {/* Sliders Grid */}
          <div className="grid md:grid-cols-2 gap-10">
            {PORTFOLIO.map((item) => (
              <BeforeAfterSlider
                key={item.id}
                beforeUrl={item.beforeUrl}
                afterUrl={item.afterUrl}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>
        </div>
      </section>

      {/* CURATED MEMBERSHIP TIERS & PRICING */}
      <section id="pricing" className="py-24 max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center space-y-3 mb-16">
          <span className="font-mono text-xs text-luxury-gold tracking-widest uppercase">Exquisite Access</span>
          <h2 className="font-cinzel text-3xl font-bold tracking-widest uppercase">Curated Tiers</h2>
          <p className="font-serif text-xs md:text-sm italic text-luxury-gray max-w-md mx-auto leading-relaxed">
            "Indulge in continuous access. Select a bespoke membership tier for elite priority and specialized treatment."
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Tier 1 */}
          <div className={`p-8 rounded-xl border flex flex-col justify-between relative overflow-hidden ${
            darkMode ? "border-luxury-gold/10 bg-luxury-charcoal/25" : "border-luxury-gold/15 bg-luxury-white/50"
          }`}>
            <div className="space-y-6">
              <span className="font-mono text-[9px] text-luxury-gold tracking-widest uppercase">Tier I</span>
              <h3 className={`font-cinzel text-lg font-bold ${
                darkMode ? "text-luxury-white" : "text-luxury-black"
              }`}>L'Essentiel</h3>
              <p className="font-serif text-xs text-luxury-gray italic">"For pristine, refined maintenance."</p>
              
              <div className="font-mono border-b border-luxury-gold/10 pb-6">
                <span className="text-2xl font-bold text-luxury-gold">$120</span>
                <span className="text-[10px] text-luxury-gray tracking-widest uppercase"> / SESSION</span>
              </div>

              <ul className="space-y-3 text-xs text-luxury-gray">
                {["Elite Signature Haircut", "Caviar skin hydration mask", "Aromatherapy back rub", "Mon-Thu priority access"].map((f, i) => (
                  <li key={i} className="flex gap-2.5 items-center">
                    <Check size={14} className="text-luxury-gold" /> {f}
                  </li>
                ))}
              </ul>
            </div>
            <a
              href="#reserve"
              className="mt-8 block text-center border border-luxury-gold/20 hover:border-luxury-gold py-3 font-mono text-xs tracking-widest uppercase text-luxury-gold hover:text-luxury-black hover:bg-luxury-gold transition-all duration-300 rounded"
            >
              Select Tier I
            </a>
          </div>

          {/* Tier 2 (Highlighted/VIP) */}
          <div className="p-8 rounded-xl border-2 border-luxury-gold bg-luxury-black relative overflow-hidden flex flex-col justify-between shadow-[0_0_30px_rgba(212,175,55,0.15)]">
            <div className="absolute top-0 right-0 bg-luxury-gold text-luxury-black font-mono text-[8px] font-bold tracking-widest px-4 py-1 uppercase rounded-bl">
              Master Signature
            </div>

            <div className="space-y-6">
              <span className="font-mono text-[9px] text-luxury-gold tracking-widest uppercase">Tier II</span>
              <h3 className="font-cinzel text-lg font-bold text-luxury-white">L'Avant-Garde</h3>
              <p className="font-serif text-xs text-luxury-gold-light italic">"Signature artistry & advanced therapies."</p>
              
              <div className="font-mono border-b border-luxury-gold/20 pb-6">
                <span className="text-2xl font-bold text-luxury-gold">$250</span>
                <span className="text-[10px] text-luxury-gray tracking-widest uppercase"> / SESSION</span>
              </div>

              <ul className="space-y-3 text-xs text-luxury-beige">
                {[
                  "French Balayage coloring restorations",
                  "Sovereign Cellular micro-current facials",
                  "Himalayan Hot Stone wellness therapies",
                  "Undivided Master stylist booking",
                  "Fully private sanctuary suite experience"
                ].map((f, i) => (
                  <li key={i} className="flex gap-2.5 items-center">
                    <Check size={14} className="text-luxury-gold" /> {f}
                  </li>
                ))}
              </ul>
            </div>
            <a
              href="#reserve"
              className="mt-8 block text-center bg-luxury-gold hover:bg-luxury-gold-dark text-luxury-black py-3 font-mono text-xs tracking-widest uppercase font-semibold transition-colors duration-300 rounded"
            >
              Select Tier II
            </a>
          </div>

          {/* Tier 3 */}
          <div className={`p-8 rounded-xl border flex flex-col justify-between relative overflow-hidden ${
            darkMode ? "border-luxury-gold/10 bg-luxury-charcoal/25" : "border-luxury-gold/15 bg-luxury-white/50"
          }`}>
            <div className="space-y-6">
              <span className="font-mono text-[9px] text-luxury-gold tracking-widest uppercase">Tier III</span>
              <h3 className={`font-cinzel text-lg font-bold ${
                darkMode ? "text-luxury-white" : "text-luxury-black"
              }`}>Le Prestige VIP</h3>
              <p className="font-serif text-xs text-luxury-gray italic">"The apex of bespoke beauty & wellness."</p>
              
              <div className="font-mono border-b border-luxury-gold/10 pb-6">
                <span className="text-2xl font-bold text-luxury-gold">$450</span>
                <span className="text-[10px] text-luxury-gray tracking-widest uppercase"> / SESSION</span>
              </div>

              <ul className="space-y-3 text-xs text-luxury-gray">
                {[
                  "All Haute salon styling & caviar spas",
                  "Advanced cold-laser Cellular lifting facials",
                  "Detox Brittany Seaweed full-body sculpting",
                  "Private butler, custom botanical cocktails",
                  "In-suite customized skincare formulation lab"
                ].map((f, i) => (
                  <li key={i} className="flex gap-2.5 items-center">
                    <Check size={14} className="text-luxury-gold" /> {f}
                  </li>
                ))}
              </ul>
            </div>
            <a
              href="#reserve"
              className="mt-8 block text-center border border-luxury-gold/20 hover:border-luxury-gold py-3 font-mono text-xs tracking-widest uppercase text-luxury-gold hover:text-luxury-black hover:bg-luxury-gold transition-all duration-300 rounded"
            >
              Select Tier III
            </a>
          </div>
        </div>
      </section>

      {/* AUTO-SLIDING TESTIMONIALS */}
      {(() => {
        const combinedReviews = [
          ...TESTIMONIALS.map((t, idx) => ({
            id: `testimonial-${idx}`,
            name: t.name,
            text: t.text,
            treatment: t.treatment,
            rating: t.rating || 5,
            imageUrl: t.imageUrl,
            type: "Featured Testimonial"
          })),
          ...reviews.map((r) => ({
            id: r.id,
            name: r.clientName,
            text: r.comment,
            treatment: r.serviceName,
            rating: r.rating,
            imageUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250",
            type: "Verified Guest Review"
          }))
        ];

        const activeIndex = activeTestimonial % Math.max(1, combinedReviews.length);
        const currentTestimonial = combinedReviews[activeIndex] || {
          name: "Sovereign Guest",
          text: "An absolutely exquisite sensory treatment.",
          treatment: "Bespoke Sanctuary Ritual",
          rating: 5,
          imageUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250",
          type: "Guest Review"
        };

        return (
          <section className={`py-24 transition-colors duration-500 ${
            darkMode ? "bg-luxury-charcoal/20" : "bg-luxury-beige-dark/20"
          }`}>
            <div className="max-w-4xl mx-auto px-6 md:px-12 text-center space-y-8">
              <div className="space-y-2">
                <span className="font-mono text-xs text-luxury-gold tracking-widest uppercase">Client Chronicles</span>
                <h2 className="font-cinzel text-2xl font-bold tracking-widest uppercase text-luxury-white">Sanctuary Reflections</h2>
              </div>
              
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeIndex}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.5 }}
                  className="space-y-6"
                >
                  {/* Testimonial Stars */}
                  <div className="flex justify-center text-luxury-gold gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={15}
                        className={i < currentTestimonial.rating ? "fill-luxury-gold text-luxury-gold" : "text-luxury-gold/20"}
                      />
                    ))}
                  </div>

                  <p className="font-serif text-lg md:text-2xl font-medium text-luxury-gold-light italic leading-relaxed px-4 md:px-8">
                    "{currentTestimonial.text}"
                  </p>
    
                  <div className="flex flex-col md:flex-row justify-center items-center gap-4">
                    <div className="flex items-center gap-4">
                      <img
                        src={currentTestimonial.imageUrl}
                        alt={currentTestimonial.name}
                        className="w-12 h-12 rounded-full object-cover border border-luxury-gold/30 shadow-md"
                        referrerPolicy="no-referrer"
                      />
                      <div className="text-left">
                        <div className="flex items-center gap-2">
                          <h4 className="font-cinzel text-xs font-semibold text-luxury-white tracking-widest uppercase">
                            {currentTestimonial.name}
                          </h4>
                          <span className="font-mono text-[8px] bg-luxury-gold/10 text-luxury-gold border border-luxury-gold/20 px-1.5 py-0.5 rounded uppercase tracking-wider">
                            {currentTestimonial.type}
                          </span>
                        </div>
                        <p className="font-mono text-[9px] text-luxury-gray uppercase tracking-wider mt-0.5">
                          Ritual: <span className="text-luxury-gold">{currentTestimonial.treatment}</span>
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
    
              {/* Slider Indicators */}
              <div className="flex justify-center gap-2 pt-6">
                {combinedReviews.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveTestimonial(index)}
                    className={`w-2 h-2 rounded-full transition-all duration-300 cursor-pointer ${
                      activeIndex === index ? "w-6 bg-luxury-gold" : "bg-luxury-gold/30 hover:bg-luxury-gold/50"
                    }`}
                  />
                ))}
              </div>
            </div>
          </section>
        );
      })()}

      {/* APPOINTMENT BOOKING SYSTEM SECTION */}
      <section id="reserve" className="py-24 max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <BookingSection />
      </section>

      {/* LUXURY PRODUCTS RETAIL CATALOG */}
      <section className={`py-24 transition-colors duration-500 ${
        darkMode ? "bg-luxury-charcoal/20" : "bg-luxury-beige-dark/20"
      }`}>
        <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-12">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 border-b border-luxury-gold/15 pb-6">
            <div>
              <span className="font-mono text-xs text-luxury-gold tracking-widest uppercase">Sanctuary Apothecary</span>
              <h2 className="font-cinzel text-3xl font-bold tracking-widest uppercase mt-2">Luxury Formulations</h2>
              <p className="font-serif text-xs italic text-luxury-gray mt-1 leading-relaxed">
                "Our hand-sourced, biological, micro-farmed formulas designed to maintain clinical cellular health at home."
              </p>
            </div>
            
            {/* View Shopping Cart Trigger */}
            <button
              onClick={() => setCartOpen(true)}
              className="relative border border-luxury-gold/25 hover:border-luxury-gold text-luxury-gold hover:text-luxury-black hover:bg-luxury-gold px-4 py-2.5 text-xs font-mono tracking-wider uppercase rounded transition-all duration-300 cursor-pointer flex items-center gap-2 shrink-0"
            >
              <ShoppingBag size={14} /> My apothecary bag ({cart.reduce((acc, item) => acc + item.quantity, 0)})
            </button>
          </div>

          {/* Product Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PRODUCTS.map((prod) => (
              <div
                key={prod.id}
                className={`rounded-xl border flex flex-col justify-between group overflow-hidden transition-all duration-300 relative ${
                  darkMode ? "border-luxury-gold/10 bg-luxury-black/40" : "border-luxury-gold/15 bg-luxury-white"
                }`}
              >
                {prod.isBestSeller && (
                  <span className="absolute top-3 left-3 bg-luxury-gold text-luxury-black font-mono text-[8px] font-bold tracking-widest px-2.5 py-1 uppercase rounded z-10">
                    Bestseller
                  </span>
                )}

                {/* Image */}
                <div className="relative aspect-square overflow-hidden bg-luxury-charcoal/30 flex items-center justify-center">
                  <img
                    src={prod.imageUrl}
                    alt={prod.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-luxury-black/40 via-transparent to-transparent opacity-60" />
                  
                  {/* Action overlays */}
                  <div className="absolute inset-x-0 bottom-4 flex justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
                    <button
                      onClick={() => setQuickViewProduct(prod)}
                      className="bg-luxury-black/80 hover:bg-luxury-gold hover:text-luxury-black border border-luxury-gold/30 p-2 text-luxury-white rounded-full transition-all duration-200 cursor-pointer"
                      title="Quick View Details"
                    >
                      <Eye size={14} />
                    </button>
                    <button
                      onClick={() => handleToggleWishlist(prod.id)}
                      className={`border border-luxury-gold/30 p-2 rounded-full transition-all duration-200 cursor-pointer ${
                        wishlist.includes(prod.id)
                          ? "bg-luxury-gold text-luxury-black"
                          : "bg-luxury-black/80 hover:bg-luxury-gold hover:text-luxury-black text-luxury-white"
                      }`}
                      title="Toggle Wishlist"
                    >
                      <Heart size={14} className={wishlist.includes(prod.id) ? "fill-current" : ""} />
                    </button>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
                  <div className="space-y-1">
                    <div className="flex justify-between font-mono text-[9px] text-luxury-gold uppercase tracking-widest">
                      <span>{prod.category}</span>
                      <span>{prod.volume}</span>
                    </div>
                    <h3 className="font-serif text-sm font-bold text-luxury-white group-hover:text-luxury-gold transition-colors truncate">
                      {prod.name}
                    </h3>
                    <p className="font-sans text-[11px] text-luxury-gray leading-relaxed line-clamp-2">
                      {prod.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-luxury-gold/10 flex justify-between items-center">
                    <span className="font-mono text-sm font-semibold text-luxury-gold">${prod.price}</span>
                    <button
                      onClick={() => handleAddToCart(prod)}
                      className="bg-luxury-gold hover:bg-luxury-gold-dark text-luxury-black font-mono text-[9px] tracking-widest uppercase font-semibold px-3 py-2 rounded transition-colors duration-300 cursor-pointer"
                    >
                      Add To Bag
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Promotional offers removed */}

      {/* FAQ INSTAGRAM ACCORDION & MAP GRID */}
      <section className={`py-24 transition-colors duration-500 ${
        darkMode ? "bg-luxury-charcoal/20" : "bg-luxury-beige-dark/20"
      }`}>
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid lg:grid-cols-12 gap-12">
          {/* Left: FAQs */}
          <div className="lg:col-span-7 space-y-6">
            <span className="font-mono text-xs text-luxury-gold tracking-widest uppercase">Sanctuary Dialogues</span>
            <h2 className="font-cinzel text-3xl font-bold tracking-widest uppercase">Frequently Inquired</h2>
            
            <div className="space-y-4 pt-4">
              {FAQS.map((faq, index) => {
                const isOpen = openFaqIndex === index;
                return (
                  <div
                    key={index}
                    className={`border-b border-luxury-gold/10 pb-4 transition-all duration-300`}
                  >
                    <button
                      onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                      className="w-full flex justify-between items-center text-left py-2 hover:text-luxury-gold transition-colors duration-200 cursor-pointer"
                    >
                      <h4 className="font-serif text-sm font-semibold text-luxury-white">
                        {faq.question}
                      </h4>
                      <ChevronDown
                        size={16}
                        className={`text-luxury-gold transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                      />
                    </button>
                    
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                          className="overflow-hidden"
                        >
                          <p className="font-sans text-xs text-luxury-gray leading-relaxed pt-2">
                            {faq.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Contact details, hours and social grid */}
          <div className="lg:col-span-5 space-y-8">
            <div className="p-6 rounded-xl border border-luxury-gold/20 bg-luxury-charcoal/30 backdrop-blur-md space-y-6">
              <span className="font-mono text-[9px] text-luxury-gold tracking-widest uppercase">Location & Hours</span>
              <h3 className="font-cinzel text-lg text-luxury-white">Rudra Unisex Salon</h3>
              
              <ul className="space-y-4 text-xs text-luxury-gray">
                <li className="flex gap-3">
                  <MapPin size={16} className="text-luxury-gold shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-luxury-white font-medium">Rudra Unisex Salon</span>
                    <span className="block text-[11px] text-luxury-gray mt-0.5">Gali No. 3, Hajipur, Sector 104, Noida, UP 201304</span>
                  </div>
                </li>
                <li className="flex gap-3">
                  <Clock size={16} className="text-luxury-gold shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-luxury-white font-medium">Our Salon Hours</span>
                    <span className="block text-[11px] text-luxury-gray mt-0.5">Monday – Saturday: 9:00 AM – 9:00 PM</span>
                    <span className="block text-[11px] text-luxury-gray mt-0.5">Sunday Sanctuary: 10:00 AM – 6:00 PM</span>
                  </div>
                </li>
              </ul>

              {/* Interactive Premium Live Google Map for Plus Code G9Q8+6G7 */}
              <div className="h-48 rounded-lg overflow-hidden border border-luxury-gold/15 relative group">
                <iframe
                  title="Rudra Unisex Salon Map Location"
                  src="https://maps.google.com/maps?q=G9Q8%2B6G7%2C%20Hajipur%2C%20Sector%20104%2C%20Noida%2C%20Uttar%20Pradesh%20201304&t=&z=16&ie=UTF8&iwloc=&output=embed"
                  className={`w-full h-full border-0 transition-all duration-300 ${
                    darkMode 
                      ? "filter invert-[0.9] hue-rotate-[180deg] brightness-[0.9] contrast-[1.2]" 
                      : "filter contrast-[1.05] brightness-[0.95]"
                  }`}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

            {/* Inquire Contact Form */}
            <div className="p-6 rounded-xl border border-luxury-gold/20 bg-luxury-black/40 space-y-6">
              <span className="font-mono text-[9px] text-luxury-gold tracking-widest uppercase">Immediate Inquiry</span>
              <h3 className="font-cinzel text-lg text-luxury-white">Send Direct Message</h3>

              {contactSuccess ? (
                <div className="text-center py-6 space-y-3">
                  <div className="w-10 h-10 rounded-full bg-emerald-500/10 border border-emerald-500 text-emerald-500 flex items-center justify-center mx-auto">
                    <Check size={18} />
                  </div>
                  <h4 className="font-serif text-sm font-bold text-luxury-white">Inquiry dispatched</h4>
                  <p className="font-sans text-[11px] text-luxury-gray leading-relaxed">
                    Our master concierge will contact you shortly via email to coordinate details.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-4">
                  <div className="grid grid-cols-2 gap-3">
                    <input
                      type="text"
                      required
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder="Name"
                      className="bg-luxury-charcoal border border-luxury-gold/15 text-luxury-white text-xs rounded p-2.5 focus:outline-none focus:border-luxury-gold transition-all"
                    />
                    <input
                      type="email"
                      required
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      placeholder="Email"
                      className="bg-luxury-charcoal border border-luxury-gold/15 text-luxury-white text-xs rounded p-2.5 focus:outline-none focus:border-luxury-gold transition-all"
                    />
                  </div>
                  <textarea
                    rows={3}
                    required
                    value={contactMessage}
                    onChange={(e) => setContactMessage(e.target.value)}
                    placeholder="Your message regarding styling, bridal previews or private events..."
                    className="w-full bg-luxury-charcoal border border-luxury-gold/15 text-luxury-white text-xs rounded p-2.5 focus:outline-none focus:border-luxury-gold transition-all resize-none"
                  />
                  <button
                    type="submit"
                    className="w-full bg-luxury-gold hover:bg-luxury-gold-dark text-luxury-black font-mono text-[10px] tracking-widest uppercase font-semibold py-2.5 rounded transition-all"
                  >
                    Submit Inquiry
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* FLOATING ACTION BUTTONS */}
      {/* Floating WhatsApp Button */}
      <div className="fixed bottom-6 left-6 z-40">
        <motion.a
          href="https://wa.me/918172931277"
          target="_blank"
          rel="noopener noreferrer"
          className="w-12 h-12 bg-[#25D366] hover:bg-[#128C7E] text-white flex items-center justify-center rounded-full shadow-2xl transition-all duration-300"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          title="Direct WhatsApp Concierge"
        >
          <MessageSquare size={20} />
        </motion.a>
      </div>

      {/* Floating Back to Top Button */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="fixed bottom-24 left-6 z-40 w-12 h-12 bg-luxury-black border-2 border-luxury-gold/30 text-luxury-gold hover:text-luxury-white flex items-center justify-center rounded-full shadow-2xl transition-all duration-300 cursor-pointer"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            title="Back to Top"
          >
            <ArrowUp size={18} />
          </motion.button>
        )}
      </AnimatePresence>

      {/* AI BEAUTY ASSISTANT CHATBOT */}
      <ChatBot />

      {/* LUXURY NEWSLETTER POPUP (Triggered on Delay) */}
      <NewsletterPopup />

      {/* SHOPPING BAG SLIDE-OUT PANEL */}
      <AnimatePresence>
        {cartOpen && (
          <div className="fixed inset-0 z-50 flex justify-end bg-luxury-black/80 backdrop-blur-sm">
            {/* Backdrop click close */}
            <div className="absolute inset-0 cursor-pointer" onClick={() => setCartOpen(false)} />
            
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 200 }}
              className={`w-full max-w-md h-screen relative z-10 p-6 flex flex-col justify-between border-l shadow-2xl ${
                darkMode ? "bg-luxury-black border-luxury-gold/20" : "bg-luxury-beige border-luxury-gold/25"
              }`}
            >
              <div>
                <div className="flex justify-between items-center border-b border-luxury-gold/15 pb-4 mb-6">
                  <div className="flex items-center gap-2">
                    <ShoppingBag size={18} className="text-luxury-gold" />
                    <h3 className="font-cinzel text-sm font-semibold text-luxury-white tracking-widest uppercase">
                      My Apothecary bag
                    </h3>
                  </div>
                  <button
                    onClick={() => setCartOpen(false)}
                    className="text-luxury-gray hover:text-luxury-gold transition-colors duration-200 cursor-pointer"
                  >
                    <X size={20} />
                  </button>
                </div>

                {/* Items List */}
                {cart.length === 0 ? (
                  <div className="text-center py-20 space-y-3">
                    <ShoppingBag className="mx-auto text-luxury-gray/30" size={40} />
                    <p className="font-serif text-sm italic text-luxury-beige">Your apothecary bag is empty.</p>
                    <p className="font-sans text-[11px] text-luxury-gray max-w-xs mx-auto leading-relaxed">
                      Restore your skin and hair vitality. Explore our customized luxury formulations catalog and add to bag.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-1">
                    {cart.map((item) => (
                      <div
                        key={item.product.id}
                        className="flex gap-4 p-3 rounded-lg border border-luxury-gold/10 bg-luxury-charcoal/30 relative"
                      >
                        <img
                          src={item.product.imageUrl}
                          alt={item.product.name}
                          className="w-16 h-16 rounded object-cover border border-luxury-gold/10 shrink-0"
                          referrerPolicy="no-referrer"
                        />
                        <div className="flex-1 min-w-0">
                          <h4 className="font-serif text-xs font-bold text-luxury-white truncate">
                            {item.product.name}
                          </h4>
                          <span className="block font-mono text-[9px] text-luxury-gold mt-0.5">
                            {item.product.volume}
                          </span>
                          
                          {/* Quantity selector */}
                          <div className="flex justify-between items-center mt-3">
                            <div className="flex items-center border border-luxury-gold/20 rounded font-mono text-[10px]">
                              <button
                                onClick={() => handleUpdateCartQuantity(item.product.id, -1)}
                                className="px-2 py-1 text-luxury-gray hover:text-luxury-gold"
                              >
                                <Minus size={10} />
                              </button>
                              <span className="px-3 text-luxury-white font-semibold">{item.quantity}</span>
                              <button
                                onClick={() => handleUpdateCartQuantity(item.product.id, 1)}
                                className="px-2 py-1 text-luxury-gray hover:text-luxury-gold"
                              >
                                <Plus size={10} />
                              </button>
                            </div>
                            <span className="font-mono text-xs text-luxury-gold font-bold">
                              ${item.product.price * item.quantity}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Bag Summary Foot */}
              {cart.length > 0 && (
                <div className="border-t border-luxury-gold/15 pt-6 space-y-4 font-mono">
                  <div className="flex justify-between text-xs text-luxury-gray">
                    <span>APOTHECARY SUBTOTAL:</span>
                    <span className="text-sm font-semibold text-luxury-gold">${cartSubtotal}</span>
                  </div>
                  <button
                    onClick={() => {
                      alert(`Thank you for purchasing! Your virtual luxury coupon or shipment is being prepared under Order Ref: RUDRA-${Math.floor(1000 + Math.random() * 9000)}-RETAIL.`);
                      updateCart([]);
                      setCartOpen(false);
                    }}
                    className="w-full bg-luxury-gold hover:bg-luxury-gold-dark text-luxury-black font-mono text-xs tracking-widest uppercase font-bold py-3.5 rounded transition-all duration-300 shadow-lg cursor-pointer"
                  >
                    Checkout & Coordinate Delivery
                  </button>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ATELIER GALLERY LIGHTBOX MODAL */}
      <AnimatePresence>
        {selectedGalleryImage && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-luxury-black/95 backdrop-blur-md">
            {/* Clickable Backdrop to close */}
            <div className="absolute inset-0 cursor-zoom-out" onClick={() => setSelectedGalleryImage(null)} />

            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 30 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-4xl rounded-2xl bg-luxury-black border border-luxury-gold/45 p-4 md:p-6 shadow-[0_0_80px_rgba(212,175,55,0.18)] text-left overflow-hidden z-10 grid md:grid-cols-12 gap-6 max-h-[95vh] overflow-y-auto"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedGalleryImage(null)}
                className="absolute top-4 right-4 z-20 w-8 h-8 rounded-full border border-luxury-gold/30 bg-luxury-black/80 text-luxury-gold hover:bg-luxury-gold hover:text-luxury-black flex items-center justify-center transition-all cursor-pointer"
              >
                <X size={16} />
              </button>

              {/* Left Side: Large Visual Showcase */}
              <div className="md:col-span-8 relative aspect-[4/3] rounded-xl overflow-hidden border border-luxury-gold/15 bg-luxury-charcoal">
                <img
                  src={selectedGalleryImage.url}
                  alt={selectedGalleryImage.title}
                  className="w-full h-full object-cover transition-transform duration-[10s] scale-102 hover:scale-108"
                  referrerPolicy="no-referrer"
                />
                {/* Glowing border mimicking the arch mirrors */}
                <div className="absolute inset-0 border-2 border-luxury-gold/20 pointer-events-none rounded-xl" />
                <div className="absolute inset-0 bg-gradient-to-t from-luxury-black/70 via-transparent to-transparent pointer-events-none" />
                <span className="absolute bottom-4 left-4 font-mono text-[8px] text-luxury-gold bg-luxury-black/60 px-3 py-1 rounded-full border border-luxury-gold/20 tracking-widest uppercase">
                  Rudra Real-Life Chamber View
                </span>
              </div>

              {/* Right Side: Details & Walkthrough Explanations */}
              <div className="md:col-span-4 flex flex-col justify-between space-y-6 py-2">
                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <span className="font-mono text-[9px] text-luxury-gold tracking-widest uppercase block animate-pulse">
                      Atelier Exploration
                    </span>
                    <h3 className="font-cinzel text-xl font-bold text-luxury-white tracking-wide">
                      {selectedGalleryImage.title}
                    </h3>
                  </div>

                  <div className="w-12 h-[1px] bg-luxury-gold/50" />

                  <p className="font-sans text-xs text-luxury-gray leading-relaxed">
                    {selectedGalleryImage.desc}
                  </p>

                  <div className="space-y-3 bg-luxury-charcoal/30 border border-luxury-gold/10 rounded-xl p-4">
                    <h4 className="font-cinzel text-[10px] text-luxury-gold tracking-widest uppercase font-bold flex items-center gap-1.5">
                      <Sparkle size={10} className="animate-spin-slow text-luxury-gold" /> Design Highlight
                    </h4>
                    <p className="font-sans text-[10px] text-luxury-beige-dark leading-relaxed">
                      Captured directly in our actual salon. We utilize premium, high-density comfort chairs, ambient golden LED arrays for clean rendering, and neat specialized vanity desks to provide unmatched physical luxury.
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-luxury-gold/15 space-y-3">
                  <div className="flex justify-between items-center text-[10px] font-mono text-luxury-gray">
                    <span>SECTOR-104, NOIDA</span>
                    <span className="text-emerald-400 font-bold flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" /> VERIFIED SANCTUARY
                    </span>
                  </div>
                  <button
                    onClick={() => {
                      setSelectedGalleryImage(null);
                      const reserveSection = document.getElementById("reserve");
                      if (reserveSection) reserveSection.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="w-full bg-luxury-gold hover:bg-luxury-gold-dark text-luxury-black font-mono text-[10px] tracking-widest uppercase font-bold py-3 rounded transition-all cursor-pointer flex items-center justify-center gap-2"
                  >
                    Reserve Treatment in this Space <ArrowRight size={12} />
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* QUICK VIEW DETAILS MODAL */}
      <AnimatePresence>
        {quickViewProduct && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-luxury-black/90 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-2xl rounded-2xl bg-luxury-black border border-luxury-gold/30 p-6 md:p-8 grid md:grid-cols-2 gap-6 overflow-hidden max-h-[90vh] overflow-y-auto"
            >
              {/* Close */}
              <button
                onClick={() => setQuickViewProduct(null)}
                className="absolute top-4 right-4 text-luxury-gray hover:text-luxury-gold transition-colors cursor-pointer"
              >
                <X size={20} />
              </button>

              {/* Left Column Image */}
              <div className="aspect-square rounded-xl overflow-hidden bg-luxury-charcoal border border-luxury-gold/10">
                <img
                  src={quickViewProduct.imageUrl}
                  alt={quickViewProduct.name}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Right Column Details */}
              <div className="flex flex-col justify-between space-y-4 pt-4 md:pt-0">
                <div className="space-y-2">
                  <span className="font-mono text-[9px] text-luxury-gold tracking-widest uppercase">
                    {quickViewProduct.category} Ritual Formulation
                  </span>
                  <h3 className="font-serif text-lg font-bold text-luxury-white">
                    {quickViewProduct.name}
                  </h3>
                  
                  <div className="flex gap-4 items-center font-mono text-[10px] text-luxury-beige-dark bg-luxury-charcoal/50 px-3 py-1.5 rounded w-fit border border-luxury-gold/5">
                    <span>VOLUME: {quickViewProduct.volume}</span>
                    <span className="border-l border-luxury-gold/20 pl-4 flex items-center gap-1 text-luxury-gold">
                      <Star className="fill-current" size={10} /> {quickViewProduct.rating}
                    </span>
                  </div>

                  <p className="font-sans text-xs text-luxury-gray leading-relaxed pt-2">
                    {quickViewProduct.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-luxury-gold/15 flex justify-between items-center font-mono">
                  <span className="text-lg font-bold text-luxury-gold">${quickViewProduct.price}</span>
                  <button
                    onClick={() => {
                      handleAddToCart(quickViewProduct);
                      setQuickViewProduct(null);
                    }}
                    className="bg-luxury-gold hover:bg-luxury-gold-dark text-luxury-black font-mono text-[10px] tracking-widest uppercase font-semibold px-4 py-2.5 rounded transition-all cursor-pointer"
                  >
                    Add To Apothecary Bag
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* SERVICE REVIEWS MODAL */}
      <AnimatePresence>
        {selectedReviewsService && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-luxury-black/90 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="relative w-full max-w-xl rounded-2xl bg-luxury-black border border-luxury-gold/30 p-6 md:p-8 flex flex-col overflow-hidden max-h-[85vh] shadow-[0_0_50px_rgba(212,175,55,0.1)] text-left"
            >
              {/* Luxury Accent Lines */}
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-luxury-gold to-transparent" />
              
              {/* Close Button */}
              <button
                onClick={() => setSelectedReviewsService(null)}
                className="absolute top-4 right-4 text-luxury-gray hover:text-luxury-gold transition-colors duration-200 cursor-pointer"
              >
                <X size={20} />
              </button>

              {/* Modal Header */}
              <div className="border-b border-luxury-gold/15 pb-4 mb-4 text-center space-y-1.5 shrink-0">
                <span className="font-mono text-[9px] text-luxury-gold tracking-widest uppercase">
                  {selectedReviewsService.category} Treatment Chronicles
                </span>
                <h3 className="font-cinzel text-xl font-bold text-luxury-white uppercase tracking-widest">
                  {selectedReviewsService.name}
                </h3>
                
                {/* Overall Stats */}
                {(() => {
                  const stats = getServiceRatingStats(selectedReviewsService.id);
                  return (
                    <div className="flex items-center justify-center gap-2 mt-2">
                      <div className="flex text-luxury-gold">
                        {[...Array(5)].map((_, idx) => (
                          <Star
                            key={idx}
                            size={12}
                            className={idx < Math.round(stats.average) ? "fill-luxury-gold text-luxury-gold" : "text-luxury-gold/20"}
                          />
                        ))}
                      </div>
                      <span className="font-mono text-xs text-luxury-gold font-bold">{stats.average.toFixed(1)}</span>
                      <span className="font-sans text-[10px] text-luxury-gray">({stats.count} Verified Reviews)</span>
                    </div>
                  );
                })()}
              </div>

              {/* Reviews List (Scrollable) */}
              <div className="flex-1 overflow-y-auto space-y-4 pr-1 scrollbar-thin">
                {(() => {
                  const serviceReviews = reviews.filter(r => r.serviceId === selectedReviewsService.id);
                  
                  if (serviceReviews.length === 0) {
                    return (
                      <div className="py-8 text-center space-y-3">
                        <p className="font-serif text-sm italic text-luxury-beige leading-relaxed max-w-sm mx-auto">
                          "All digital sanctuary logs for this specific treatment are currently being curated. Historical logs record an immaculate rating."
                        </p>
                        <a
                          href="#reserve"
                          onClick={() => setSelectedReviewsService(null)}
                          className="inline-block border border-luxury-gold text-luxury-gold hover:bg-luxury-gold hover:text-luxury-black font-mono text-[10px] tracking-widest uppercase px-5 py-2.5 rounded transition-all duration-300"
                        >
                          Book & Leave the First Review
                        </a>
                      </div>
                    );
                  }

                  return serviceReviews.map((rev) => (
                    <div
                      key={rev.id}
                      className="p-4 rounded-lg bg-luxury-charcoal/30 border border-luxury-gold/10 space-y-2.5 hover:border-luxury-gold/20 transition-all duration-300"
                    >
                      <div className="flex justify-between items-start gap-4">
                        <div>
                          <h5 className="font-serif text-xs font-bold text-luxury-white flex items-center gap-1.5">
                            {rev.clientName}
                            <span className="font-mono text-[8px] bg-luxury-gold/10 text-luxury-gold px-1 py-0.5 rounded uppercase border border-luxury-gold/15 tracking-wide">
                              Verified Guest
                            </span>
                          </h5>
                          {rev.expertName && (
                            <p className="font-mono text-[9px] text-luxury-gray mt-0.5">
                              Specialist: <span className="text-luxury-gold">{rev.expertName}</span>
                            </p>
                          )}
                        </div>
                        <span className="font-mono text-[9px] text-luxury-gray shrink-0">
                          {new Date(rev.createdAt).toLocaleDateString(undefined, {
                            month: "short",
                            day: "numeric",
                            year: "numeric"
                          })}
                        </span>
                      </div>

                      <div className="flex text-luxury-gold gap-0.5">
                        {[...Array(5)].map((_, idx) => (
                          <Star
                            key={idx}
                            size={10}
                            className={idx < rev.rating ? "fill-luxury-gold text-luxury-gold" : "text-luxury-gold/20"}
                          />
                        ))}
                      </div>

                      <p className="font-sans text-xs text-luxury-beige leading-relaxed italic">
                        "{rev.comment}"
                      </p>
                    </div>
                  ));
                })()}
              </div>

              {/* Action Button */}
              <div className="border-t border-luxury-gold/15 pt-4 mt-4 shrink-0 flex justify-between items-center">
                <span className="font-mono text-[9px] text-luxury-gray uppercase tracking-widest">RUDRA CHRONICLES</span>
                <a
                  href="#reserve"
                  onClick={() => setSelectedReviewsService(null)}
                  className="bg-luxury-gold hover:bg-luxury-gold-dark text-luxury-black font-mono text-[10px] tracking-widest uppercase font-semibold px-4 py-2.5 rounded transition-all cursor-pointer"
                >
                  Reserve Treatment
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Footer component */}
      <Footer darkMode={darkMode} />

      {/* Custom Ultra-Premium Cursor Dots & Rings */}
      <div
        className="fixed pointer-events-none z-50 transition-transform duration-75 ease-out hidden md:block"
        style={{
          left: `${viewportMouse.x}px`,
          top: `${viewportMouse.y}px`,
          transform: "translate(-50%, -50%)",
        }}
      >
        <div className={`w-2 h-2 rounded-full bg-luxury-gold transition-all duration-300 ${
          isHoveringClickable ? "scale-150 bg-luxury-gold-dark" : "scale-100"
        }`} />
      </div>

      <div
        className="fixed pointer-events-none z-50 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hidden md:block"
        style={{
          left: `${viewportMouse.x}px`,
          top: `${viewportMouse.y}px`,
          transform: "translate(-50%, -50%)",
        }}
      >
        <div className={`rounded-full border border-luxury-gold/40 transition-all duration-300 flex items-center justify-center ${
          isHoveringClickable ? "w-12 h-12 bg-luxury-gold/10 border-luxury-gold scale-110" : "w-8 h-8 bg-transparent"
        }`} />
      </div>

      <div
        className="fixed pointer-events-none z-40 w-[150px] h-[150px] rounded-full bg-luxury-gold/5 filter blur-2xl -translate-x-1/2 -translate-y-1/2 transition-all duration-500 ease-[cubic-bezier(0.1,0.8,0.2,1)] hidden md:block"
        style={{
          left: `${viewportMouse.x}px`,
          top: `${viewportMouse.y}px`,
        }}
      />
    </div>
  );
}
