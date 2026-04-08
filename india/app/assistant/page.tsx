"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, User, Bot, Sparkles, MessageSquare, History, Search, Map, Calendar, Info } from "lucide-react";

const SUGGESTIONS = [
  "Plan a 3-day trip to Rajasthan",
  "What are the best seasonal festivals in India?",
  "How can I book a train ticket to Varanasi?",
  "Tell me about hidden gems in Kerala",
];

export default function AssistantPage() {
  const [messages, setMessages] = useState([
    { role: "assistant", content: "Namaste! I am your India Hub assistant. How can I help you explore Incredible India today?" }
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = async (text: string = input) => {
    if (!text.trim()) return;

    const userMessage = { role: "user", content: text };
    setMessages(prev => [...prev, userMessage]);
    setInput("");
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const assistantMessage = { 
        role: "assistant", 
        content: `That sounds like a wonderful plan! India is full of amazing experiences. Regarding "${text}", I recommend checking out our dedicated explore section for deeper insights, or I can help you draft a specific itinerary right here!` 
      };
      setMessages(prev => [...prev, assistantMessage]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <div style={{ display: "flex", height: "calc(100vh - 70px)", marginTop: "70px", background: "var(--bg-color)", overflow: "hidden" }}>
      {/* Sidebar - Chat History / Features */}
      <motion.div 
        initial={{ x: -300, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        style={{ 
          width: "300px", 
          borderRight: "1px solid var(--glass-border)", 
          background: "var(--bg-darker)", 
          padding: "20px",
          display: "flex",
          flexDirection: "column",
          gap: "20px"
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "10px", color: "var(--saffron)", fontWeight: "bold", fontSize: "1.2rem" }}>
          <Sparkles /> Assistant AI
        </div>
        
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "10px" }}>
          <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)", textTransform: "uppercase", letterSpacing: "1px" }}>Recent Chats</p>
          <div style={{ display: "flex", alignItems: "center", gap: "10px", padding: "10px", borderRadius: "10px", background: "var(--glass-bg)", cursor: "pointer", color: "var(--text-primary)" }}>
            <History size={16} /> Exploring Rajasthan
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "10px", padding: "10px", borderRadius: "10px", cursor: "pointer", color: "var(--text-secondary)" }}>
            <History size={16} /> Kerala Backwaters
          </div>
        </div>

        <div style={{ padding: "20px", borderRadius: "20px", background: "linear-gradient(135deg, var(--saffron), #e68a2e)", color: "#fff" }}>
          <h4 style={{ marginBottom: "10px", fontWeight: "bold" }}>Pro Tip</h4>
          <p style={{ fontSize: "0.85rem", opacity: 0.9 }}>You can ask me to generate full itineraries, book tickets, or find local guides!</p>
        </div>
      </motion.div>

      {/* Main Chat Area */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", position: "relative" }}>
        
        {/* Messages */}
        <div 
          ref={scrollRef}
          style={{ 
            flex: 1, 
            padding: "40px", 
            overflowY: "auto", 
            display: "flex", 
            flexDirection: "column", 
            gap: "24px",
            scrollBehavior: "smooth"
          }}
        >
          {messages.map((msg, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              style={{ 
                alignSelf: msg.role === "user" ? "flex-end" : "flex-start",
                maxWidth: "70%",
                display: "flex",
                gap: "15px",
                flexDirection: msg.role === "user" ? "row-reverse" : "row"
              }}
            >
              <div style={{ 
                width: "40px", 
                height: "40px", 
                borderRadius: "12px", 
                background: msg.role === "user" ? "var(--saffron)" : "var(--glass-bg)", 
                display: "flex", 
                alignItems: "center", 
                justifyContent: "center",
                flexShrink: 0,
                border: "1px solid var(--glass-border)",
                color: msg.role === "user" ? "#fff" : "var(--saffron)"
              }}>
                {msg.role === "user" ? <User size={20} /> : <Bot size={20} />}
              </div>
              <div style={{ 
                padding: "16px 20px", 
                borderRadius: "20px", 
                background: msg.role === "user" ? "var(--saffron)" : "var(--glass-bg)",
                color: msg.role === "user" ? "#fff" : "var(--text-primary)",
                border: "1px solid var(--glass-border)",
                boxShadow: "0 4px 20px rgba(0,0,0,0.05)",
                lineHeight: "1.5"
              }}>
                {msg.content}
              </div>
            </motion.div>
          ))}
          {isTyping && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ alignSelf: "flex-start", display: "flex", gap: "10px", alignItems: "center", color: "var(--text-secondary)", fontSize: "0.9rem" }}>
              <div className="typing-indicator" style={{ display: "flex", gap: "4px" }}>
                <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: "var(--saffron)", animation: "bounce 1s infinite 0s" }}></div>
                <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: "var(--saffron)", animation: "bounce 1s infinite 0.2s" }}></div>
                <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: "var(--saffron)", animation: "bounce 1s infinite 0.4s" }}></div>
              </div>
              Assistant is thinking...
            </motion.div>
          )}
        </div>

        {/* Input Area */}
        <div style={{ padding: "40px", borderTop: "1px solid var(--glass-border)", background: "var(--bg-color)" }}>
          {messages.length === 1 && (
            <div style={{ display: "flex", gap: "10px", marginBottom: "20px", flexWrap: "wrap", justifyContent: "center" }}>
              {SUGGESTIONS.map((s, i) => (
                <motion.button 
                  key={i}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleSend(s)}
                  style={{ 
                    padding: "10px 20px", 
                    borderRadius: "50px", 
                    border: "1px solid var(--glass-border)", 
                    background: "var(--glass-bg)", 
                    color: "var(--text-primary)", 
                    fontSize: "0.85rem",
                    cursor: "pointer"
                  }}
                >
                  {s}
                </motion.button>
              ))}
            </div>
          )}
          
          <div style={{ 
            maxWidth: "800px", 
            margin: "0 auto", 
            position: "relative",
            display: "flex",
            alignItems: "center",
            gap: "15px"
          }}>
            <div style={{ 
              flex: 1, 
              position: "relative",
              background: "var(--glass-bg)",
              borderRadius: "50px",
              border: "1px solid var(--glass-border)",
              boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
              display: "flex",
              alignItems: "center"
            }}>
              <input 
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleSend()}
                placeholder="Ask me anything about your India trip..."
                style={{ 
                  width: "100%", 
                  padding: "18px 25px", 
                  background: "transparent", 
                  border: "none", 
                  outline: "none", 
                  color: "var(--text-primary)", 
                  fontSize: "1rem" 
                }}
              />
              <button 
                onClick={() => handleSend()}
                style={{ 
                  marginRight: "8px",
                  padding: "10px",
                  borderRadius: "50%",
                  background: "var(--saffron)",
                  color: "#fff",
                  border: "none",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center"
                }}
              >
                <Send size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes bounce {
          0%, 80%, 100% { transform: scale(0); }
          40% { transform: scale(1.0); }
        }
      `}</style>
    </div>
  );
}