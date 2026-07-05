import React, { useState, useEffect } from "react";
import { SERVICES, EXPERTS } from "../data";
import { Service, Expert, Booking } from "../types";
import { Calendar, Clock, User, Scissors, Check, Eye, Trash2, Sparkles, Star, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function BookingSection() {
  // Booking Wizard States
  const [step, setStep] = useState(1);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [selectedExpert, setSelectedExpert] = useState<Expert | null>(null);
  const [selectedDate, setSelectedDate] = useState<string>("");
  const [selectedTime, setSelectedTime] = useState<string>("");
  const [clientName, setClientName] = useState("");
  const [clientEmail, setClientEmail] = useState("");
  const [clientPhone, setClientPhone] = useState("");
  const [specialNotes, setSpecialNotes] = useState("");

  // System State
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [showBookingsList, setShowBookingsList] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState<Booking | null>(null);

  // Review Modal States
  const [reviewModalBooking, setReviewModalBooking] = useState<Booking | null>(null);
  const [reviewRating, setReviewRating] = useState<number>(5);
  const [reviewComment, setReviewComment] = useState<string>("");
  const [reviewClientName, setReviewClientName] = useState<string>("");
  const [reviewClientEmail, setReviewClientEmail] = useState<string>("");
  const [reviewSubmitting, setReviewSubmitting] = useState<boolean>(false);
  const [reviewSuccess, setReviewSuccess] = useState<boolean>(false);

  // Load existing bookings from localStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem("rudra_salon_bookings");
      if (stored) {
        setBookings(JSON.parse(stored));
      }
    } catch (e) {
      console.error("Failed to load bookings", e);
    }
  }, []);

  // Save bookings helper
  const saveBookings = (newBookings: Booking[]) => {
    setBookings(newBookings);
    localStorage.setItem("rudra_salon_bookings", JSON.stringify(newBookings));
  };

  const categories = [
    { id: "all", label: "All Hair Rituals" },
    { id: "cut-style", label: "Cuts & Styling" },
    { id: "color-highlights", label: "Color & Balayage" },
    { id: "treatment-spa", label: "Treatments & Spa" },
    { id: "extensions-bridal", label: "Extensions & Bridal" },
    { id: "grooming", label: "Men's & Beard" },
  ];

  const filteredServices = selectedCategory === "all"
    ? SERVICES
    : SERVICES.filter((s) => s.category === selectedCategory);

  // Time Slots
  const timeSlots = [
    "09:00 AM", "10:30 AM", "12:00 PM", "01:30 PM", "03:00 PM", "04:30 PM", "06:00 PM", "07:30 PM"
  ];

  // Min Date set to today
  const todayStr = new Date().toISOString().split("T")[0];

  const handleServiceSelect = (service: Service) => {
    setSelectedService(service);
    setStep(2); // Auto-advance to expert choice
  };

  const handleExpertSelect = (expert: Expert) => {
    setSelectedExpert(expert);
    setStep(3); // Auto-advance to date picker
  };

  const handleDateTimeConfirm = () => {
    if (selectedDate && selectedTime) {
      setStep(4); // Advance to client details
    }
  };

  const handleFinalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedService || !selectedExpert || !selectedDate || !selectedTime || !clientName || !clientEmail || !clientPhone) {
      return;
    }

    const newBooking: Booking = {
      id: "book_" + Math.random().toString(36).substr(2, 9),
      serviceId: selectedService.id,
      expertId: selectedExpert.id,
      date: selectedDate,
      time: selectedTime,
      clientName,
      clientEmail,
      clientPhone,
      specialNotes,
      createdAt: new Date().toISOString(),
    };

    const updatedBookings = [...bookings, newBooking];
    saveBookings(updatedBookings);
    setBookingSuccess(newBooking);
    
    // Reset form states
    setStep(1);
    setSelectedCategory("all");
    setSelectedService(null);
    setSelectedExpert(null);
    setSelectedDate("");
    setSelectedTime("");
    setClientName("");
    setClientEmail("");
    setClientPhone("");
    setSpecialNotes("");
  };

  const handleDeleteBooking = (id: string) => {
    const updated = bookings.filter((b) => b.id !== id);
    saveBookings(updated);
  };

  const handleOpenReviewModal = (booking: Booking) => {
    setReviewModalBooking(booking);
    setReviewRating(5);
    setReviewComment("");
    setReviewClientName(booking.clientName);
    setReviewClientEmail(booking.clientEmail);
    setReviewSuccess(false);
  };

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewModalBooking || !reviewClientName || !reviewComment) return;

    setReviewSubmitting(true);
    const serviceObj = SERVICES.find(s => s.id === reviewModalBooking.serviceId);
    const expertObj = EXPERTS.find(exp => exp.id === reviewModalBooking.expertId);

    try {
      const response = await fetch("/api/reviews", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          serviceId: reviewModalBooking.serviceId,
          serviceName: serviceObj?.name || "Bespoke Treatment",
          clientName: reviewClientName,
          clientEmail: reviewClientEmail,
          rating: reviewRating,
          comment: reviewComment,
          expertId: reviewModalBooking.expertId,
          expertName: expertObj?.name || ""
        })
      });

      if (response.ok) {
        setReviewSuccess(true);
        // Dispatch the custom event to notify App.tsx to reload reviews
        window.dispatchEvent(new Event("rudra_review_submitted"));
        setTimeout(() => {
          setReviewModalBooking(null);
          setReviewSuccess(false);
        }, 2500);
      } else {
        console.error("Failed to submit review server-side");
      }
    } catch (err) {
      console.error("Error submitting review:", err);
    } finally {
      setReviewSubmitting(false);
    }
  };

  return (
    <div className="relative">
      {/* Top Controls: Toggle bookings list */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <span className="font-mono text-xs text-luxury-gold tracking-widest uppercase">Concierge Panel</span>
          <h3 className="font-cinzel text-2xl text-luxury-white mt-1">Bespoke Appointments</h3>
        </div>
        <button
          onClick={() => setShowBookingsList(!showBookingsList)}
          className="flex items-center gap-2 border border-luxury-gold/30 hover:border-luxury-gold text-luxury-gold hover:text-luxury-white px-4 py-2 text-xs font-mono tracking-wider uppercase rounded transition-all duration-300 cursor-pointer bg-luxury-black/40"
        >
          {showBookingsList ? (
            <>
              <Scissors size={14} /> Book a Treatment
            </>
          ) : (
            <>
              <Eye size={14} /> My Bookings ({bookings.length})
            </>
          )}
        </button>
      </div>

      <AnimatePresence mode="wait">
        {showBookingsList ? (
          /* Bookings List View */
          <motion.div
            key="bookings-list"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            className="p-6 rounded-xl border border-luxury-gold/15 bg-luxury-charcoal/40 backdrop-blur-md"
          >
            <h4 className="font-cinzel text-lg text-luxury-white tracking-widest mb-6 border-b border-luxury-gold/10 pb-4">
              Your Scheduled Treatments
            </h4>

            {bookings.length === 0 ? (
              <div className="text-center py-12">
                <Calendar size={40} className="mx-auto text-luxury-gray/40 mb-4" />
                <p className="font-serif text-lg text-luxury-beige italic">No scheduled appointments found.</p>
                <p className="font-sans text-xs text-luxury-gray mt-2 max-w-xs mx-auto leading-relaxed">
                  Treat yourself to one of our world-class treatments by opening the booking form.
                </p>
                <button
                  onClick={() => setShowBookingsList(false)}
                  className="mt-6 border border-luxury-gold text-luxury-gold hover:bg-luxury-gold hover:text-luxury-black px-6 py-2.5 text-xs font-mono tracking-widest uppercase rounded transition-all duration-300 cursor-pointer"
                >
                  Explore Rituals
                </button>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 gap-6">
                {bookings.map((booking) => {
                  const s = SERVICES.find((service) => service.id === booking.serviceId);
                  const e = EXPERTS.find((expert) => expert.id === booking.expertId);
                  return (
                    <div
                      key={booking.id}
                      className="p-5 rounded-lg border border-luxury-gold/10 bg-luxury-black/60 relative group hover:border-luxury-gold/30 transition-all duration-300"
                    >
                      <button
                        onClick={() => handleDeleteBooking(booking.id)}
                        className="absolute top-4 right-4 text-luxury-gray hover:text-red-500 transition-colors duration-200 cursor-pointer"
                        title="Cancel Appointment"
                      >
                        <Trash2 size={16} />
                      </button>
                      <div className="flex gap-4">
                        <img
                          src={s?.imageUrl}
                          alt={s?.name}
                          className="w-16 h-16 rounded object-cover border border-luxury-gold/10 shrink-0"
                          referrerPolicy="no-referrer"
                        />
                        <div className="flex-1 min-w-0">
                          <span className="font-mono text-[9px] text-luxury-gold tracking-widest uppercase">
                            {booking.id.toUpperCase()}
                          </span>
                          <h5 className="font-serif text-sm font-semibold text-luxury-white truncate mt-1">
                            {s?.name}
                          </h5>
                          <p className="text-xs text-luxury-gray font-sans truncate mt-0.5">
                            Expert: <span className="text-luxury-gold">{e?.name}</span>
                          </p>
                          <div className="flex gap-4 mt-3 font-mono text-[10px] text-luxury-beige-dark bg-luxury-charcoal/60 px-3 py-1.5 rounded w-fit border border-luxury-gold/5">
                            <span className="flex items-center gap-1.5">
                              <Calendar size={12} className="text-luxury-gold" /> {booking.date}
                            </span>
                            <span className="flex items-center gap-1.5 border-l border-luxury-gold/20 pl-4">
                              <Clock size={12} className="text-luxury-gold" /> {booking.time}
                            </span>
                          </div>
                        </div>
                      </div>
                      
                      {/* Review Action */}
                      <div className="mt-4 pt-3 border-t border-luxury-gold/10 flex justify-end">
                        <button
                          onClick={() => handleOpenReviewModal(booking)}
                          className="flex items-center gap-1.5 text-luxury-gold hover:text-luxury-white text-[10px] font-mono tracking-widest uppercase transition-all duration-200 cursor-pointer"
                        >
                          <Star size={12} className="fill-luxury-gold" /> Leave a Review
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </motion.div>
        ) : bookingSuccess ? (
          /* Booking Success Screen */
          <motion.div
            key="booking-success"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="p-8 text-center rounded-xl border-2 border-luxury-gold/30 bg-luxury-black max-w-xl mx-auto shadow-2xl relative overflow-hidden"
          >
            {/* Ambient luxury particles */}
            <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-luxury-gold via-luxury-white to-luxury-gold animate-pulse" />
            <div className="w-16 h-16 bg-luxury-gold/10 border-2 border-luxury-gold text-luxury-gold rounded-full flex items-center justify-center mx-auto mb-6">
              <Check size={32} className="animate-bounce" />
            </div>

            <span className="font-mono text-xs text-luxury-gold tracking-widest uppercase">Reservation Confirmed</span>
            <h4 className="font-cinzel text-2xl text-luxury-white mt-2 mb-4">Your Sanctuary Awaits</h4>
            
            <p className="font-serif text-sm italic text-luxury-beige leading-relaxed max-w-md mx-auto mb-6">
              "We have reserved your private suite for {SERVICES.find(s => s.id === bookingSuccess.serviceId)?.name}. Our masters are preparing custom serums for your arrival."
            </p>

            <div className="bg-luxury-charcoal/80 border border-luxury-gold/15 rounded-lg p-5 text-left mb-8 max-w-md mx-auto space-y-3 font-sans text-xs">
              <div className="flex justify-between border-b border-luxury-gold/10 pb-2">
                <span className="text-luxury-gray">Service Treatment</span>
                <span className="text-luxury-white font-medium">{SERVICES.find(s => s.id === bookingSuccess.serviceId)?.name}</span>
              </div>
              <div className="flex justify-between border-b border-luxury-gold/10 pb-2">
                <span className="text-luxury-gray">Beauty Specialist</span>
                <span className="text-luxury-white font-medium">{EXPERTS.find(e => e.id === bookingSuccess.expertId)?.name}</span>
              </div>
              <div className="flex justify-between border-b border-luxury-gold/10 pb-2">
                <span className="text-luxury-gray">Date & Time</span>
                <span className="text-luxury-gold font-mono font-medium">{bookingSuccess.date} @ {bookingSuccess.time}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-luxury-gray">Guest Name</span>
                <span className="text-luxury-white">{bookingSuccess.clientName}</span>
              </div>
            </div>

            <div className="mb-8 bg-luxury-gold/5 border border-luxury-gold/20 rounded-lg p-4 max-w-md mx-auto flex flex-col items-center gap-2.5">
              <p className="font-sans text-[11px] text-luxury-beige leading-relaxed">
                Already experienced L'Aura in the past? Rate your treatment!
              </p>
              <button
                onClick={() => {
                  const savedSuccess = bookingSuccess;
                  setBookingSuccess(null);
                  handleOpenReviewModal(savedSuccess);
                }}
                className="flex items-center gap-1.5 text-luxury-gold hover:text-luxury-white text-xs font-mono tracking-widest uppercase transition-all duration-200 cursor-pointer bg-luxury-black/30 border border-luxury-gold/30 px-4 py-2 rounded hover:border-luxury-gold"
              >
                <Star size={13} className="fill-luxury-gold text-luxury-gold" /> Rate & Review Now
              </button>
            </div>

            <div className="flex justify-center gap-4">
              <button
                onClick={() => setBookingSuccess(null)}
                className="bg-luxury-gold hover:bg-luxury-gold-dark text-luxury-black font-mono text-xs tracking-widest uppercase font-semibold px-6 py-3 rounded transition-colors duration-300 cursor-pointer"
              >
                Done
              </button>
              <button
                onClick={() => {
                  setBookingSuccess(null);
                  setShowBookingsList(true);
                }}
                className="border border-luxury-gold text-luxury-gold hover:text-luxury-white px-6 py-3 font-mono text-xs tracking-widest uppercase rounded transition-colors duration-300 cursor-pointer"
              >
                View All
              </button>
            </div>
          </motion.div>
        ) : (
          /* Booking Wizard View */
          <motion.div
            key="booking-wizard"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="grid lg:grid-cols-3 gap-8"
          >
            {/* Left: Step Indicators & Input Columns */}
            <div className="lg:col-span-2 space-y-6">
              {/* Step Headers */}
              <div className="grid grid-cols-4 gap-2 pb-4 border-b border-luxury-gold/10">
                {[1, 2, 3, 4].map((sNum) => {
                  const labels = ["Ritual", "Expert", "Schedule", "Confirm"];
                  const isActive = step === sNum;
                  const isCompleted = step > sNum;
                  return (
                    <div
                      key={sNum}
                      onClick={() => sNum < step && setStep(sNum)}
                      className={`text-center flex flex-col gap-1 cursor-pointer transition-opacity duration-300 ${
                        sNum < step ? "opacity-100" : isActive ? "opacity-100" : "opacity-40"
                      }`}
                    >
                      <div className="h-1 rounded bg-luxury-charcoal relative">
                        {(isActive || isCompleted) && (
                          <motion.div
                            className="absolute inset-y-0 left-0 bg-luxury-gold rounded"
                            initial={{ width: 0 }}
                            animate={{ width: "100%" }}
                            transition={{ duration: 0.3 }}
                          />
                        )}
                      </div>
                      <span className="font-mono text-[9px] tracking-wider uppercase mt-1">Step {sNum}</span>
                      <span className="font-serif text-[10px] md:text-xs text-luxury-white tracking-widest font-medium">
                        {labels[sNum - 1]}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Wizard Screens */}
              <AnimatePresence mode="wait">
                {step === 1 && (
                  /* Step 1: Select Service */
                  <motion.div
                    key="step-1"
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    className="space-y-6"
                  >
                    {/* Category Filter */}
                    <div className="flex flex-wrap gap-2">
                      {categories.map((cat) => (
                        <button
                          key={cat.id}
                          onClick={() => setSelectedCategory(cat.id)}
                          className={`px-4 py-2 text-xs font-mono tracking-wider uppercase border rounded-full transition-all duration-300 cursor-pointer ${
                            selectedCategory === cat.id
                              ? "bg-luxury-gold border-luxury-gold text-luxury-black font-medium"
                              : "border-luxury-gold/20 text-luxury-beige hover:border-luxury-gold hover:text-luxury-gold"
                          }`}
                        >
                          {cat.label}
                        </button>
                      ))}
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4 max-h-[350px] overflow-y-auto pr-2">
                      {filteredServices.map((service) => (
                        <div
                          key={service.id}
                          onClick={() => handleServiceSelect(service)}
                          className={`p-4 rounded-lg border cursor-pointer transition-all duration-300 flex justify-between gap-4 ${
                            selectedService?.id === service.id
                              ? "bg-luxury-gold/5 border-luxury-gold shadow-[0_0_15px_rgba(212,175,55,0.1)]"
                              : "border-luxury-gold/10 bg-luxury-charcoal/30 hover:border-luxury-gold/40 hover:bg-luxury-charcoal/50"
                          }`}
                        >
                          <div className="flex-1 min-w-0">
                            <h5 className="font-serif text-sm font-bold text-luxury-white">{service.name}</h5>
                            <p className="text-[11px] text-luxury-gray mt-1 leading-relaxed line-clamp-2">
                              {service.description}
                            </p>
                            <div className="flex gap-4 mt-3 font-mono text-[10px] text-luxury-gold">
                              <span>Duration: {service.duration}</span>
                            </div>
                          </div>
                          <div className="text-right flex flex-col justify-between shrink-0">
                            <span className="font-mono text-sm font-semibold text-luxury-gold">${service.price}</span>
                            <span className="text-[10px] text-luxury-gold/70 font-mono tracking-wider uppercase group-hover:text-luxury-gold flex items-center gap-1 mt-4">
                              SELECT →
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {step === 2 && (
                  /* Step 2: Select Expert */
                  <motion.div
                    key="step-2"
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    className="space-y-6"
                  >
                    <div className="grid sm:grid-cols-3 gap-4">
                      {EXPERTS.map((expert) => (
                        <div
                          key={expert.id}
                          onClick={() => handleExpertSelect(expert)}
                          className={`p-4 rounded-lg border cursor-pointer transition-all duration-300 flex flex-col text-center ${
                            selectedExpert?.id === expert.id
                              ? "bg-luxury-gold/5 border-luxury-gold shadow-[0_0_15px_rgba(212,175,55,0.1)]"
                              : "border-luxury-gold/10 bg-luxury-charcoal/30 hover:border-luxury-gold/40 hover:bg-luxury-charcoal/50"
                          }`}
                        >
                          <img
                            src={expert.imageUrl}
                            alt={expert.name}
                            className="w-16 h-16 rounded-full object-cover mx-auto border-2 border-luxury-gold/30 mb-3"
                            referrerPolicy="no-referrer"
                          />
                          <h5 className="font-serif text-sm font-bold text-luxury-white">{expert.name}</h5>
                          <p className="text-[10px] text-luxury-gold font-mono tracking-wider uppercase mt-1">
                            {expert.role}
                          </p>
                          <p className="text-[11px] text-luxury-gray mt-2 leading-relaxed flex-1 italic line-clamp-3">
                            "{expert.bio}"
                          </p>
                          <span className="text-[10px] text-luxury-gold/70 font-mono tracking-wider uppercase mt-4 block">
                            SELECT EXPERT
                          </span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {step === 3 && (
                  /* Step 3: Date & Time Picker */
                  <motion.div
                    key="step-3"
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    className="space-y-6"
                  >
                    <div className="grid md:grid-cols-2 gap-6">
                      {/* Date */}
                      <div>
                        <label className="block font-mono text-xs text-luxury-gold tracking-widest uppercase mb-2">
                          Select Date
                        </label>
                        <input
                          type="date"
                          min={todayStr}
                          value={selectedDate}
                          onChange={(e) => setSelectedDate(e.target.value)}
                          className="w-full bg-luxury-charcoal border border-luxury-gold/20 rounded-lg p-3 text-sm text-luxury-beige focus:outline-none focus:border-luxury-gold transition-colors duration-200"
                        />
                      </div>

                      {/* Time */}
                      <div>
                        <label className="block font-mono text-xs text-luxury-gold tracking-widest uppercase mb-2">
                          Available Timeslots
                        </label>
                        <div className="grid grid-cols-3 gap-2">
                          {timeSlots.map((time) => (
                            <button
                              key={time}
                              type="button"
                              onClick={() => setSelectedTime(time)}
                              className={`p-2.5 text-xs font-mono border rounded transition-all duration-300 cursor-pointer ${
                                selectedTime === time
                                  ? "bg-luxury-gold border-luxury-gold text-luxury-black font-semibold"
                                  : "border-luxury-gold/15 text-luxury-beige hover:border-luxury-gold/40 hover:text-luxury-gold"
                              }`}
                            >
                              {time}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="flex justify-end pt-4">
                      <button
                        type="button"
                        disabled={!selectedDate || !selectedTime}
                        onClick={handleDateTimeConfirm}
                        className="bg-luxury-gold hover:bg-luxury-gold-dark text-luxury-black px-6 py-2.5 rounded font-mono text-xs tracking-widest uppercase font-semibold disabled:opacity-40 disabled:cursor-not-allowed transition-colors duration-300 cursor-pointer"
                      >
                        Confirm Schedule
                      </button>
                    </div>
                  </motion.div>
                )}

                {step === 4 && (
                  /* Step 4: Guests Information */
                  <motion.div
                    key="step-4"
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                  >
                    <form onSubmit={handleFinalSubmit} className="space-y-4">
                      <div className="grid md:grid-cols-3 gap-4">
                        <div>
                          <label className="block font-mono text-[10px] text-luxury-gold tracking-widest uppercase mb-1.5">
                            Full Name *
                          </label>
                          <input
                            type="text"
                            required
                            value={clientName}
                            onChange={(e) => setClientName(e.target.value)}
                            placeholder="Genevieve Dubois"
                            className="w-full bg-luxury-charcoal border border-luxury-gold/20 rounded p-3 text-xs text-luxury-beige focus:outline-none focus:border-luxury-gold transition-colors duration-200"
                          />
                        </div>
                        <div>
                          <label className="block font-mono text-[10px] text-luxury-gold tracking-widest uppercase mb-1.5">
                            Email Address *
                          </label>
                          <input
                            type="email"
                            required
                            value={clientEmail}
                            onChange={(e) => setClientEmail(e.target.value)}
                            placeholder="genevieve@example.com"
                            className="w-full bg-luxury-charcoal border border-luxury-gold/20 rounded p-3 text-xs text-luxury-beige focus:outline-none focus:border-luxury-gold transition-colors duration-200"
                          />
                        </div>
                        <div>
                          <label className="block font-mono text-[10px] text-luxury-gold tracking-widest uppercase mb-1.5">
                            Phone Number *
                          </label>
                          <input
                            type="tel"
                            required
                            value={clientPhone}
                            onChange={(e) => setClientPhone(e.target.value)}
                            placeholder="+1 (555) 0192"
                            className="w-full bg-luxury-charcoal border border-luxury-gold/20 rounded p-3 text-xs text-luxury-beige focus:outline-none focus:border-luxury-gold transition-colors duration-200"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block font-mono text-[10px] text-luxury-gold tracking-widest uppercase mb-1.5">
                          Special Ritual Requests / Allergies
                        </label>
                        <textarea
                          rows={3}
                          value={specialNotes}
                          onChange={(e) => setSpecialNotes(e.target.value)}
                          placeholder="Please note any skin sensitivities, serum preferences, or specific styling requests..."
                          className="w-full bg-luxury-charcoal border border-luxury-gold/20 rounded p-3 text-xs text-luxury-beige focus:outline-none focus:border-luxury-gold transition-colors duration-200 resize-none"
                        />
                      </div>

                      <div className="flex justify-end pt-4">
                        <button
                          type="submit"
                          className="bg-luxury-gold hover:bg-luxury-gold-dark text-luxury-black px-8 py-3 rounded font-mono text-xs tracking-widest uppercase font-semibold transition-all duration-300 shadow-lg shadow-luxury-gold/10 hover:shadow-luxury-gold/20 cursor-pointer"
                        >
                          Book Treatment & Initiate Preparations
                        </button>
                      </div>
                    </form>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Right: Real-time Booking Summary Card */}
            <div className="lg:col-span-1">
              <div className="p-6 rounded-xl border border-luxury-gold/20 bg-luxury-charcoal/30 backdrop-blur-md space-y-6 sticky top-24 breathing-glow-gold glass-reflection">
                <h4 className="font-cinzel text-xs font-semibold tracking-widest text-luxury-gold uppercase border-b border-luxury-gold/10 pb-3">
                  Summary Of Reservation
                </h4>

                <div className="space-y-4">
                  {/* Selected Service */}
                  <div className="flex gap-3 items-center">
                    <div className="w-10 h-10 rounded bg-luxury-gold/10 border border-luxury-gold/20 flex items-center justify-center text-luxury-gold shrink-0">
                      <Scissors size={18} />
                    </div>
                    <div className="min-w-0">
                      <span className="block text-[9px] text-luxury-gray uppercase tracking-wider">TREATMENT</span>
                      {selectedService ? (
                        <span className="block text-xs text-luxury-white font-bold truncate">{selectedService.name}</span>
                      ) : (
                        <span className="block text-xs text-luxury-gray/50 italic font-serif">Unspecified</span>
                      )}
                    </div>
                  </div>

                  {/* Selected Expert */}
                  <div className="flex gap-3 items-center">
                    <div className="w-10 h-10 rounded-full overflow-hidden bg-luxury-charcoal border border-luxury-gold/10 shrink-0">
                      {selectedExpert ? (
                        <img src={selectedExpert.imageUrl} alt={selectedExpert.name} className="w-full h-full object-cover" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-luxury-gray/50 text-xs">?</div>
                      )}
                    </div>
                    <div className="min-w-0">
                      <span className="block text-[9px] text-luxury-gray uppercase tracking-wider">SPECIALIST</span>
                      {selectedExpert ? (
                        <span className="block text-xs text-luxury-white font-bold truncate">{selectedExpert.name}</span>
                      ) : (
                        <span className="block text-xs text-luxury-gray/50 italic font-serif">Unspecified</span>
                      )}
                    </div>
                  </div>

                  {/* Selected Schedule */}
                  <div className="flex gap-3 items-center">
                    <div className="w-10 h-10 rounded bg-luxury-gold/10 border border-luxury-gold/20 flex items-center justify-center text-luxury-gold shrink-0">
                      <Calendar size={18} />
                    </div>
                    <div className="min-w-0">
                      <span className="block text-[9px] text-luxury-gray uppercase tracking-wider">DATE & HOUR</span>
                      {selectedDate && selectedTime ? (
                        <span className="block text-xs text-luxury-gold font-mono truncate">{selectedDate} @ {selectedTime}</span>
                      ) : (
                        <span className="block text-xs text-luxury-gray/50 italic font-serif">Unspecified</span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Subtotal */}
                {selectedService && (
                  <div className="border-t border-luxury-gold/10 pt-4 flex justify-between items-center font-mono">
                    <span className="text-xs text-luxury-gray uppercase">HONORARIUM:</span>
                    <span className="text-lg font-semibold text-luxury-gold">${selectedService.price}</span>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Review Modal */}
      <AnimatePresence>
        {reviewModalBooking && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-luxury-black/90 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: "spring", duration: 0.5 }}
              className="relative w-full max-w-lg p-6 md:p-8 rounded-2xl bg-luxury-black border border-luxury-gold/30 shadow-[0_0_50px_rgba(212,175,55,0.15)] overflow-hidden"
            >
              {/* Luxury Accent Lines */}
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-luxury-gold to-transparent" />
              
              <button
                onClick={() => setReviewModalBooking(null)}
                className="absolute top-4 right-4 text-luxury-gray hover:text-luxury-gold transition-colors duration-200 cursor-pointer"
              >
                <X size={20} />
              </button>

              {reviewSuccess ? (
                <div className="py-12 text-center space-y-4">
                  <div className="w-16 h-16 bg-luxury-gold/15 border border-luxury-gold rounded-full flex items-center justify-center mx-auto text-luxury-gold animate-pulse">
                    <Check size={28} />
                  </div>
                  <h4 className="font-cinzel text-xl text-luxury-white tracking-widest uppercase">Gratitude Expressed</h4>
                  <p className="font-serif text-sm italic text-luxury-beige leading-relaxed max-w-sm mx-auto">
                    "Your reflections have been safely bound to our digital chronicles. Thank you for enriching the L'Aura sanctuary."
                  </p>
                </div>
              ) : (
                <form onSubmit={handleReviewSubmit} className="space-y-6">
                  <div className="text-center space-y-2">
                    <span className="font-mono text-[9px] text-luxury-gold tracking-widest uppercase">Chronicle Reflection</span>
                    <h4 className="font-cinzel text-xl font-bold text-luxury-white tracking-widest uppercase">
                      Leave Your Review
                    </h4>
                    <p className="font-serif text-[11px] text-luxury-beige italic">
                      "For: {SERVICES.find(s => s.id === reviewModalBooking.serviceId)?.name}"
                    </p>
                  </div>

                  {/* Rating Stars Selection */}
                  <div className="flex flex-col items-center gap-2">
                    <span className="font-mono text-[9px] text-luxury-gray tracking-widest uppercase">Your Experience Rating</span>
                    <div className="flex gap-2">
                      {[1, 2, 3, 4, 5].map((starVal) => (
                        <button
                          key={starVal}
                          type="button"
                          onClick={() => setReviewRating(starVal)}
                          className="text-luxury-gold-light hover:scale-110 active:scale-95 transition-transform duration-200 cursor-pointer"
                        >
                          <Star
                            size={28}
                            className={starVal <= reviewRating ? "fill-luxury-gold text-luxury-gold" : "text-luxury-gold/30"}
                          />
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Inputs */}
                  <div className="space-y-4">
                    <div>
                      <label className="block font-mono text-[9px] text-luxury-gray uppercase tracking-widest mb-1.5">
                        Your Full Name
                      </label>
                      <input
                        type="text"
                        required
                        value={reviewClientName}
                        onChange={(e) => setReviewClientName(e.target.value)}
                        placeholder="e.g. Lady Genevieve"
                        className="w-full bg-luxury-charcoal/30 border border-luxury-gold/20 text-luxury-white text-xs rounded p-3 font-sans focus:outline-none focus:border-luxury-gold transition-colors duration-300 placeholder-luxury-gray/40"
                      />
                    </div>

                    <div>
                      <label className="block font-mono text-[9px] text-luxury-gray uppercase tracking-widest mb-1.5">
                        Your Email Address (Optional)
                      </label>
                      <input
                        type="email"
                        value={reviewClientEmail}
                        onChange={(e) => setReviewClientEmail(e.target.value)}
                        placeholder="e.g. genevieve@example.com"
                        className="w-full bg-luxury-charcoal/30 border border-luxury-gold/20 text-luxury-white text-xs rounded p-3 font-sans focus:outline-none focus:border-luxury-gold transition-colors duration-300 placeholder-luxury-gray/40"
                      />
                    </div>

                    <div>
                      <label className="block font-mono text-[9px] text-luxury-gray uppercase tracking-widest mb-1.5">
                        Written Reflections
                      </label>
                      <textarea
                        required
                        rows={4}
                        value={reviewComment}
                        onChange={(e) => setReviewComment(e.target.value)}
                        placeholder="Describe your sensory treatment and specialist experience..."
                        className="w-full bg-luxury-charcoal/30 border border-luxury-gold/20 text-luxury-white text-xs rounded p-3 font-sans focus:outline-none focus:border-luxury-gold transition-colors duration-300 placeholder-luxury-gray/40 resize-none leading-relaxed"
                      />
                    </div>
                  </div>

                  {/* Action */}
                  <button
                    type="submit"
                    disabled={reviewSubmitting}
                    className="w-full bg-luxury-gold hover:bg-luxury-gold-dark disabled:bg-luxury-gold/50 text-luxury-black font-semibold font-mono text-xs tracking-widest py-3.5 uppercase rounded transition-all duration-300 cursor-pointer shadow-lg hover:shadow-luxury-gold/10"
                  >
                    {reviewSubmitting ? "Transmitting..." : "Submit Sanctuary Review"}
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
