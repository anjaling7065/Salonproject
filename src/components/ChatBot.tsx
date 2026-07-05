import { useState, useRef, useEffect } from "react";
import { MessageSquare, X, Send, Sparkles, User, ShieldCheck } from "lucide-react";
import { ChatMessage } from "../types";
import { motion, AnimatePresence } from "motion/react";

export default function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "model",
      text: "Welcome to Rudra Unisex Salon. I am your personal Beauty & Wellness Concierge. How may I guide your styling journey today?",
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const quickPrompts = [
    "What are your signature treatments?",
    "Recommend a skincare ritual",
    "Tell me about Elena Rostova",
    "What is your address and phone?",
  ];

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || isLoading) return;

    const userMsgId = Date.now().toString();
    const newUserMessage: ChatMessage = {
      id: userMsgId,
      role: "user",
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages((prev) => [...prev, newUserMessage]);
    setInput("");
    setIsLoading(true);

    try {
      // Map existing messages to history format required by server.ts
      const history = messages.slice(1).map((msg) => ({
        role: msg.role,
        text: msg.text,
      }));

      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: textToSend,
          history,
        }),
      });

      const data = await response.json();
      
      if (response.ok && data.text) {
        setMessages((prev) => [
          ...prev,
          {
            id: (Date.now() + 1).toString(),
            role: "model",
            text: data.text,
            timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
          },
        ]);
      } else {
        throw new Error(data.error || "Failed to receive response");
      }
    } catch (err: any) {
      console.error(err);
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          role: "model",
          text: "I apologize, but I am having trouble connecting to my central neural systems. Please feel free to call our direct concierge desk at +91 81729 31277 for immediate elite support.",
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Floating Trigger Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <motion.button
          onClick={() => setIsOpen(!isOpen)}
          className="relative flex items-center justify-center w-14 h-14 rounded-full bg-luxury-black border-2 border-luxury-gold text-luxury-gold shadow-2xl hover:text-luxury-white cursor-pointer group"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          title="Open AI Concierge"
        >
          {/* Animated Glow Border */}
          <div className="absolute inset-0 rounded-full bg-luxury-gold/20 filter blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          
          <AnimatePresence mode="wait">
            {isOpen ? (
              <X key="close" size={24} />
            ) : (
              <div className="relative flex items-center justify-center">
                <MessageSquare key="open" size={24} />
                <span className="absolute -top-1.5 -right-1.5 w-3 h-3 rounded-full bg-luxury-gold animate-ping" />
                <span className="absolute -top-1.5 -right-1.5 w-3 h-3 rounded-full bg-luxury-gold" />
              </div>
            )}
          </AnimatePresence>
        </motion.button>
      </div>

      {/* Chat Window Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="fixed bottom-24 right-6 w-[360px] md:w-[400px] h-[550px] rounded-2xl glassmorphism z-50 overflow-hidden shadow-[0_0_50px_rgba(212,175,55,0.15)] flex flex-col border border-luxury-gold/30"
          >
            {/* Header */}
            <div className="px-5 py-4 bg-luxury-black border-b border-luxury-gold/20 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-luxury-gold/15 flex items-center justify-center text-luxury-gold border border-luxury-gold/30">
                  <Sparkles size={16} />
                </div>
                <div>
                  <h3 className="font-cinzel text-xs font-semibold tracking-widest text-luxury-white">Rudra Concierge</h3>
                  <p className="text-[9px] text-luxury-gold font-mono tracking-wider flex items-center gap-1">
                    <ShieldCheck size={10} className="text-emerald-400" /> AI WELLNESS CONSULTANT
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-luxury-gray hover:text-luxury-gold transition-colors duration-200 cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            {/* Message Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gradient-to-b from-luxury-black to-luxury-charcoal/50">
              {messages.map((msg) => {
                const isUser = msg.role === "user";
                return (
                  <div key={msg.id} className={`flex ${isUser ? "justify-end" : "justify-start"} items-start gap-2`}>
                    {!isUser && (
                      <div className="w-7 h-7 rounded-full bg-luxury-gold/10 border border-luxury-gold/30 flex items-center justify-center text-luxury-gold shrink-0 mt-0.5 text-[10px] font-mono">
                        R
                      </div>
                    )}
                    <div className="flex flex-col max-w-[80%]">
                      <div
                        className={`px-4 py-2.5 rounded-2xl text-xs leading-relaxed ${
                          isUser
                            ? "bg-luxury-gold text-luxury-black font-medium rounded-tr-none"
                            : "bg-luxury-charcoal border border-luxury-gold/10 text-luxury-beige rounded-tl-none"
                        }`}
                      >
                        {msg.text.split("\n").map((line, index) => (
                          <span key={index}>
                            {line}
                            {index < msg.text.split("\n").length - 1 && <br />}
                          </span>
                        ))}
                      </div>
                      <span className="text-[8px] text-luxury-gray font-mono mt-1 px-1 self-end">
                        {msg.timestamp}
                      </span>
                    </div>
                    {isUser && (
                      <div className="w-7 h-7 rounded-full bg-luxury-gold/20 border border-luxury-gold flex items-center justify-center text-luxury-gold shrink-0 mt-0.5">
                        <User size={12} />
                      </div>
                    )}
                  </div>
                );
              })}

              {isLoading && (
                <div className="flex justify-start items-start gap-2">
                  <div className="w-7 h-7 rounded-full bg-luxury-gold/10 border border-luxury-gold/30 flex items-center justify-center text-luxury-gold shrink-0 mt-0.5 text-[10px] font-mono animate-pulse">
                    R
                  </div>
                  <div className="bg-luxury-charcoal border border-luxury-gold/10 rounded-2xl rounded-tl-none px-4 py-3">
                    <div className="flex gap-1.5 items-center">
                      <span className="w-1.5 h-1.5 bg-luxury-gold rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                      <span className="w-1.5 h-1.5 bg-luxury-gold rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                      <span className="w-1.5 h-1.5 bg-luxury-gold rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                    </div>
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Quick Prompts */}
            {messages.length === 1 && (
              <div className="px-4 py-2 bg-luxury-charcoal/80 border-t border-luxury-gold/10 flex flex-wrap gap-1.5">
                {quickPrompts.map((prompt, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSendMessage(prompt)}
                    className="text-[10px] bg-luxury-black/60 border border-luxury-gold/20 hover:border-luxury-gold text-luxury-beige hover:text-luxury-gold rounded-full px-2.5 py-1 transition-all duration-300 text-left cursor-pointer"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            )}

            {/* Input Bar */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage(input);
              }}
              className="p-3 bg-luxury-black border-t border-luxury-gold/20 flex gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Inquire about hair, skin, styles..."
                className="flex-1 bg-luxury-charcoal border border-luxury-gold/20 text-luxury-beige placeholder:text-luxury-gray text-xs rounded-xl px-4 py-2.5 focus:outline-none focus:border-luxury-gold transition-colors duration-200"
                disabled={isLoading}
              />
              <button
                type="submit"
                disabled={!input.trim() || isLoading}
                className="w-10 h-10 rounded-xl bg-luxury-gold hover:bg-luxury-gold-dark text-luxury-black flex items-center justify-center transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer shrink-0"
              >
                <Send size={14} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
