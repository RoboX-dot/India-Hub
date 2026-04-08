"use client";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Send, X, Maximize2, Minimize2, MessageCircle, Bot, User, ChevronDown } from "lucide-react";
import Link from "next/link";

type Message = { role: "user" | "assistant"; content: string; time?: string };

const SUGGESTIONS = [
  "Plan a budget trip to Goa 🏖️",
  "Best time to visit Kerala?",
  "How to apply for e-Visa?",
  "Hidden gems near Mumbai",
];

function getTime() {
  return new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });
}

function fakeReply(userMsg: string): string {
  const msg = userMsg.toLowerCase();
  if (msg.includes("goa") || msg.includes("beach")) return "🏖️ Goa is stunning year-round! Best visited Nov–Feb. Budget: ₹2,000–₹5,000/day. Try Palolem Beach for a quiet escape or Baga for nightlife. Want a full 3-day itinerary?";
  if (msg.includes("kerala")) return "🌴 Kerala is magical Oct–Mar. Highlights: Alleppey backwaters, Munnar tea gardens, Kovalam Beach. Houseboat stays start at ₹4,000/night!";
  if (msg.includes("visa") || msg.includes("e-visa")) return "🛂 India e-Visa is available for 165+ countries. Apply at indianvisaonline.gov.in. Takes 72 hours, valid up to 180 days. Need help with specific countries?";
  if (msg.includes("mumbai")) return "🏙️ Hidden gems near Mumbai: Karjat waterfalls, Alibaug beaches, Matheran Hill Station, and Kailasgad Fort — all within 3 hours!";
  if (msg.includes("rajasthan") || msg.includes("jaipur")) return "🏰 Rajasthan is best Nov–Feb. Don't miss: Mehrangarh Fort, Jaisalmer Dunes, Ranthambore Safari. Luxury palaces to budget guesthouses all available!";
  return "That's a wonderful question about Incredible India! 🇮🇳 I can help you with travel planning, visa info, cultural guides, accommodation, and more. Could you tell me a bit more about what you're looking for?";
}

export default function FloatingAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMaximized, setIsMaximized] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: "assistant", content: "Namaste! 🙏 I'm your India Hub assistant. Ask me anything about travelling, culture, visa, or planning your trip!", time: getTime() }
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [unread, setUnread] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages, isTyping]);

  const handleSend = (text: string = input) => {
    if (!text.trim()) return;
    const userMsg: Message = { role: "user", content: text, time: getTime() };
    setMessages(p => [...p, userMsg]);
    setInput("");
    setIsTyping(true);
    if (!isOpen) setUnread(u => u + 1);
    setTimeout(() => {
      const reply: Message = { role: "assistant", content: fakeReply(text), time: getTime() };
      setMessages(p => [...p, reply]);
      setIsTyping(false);
      if (!isOpen) setUnread(u => u + 1);
    }, 1400);
  };

  const openChat = () => { setIsOpen(true); setUnread(0); };

  if (isMaximized) {
    return (
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
        style={{ position: "fixed", inset: 0, zIndex: 9999, background: "var(--bg-color)", display: "flex", flexDirection: "column" }}>
        {/* Maximized Header */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "20px 30px", background: "linear-gradient(135deg, #7c3aed, #0ea5e9)", boxShadow: "0 4px 20px rgba(0,0,0,0.2)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <div style={{ width: "44px", height: "44px", borderRadius: "14px", background: "rgba(255,255,255,0.2)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Sparkles size={22} color="#fff" />
            </div>
            <div>
              <p style={{ color: "#fff", fontWeight: "800", fontSize: "1.1rem" }}>India Hub AI Assistant</p>
              <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#4ade80", animation: "pulse 2s infinite" }} />
                <span style={{ color: "rgba(255,255,255,0.8)", fontSize: "0.8rem" }}>Online • Responds in seconds</span>
              </div>
            </div>
          </div>
          <div style={{ display: "flex", gap: "12px" }}>
            <button onClick={() => setIsMaximized(false)} style={{ background: "rgba(255,255,255,0.15)", border: "none", borderRadius: "10px", padding: "10px", color: "#fff", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Minimize2 size={18} />
            </button>
            <button onClick={() => { setIsMaximized(false); setIsOpen(false); }} style={{ background: "rgba(255,255,255,0.15)", border: "none", borderRadius: "10px", padding: "10px", color: "#fff", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Maximized Body */}
        <div ref={scrollRef} style={{ flex: 1, overflowY: "auto", padding: "30px 40px", display: "flex", flexDirection: "column", gap: "20px" }}>
          {messages.map((msg, i) => (
            <div key={i} style={{ alignSelf: msg.role === "user" ? "flex-end" : "flex-start", display: "flex", gap: "12px", flexDirection: msg.role === "user" ? "row-reverse" : "row", maxWidth: "65%" }}>
              <div style={{ width: "38px", height: "38px", borderRadius: "12px", background: msg.role === "user" ? "var(--saffron)" : "linear-gradient(135deg, #7c3aed, #0ea5e9)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                {msg.role === "user" ? <User size={18} color="#fff" /> : <Bot size={18} color="#fff" />}
              </div>
              <div>
                <div style={{ padding: "16px 20px", borderRadius: "20px", background: msg.role === "user" ? "var(--saffron)" : "var(--glass-bg)", color: msg.role === "user" ? "#fff" : "var(--text-primary)", border: "1px solid var(--glass-border)", lineHeight: "1.6", fontSize: "0.95rem" }}>
                  {msg.content}
                </div>
                <p style={{ color: "var(--text-secondary)", fontSize: "0.72rem", marginTop: "4px", textAlign: msg.role === "user" ? "right" : "left" }}>{msg.time}</p>
              </div>
            </div>
          ))}
          {isTyping && (
            <div style={{ alignSelf: "flex-start", display: "flex", gap: "8px", alignItems: "center", padding: "14px 18px", background: "var(--glass-bg)", borderRadius: "16px", border: "1px solid var(--glass-border)" }}>
              {[0, 0.2, 0.4].map((d, i) => (
                <motion.div key={i} animate={{ y: [0, -6, 0] }} transition={{ repeat: Infinity, duration: 0.8, delay: d }}
                  style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#7c3aed" }} />
              ))}
            </div>
          )}
        </div>

        {/* Maximized Input */}
        <div style={{ padding: "24px 40px", borderTop: "1px solid var(--glass-border)", background: "var(--bg-color)" }}>
          <div style={{ maxWidth: "900px", margin: "0 auto", display: "flex", gap: "14px", alignItems: "center" }}>
            <div style={{ flex: 1, display: "flex", alignItems: "center", background: "var(--glass-bg)", border: "1px solid var(--glass-border)", borderRadius: "50px", padding: "4px 4px 4px 22px" }}>
              <input value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === "Enter" && handleSend()}
                placeholder="Ask anything about India — travel, culture, visa, food..." autoFocus
                style={{ flex: 1, background: "transparent", border: "none", outline: "none", color: "var(--text-primary)", fontSize: "1rem", padding: "12px 0" }} />
              <button onClick={() => handleSend()} style={{ background: "linear-gradient(135deg, #7c3aed, #0ea5e9)", border: "none", borderRadius: "50px", padding: "14px 24px", color: "#fff", fontWeight: "700", cursor: "pointer", display: "flex", alignItems: "center", gap: "8px" }}>
                <Send size={16} /> Send
              </button>
            </div>
          </div>
        </div>
        <style>{`@keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.4} }`}</style>
      </motion.div>
    );
  }

  return (
    <div style={{ position: "fixed", bottom: "30px", right: "30px", zIndex: 9000 }}>
      {/* Mini Chat Bubble */}
      <AnimatePresence>
        {isOpen && (
          <motion.div initial={{ opacity: 0, y: 20, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 20, scale: 0.9 }} transition={{ type: "spring", stiffness: 300, damping: 25 }}
            style={{ position: "absolute", bottom: "80px", right: 0, width: "380px", background: "var(--bg-color)", borderRadius: "24px", border: "1px solid var(--glass-border)", boxShadow: "0 20px 60px rgba(0,0,0,0.25), 0 0 0 1px rgba(124,58,237,0.1)", overflow: "hidden" }}>

            {/* Chat Header */}
            <div style={{ padding: "16px 20px", background: "linear-gradient(135deg, #7c3aed, #0ea5e9)", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <div style={{ width: "34px", height: "34px", borderRadius: "10px", background: "rgba(255,255,255,0.2)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Sparkles size={16} color="#fff" />
                </div>
                <div>
                  <p style={{ color: "#fff", fontWeight: "800", fontSize: "0.95rem" }}>AI Assistant</p>
                  <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
                    <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#4ade80" }} />
                    <span style={{ color: "rgba(255,255,255,0.8)", fontSize: "0.72rem" }}>Online</span>
                  </div>
                </div>
              </div>
              <div style={{ display: "flex", gap: "8px" }}>
                <button onClick={() => setIsMaximized(true)} title="Full Screen"
                  style={{ background: "rgba(255,255,255,0.15)", border: "none", borderRadius: "8px", padding: "7px", color: "#fff", cursor: "pointer", display: "flex" }}>
                  <Maximize2 size={14} />
                </button>
                <button onClick={() => setIsOpen(false)} style={{ background: "rgba(255,255,255,0.15)", border: "none", borderRadius: "8px", padding: "7px", color: "#fff", cursor: "pointer", display: "flex" }}>
                  <ChevronDown size={14} />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div ref={scrollRef} style={{ height: "320px", overflowY: "auto", padding: "16px", display: "flex", flexDirection: "column", gap: "14px", scrollbarWidth: "none" }}>
              {messages.map((msg, i) => (
                <div key={i} style={{ alignSelf: msg.role === "user" ? "flex-end" : "flex-start", maxWidth: "85%", display: "flex", gap: "8px", flexDirection: msg.role === "user" ? "row-reverse" : "row" }}>
                  <div style={{ width: "28px", height: "28px", borderRadius: "9px", background: msg.role === "user" ? "var(--saffron)" : "linear-gradient(135deg, #7c3aed, #0ea5e9)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    {msg.role === "user" ? <User size={13} color="#fff" /> : <Bot size={13} color="#fff" />}
                  </div>
                  <div style={{ padding: "11px 14px", borderRadius: "16px", background: msg.role === "user" ? "var(--saffron)" : "var(--glass-bg)", color: msg.role === "user" ? "#fff" : "var(--text-primary)", border: "1px solid var(--glass-border)", fontSize: "0.85rem", lineHeight: "1.6" }}>
                    {msg.content}
                  </div>
                </div>
              ))}
              {isTyping && (
                <div style={{ alignSelf: "flex-start", display: "flex", gap: "5px", alignItems: "center", padding: "11px 14px", background: "var(--glass-bg)", borderRadius: "14px", border: "1px solid var(--glass-border)" }}>
                  {[0, 0.18, 0.36].map((d, i) => (
                    <motion.div key={i} animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.7, delay: d }}
                      style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#7c3aed" }} />
                  ))}
                </div>
              )}
            </div>

            {/* Quick Suggestions */}
            {messages.length === 1 && (
              <div style={{ padding: "0 12px 12px", display: "flex", gap: "8px", flexWrap: "wrap" }}>
                {SUGGESTIONS.map((s, i) => (
                  <button key={i} onClick={() => handleSend(s)}
                    style={{ padding: "7px 13px", borderRadius: "50px", border: "1px solid var(--glass-border)", background: "var(--glass-bg)", color: "var(--text-secondary)", fontSize: "0.75rem", cursor: "pointer", fontWeight: "600" }}>
                    {s}
                  </button>
                ))}
              </div>
            )}

            {/* Input */}
            <div style={{ padding: "12px", borderTop: "1px solid var(--glass-border)", display: "flex", gap: "10px", alignItems: "center" }}>
              <input value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === "Enter" && handleSend()}
                placeholder="Ask me anything..." autoFocus
                style={{ flex: 1, padding: "11px 16px", borderRadius: "50px", border: "1px solid var(--glass-border)", background: "var(--glass-bg)", color: "var(--text-primary)", outline: "none", fontSize: "0.85rem" }} />
              <button onClick={() => handleSend()}
                style={{ width: "40px", height: "40px", borderRadius: "50%", background: "linear-gradient(135deg, #7c3aed, #0ea5e9)", border: "none", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
                <Send size={15} color="#fff" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Trigger Button */}
      <motion.button
        onClick={isOpen ? () => setIsOpen(false) : openChat}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.93 }}
        animate={{ boxShadow: ["0 0 0 0 rgba(124,58,237,0.4)", "0 0 0 16px rgba(124,58,237,0)", "0 0 0 0 rgba(124,58,237,0)"] }}
        transition={{ duration: 2.5, repeat: Infinity }}
        style={{ width: "60px", height: "60px", borderRadius: "50%", background: "linear-gradient(135deg, #7c3aed, #0ea5e9)", border: "none", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", position: "relative" }}>
        <AnimatePresence mode="wait">
          {isOpen
            ? <motion.div key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}><X size={24} color="#fff" /></motion.div>
            : <motion.div key="open" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }}><Sparkles size={24} color="#fff" /></motion.div>
          }
        </AnimatePresence>

        {/* Unread Badge */}
        {unread > 0 && !isOpen && (
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}
            style={{ position: "absolute", top: "-4px", right: "-4px", width: "22px", height: "22px", borderRadius: "50%", background: "#ef4444", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "0.7rem", fontWeight: "800", color: "#fff", border: "2px solid var(--bg-color)" }}>
            {unread}
          </motion.div>
        )}
      </motion.button>
    </div>
  );
}
