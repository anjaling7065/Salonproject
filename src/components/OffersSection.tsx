import React, { useState, useEffect } from "react";
import { Sparkles, Gift, Clock, Send, ShieldCheck, Mail } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function OffersSection() {
  // Dynamic Countdown Timer (Counts down to the end of the current month)
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date();
      // End of current month
      const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59);
      const difference = endOfMonth.getTime() - now.getTime();

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      }
    };

    calculateTimeLeft();
    const interval = setInterval(calculateTimeLeft, 1000);
    return () => clearInterval(interval);
  }, []);

  // Interactive Gift Card state
  const [giftValue, setGiftValue] = useState<number>(250);
  const [recipientName, setRecipientName] = useState("");
  const [recipientEmail, setRecipientEmail] = useState("");
  const [personalMessage, setPersonalMessage] = useState("");
  const [purchasedCode, setPurchasedCode] = useState<string | null>(null);
  const [isPurchasing, setIsPurchasing] = useState(false);

  const handlePurchaseGiftCard = (e: React.FormEvent) => {
    e.preventDefault();
    if (!recipientName.trim() || !recipientEmail.trim()) return;

    setIsPurchasing(true);

    // Simulate luxury purchase transaction
    setTimeout(() => {
      const randomCode = "RUDRA-" + Math.floor(1000 + Math.random() * 9000) + "-GIFT";
      setPurchasedCode(randomCode);
      setIsPurchasing(false);
    }, 2000);
  };

  return (
    <div className="space-y-12">
      {/* Promo Grid with Countdown */}
      <div className="grid lg:grid-cols-12 gap-8 items-center">
        {/* Left: Dynamic Banner Card */}
        <div className="lg:col-span-7 p-8 rounded-xl border border-luxury-gold/30 bg-gradient-to-br from-luxury-black via-luxury-charcoal to-luxury-black relative overflow-hidden flex flex-col gap-6 group hover:border-luxury-gold transition-all duration-500 shadow-xl">
          {/* Accent glow */}
          <div className="absolute -top-24 -right-24 w-48 h-48 rounded-full bg-luxury-gold/10 blur-3xl pointer-events-none" />

          <div>
            <span className="font-mono text-[9px] text-luxury-gold tracking-widest uppercase border border-luxury-gold/30 px-2.5 py-1 rounded bg-luxury-gold/5 w-fit">
              Seasonal Promotion
            </span>
            <h4 className="font-cinzel text-xl md:text-2xl text-luxury-white tracking-widest mt-4">
              Summer Solstice Wellness Escape
            </h4>
            <p className="font-serif text-xs md:text-sm text-luxury-beige leading-relaxed mt-3 italic">
              "An extraordinary 3-hour journey designed to revitalize, shield, and deeply illuminate. Includes our Sovereign Cellular Facial, 24K Caviar Hair Spa, and full-body Himalayan Hot Stone Therapy with bespoke micro-nutritive serums."
            </p>
          </div>

          {/* Pricing removed per request */}

          {/* Countdown timer UI */}
          <div>
            <span className="font-mono text-[10px] text-luxury-gray uppercase tracking-widest flex items-center gap-1.5 mb-3">
              <Clock size={12} className="text-luxury-gold" /> Offer Expires In:
            </span>
            <div className="grid grid-cols-4 gap-3 max-w-sm text-center">
              {[
                { label: "DAYS", val: timeLeft.days },
                { label: "HOURS", val: timeLeft.hours },
                { label: "MINS", val: timeLeft.minutes },
                { label: "SECS", val: timeLeft.seconds },
              ].map((t, index) => (
                <div key={index} className="p-2 bg-luxury-charcoal border border-luxury-gold/10 rounded">
                  <span className="block font-mono text-lg md:text-xl font-bold text-luxury-gold">
                    {String(t.val).padStart(2, "0")}
                  </span>
                  <span className="block text-[8px] text-luxury-gray mt-0.5 tracking-wider">{t.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Premium Interactive Gift Card Customizer */}
        <div className="lg:col-span-5 p-6 rounded-xl border border-luxury-gold/20 bg-luxury-charcoal/30 backdrop-blur-md">
          <div className="flex items-center gap-3 border-b border-luxury-gold/10 pb-4 mb-6">
            <div className="w-8 h-8 rounded-full bg-luxury-gold/15 flex items-center justify-center text-luxury-gold border border-luxury-gold/20">
              <Gift size={14} />
            </div>
            <div>
              <h4 className="font-cinzel text-xs font-semibold text-luxury-white tracking-widest uppercase">
                Bespoke Gift Cards
              </h4>
              <p className="text-[9px] text-luxury-gold font-mono tracking-wider">
                GIFT THE LUXURY OF TIME
              </p>
            </div>
          </div>

          <AnimatePresence mode="wait">
            {!purchasedCode ? (
              <motion.form
                key="gift-card-form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handlePurchaseGiftCard}
                className="space-y-4"
              >
                {/* Gift Value Selector */}
                <div>
                  <label className="block font-mono text-[9px] text-luxury-gold tracking-widest uppercase mb-2">
                    Select Gift Value
                  </label>
                  <div className="grid grid-cols-4 gap-2">
                    {[100, 250, 500, 1000].map((v) => (
                      <button
                        key={v}
                        type="button"
                        onClick={() => setGiftValue(v)}
                        className={`p-2 font-mono text-xs border rounded transition-all duration-300 cursor-pointer ${
                          giftValue === v
                            ? "bg-luxury-gold border-luxury-gold text-luxury-black font-semibold"
                            : "border-luxury-gold/15 text-luxury-beige hover:border-luxury-gold hover:text-luxury-gold"
                        }`}
                      >
                        ${v}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Guest Details */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-mono text-[9px] text-luxury-gold tracking-widest uppercase mb-1">
                      Recipient Name
                    </label>
                    <input
                      type="text"
                      required
                      value={recipientName}
                      onChange={(e) => setRecipientName(e.target.value)}
                      placeholder="Diana Prince"
                      className="w-full bg-luxury-charcoal border border-luxury-gold/20 text-luxury-beige text-xs rounded p-2.5 focus:outline-none focus:border-luxury-gold transition-colors duration-200"
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-[9px] text-luxury-gold tracking-widest uppercase mb-1">
                      Recipient Email
                    </label>
                    <input
                      type="email"
                      required
                      value={recipientEmail}
                      onChange={(e) => setRecipientEmail(e.target.value)}
                      placeholder="diana@example.com"
                      className="w-full bg-luxury-charcoal border border-luxury-gold/20 text-luxury-beige text-xs rounded p-2.5 focus:outline-none focus:border-luxury-gold transition-colors duration-200"
                    />
                  </div>
                </div>

                {/* Personal message */}
                <div>
                  <label className="block font-mono text-[9px] text-luxury-gold tracking-widest uppercase mb-1">
                    Bespoke Note
                  </label>
                  <textarea
                    rows={2}
                    value={personalMessage}
                    onChange={(e) => setPersonalMessage(e.target.value)}
                    placeholder="Wishing you a beautiful, restorative escape..."
                    className="w-full bg-luxury-charcoal border border-luxury-gold/20 text-luxury-beige text-xs rounded p-2.5 focus:outline-none focus:border-luxury-gold transition-colors duration-200 resize-none"
                  />
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={isPurchasing}
                  className="w-full bg-luxury-gold hover:bg-luxury-gold-dark text-luxury-black font-mono text-xs tracking-widest uppercase font-semibold py-3 rounded transition-all duration-300 disabled:opacity-50 cursor-pointer flex items-center justify-center gap-2"
                >
                  {isPurchasing ? (
                    <>
                      <Sparkles className="animate-spin" size={14} /> Processing Transaction...
                    </>
                  ) : (
                    <>
                      <Send size={14} /> Generate Digital Gift Card
                    </>
                  )}
                </button>
              </motion.form>
            ) : (
              /* Success Card layout */
              <motion.div
                key="gift-card-success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="text-center py-6 space-y-6"
              >
                {/* Virtual Golden Gift Card Mockup */}
                <div className="p-6 rounded-xl border border-luxury-gold/40 bg-gradient-to-r from-[#1c1c1c] to-[#2c220a] shadow-xl text-left relative overflow-hidden aspect-[1.58/1] flex flex-col justify-between max-w-sm mx-auto">
                  <div className="flex justify-between items-start">
                    <span className="font-cinzel text-[11px] text-luxury-gold tracking-widest uppercase">
                      Rudra Gift Card
                    </span>
                    <span className="font-mono text-lg font-bold text-luxury-white">${giftValue}</span>
                  </div>

                  <div className="space-y-1">
                    <span className="block font-mono text-[8px] text-luxury-gray uppercase">GIFT CODE</span>
                    <span className="block font-mono text-sm tracking-wider font-semibold text-luxury-gold">
                      {purchasedCode}
                    </span>
                  </div>

                  <div className="flex justify-between items-end border-t border-luxury-gold/20 pt-2 font-mono text-[8px] text-luxury-beige-dark">
                    <span>FOR: {recipientName.toUpperCase()}</span>
                    <span>SANCTUARY SPA VOUCHER</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <span className="font-mono text-[9px] text-luxury-gold tracking-widest uppercase flex items-center justify-center gap-1.5">
                    <ShieldCheck size={12} /> Despatched successfully
                  </span>
                  <p className="font-serif text-xs text-luxury-beige leading-relaxed max-w-xs mx-auto">
                    "We have dispatched the luxury digital gift card containing your personal note to {recipientEmail}."
                  </p>
                </div>

                <button
                  onClick={() => setPurchasedCode(null)}
                  className="border border-luxury-gold text-luxury-gold hover:text-luxury-white font-mono text-[10px] tracking-widest uppercase px-6 py-2 rounded transition-colors duration-300 cursor-pointer"
                >
                  Purchase Another
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
