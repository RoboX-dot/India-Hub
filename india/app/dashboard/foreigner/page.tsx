"use client";
import { motion } from "framer-motion";
import {
  Globe, Plane, ShieldCheck, Sparkles, Star, MapPin,
  CreditCard, Languages, ChevronRight, Info, MessageCircle, Camera
} from "lucide-react";
import Link from "next/link";

const quickItems = [
  { label: "e-Visa Info", icon: <ShieldCheck />, link: "/booking", color: "#7c3aed", bg: "rgba(124,58,237,0.12)" },
  { label: "Book Flights", icon: <Plane />, link: "/booking", color: "#0ea5e9", bg: "rgba(14,165,233,0.12)" },
  { label: "AI Assistant", icon: <Sparkles />, link: "/assistant", color: "#f59e0b", bg: "rgba(245,158,11,0.12)" },
  { label: "Local Guides", icon: <Languages />, link: "/guiders", color: "#10b981", bg: "rgba(16,185,129,0.12)" },
  { label: "Currency", icon: <CreditCard />, link: "/booking", color: "#ef4444", bg: "rgba(239,68,68,0.12)" },
  { label: "Cultural Guide", icon: <Globe />, link: "/culture", color: "#FF9933", bg: "rgba(255,153,51,0.12)" },
];

const premiumDest = [
  { name: "Taj Mahal, Agra", img: "/Taj2.jpg", tag: "UNESCO Heritage", rating: "5.0", price: "From $120" },
  { name: "Kerala Backwaters", img: "/keralabackwater.jpg", tag: "Serenity", rating: "4.9", price: "From $200" },
  { name: "Rajasthan Palaces", img: "/H4.jpg", tag: "Royal Heritage", rating: "4.8", price: "From $150" },
  { name: "Himalayas Trek", img: "/N5.jpg", tag: "Adventure", rating: "4.9", price: "From $300" },
];

const etiquetteTips = [
  { icon: "🙏", tip: "Greet with 'Namaste' — it means 'I bow to you'" },
  { icon: "👟", tip: "Remove shoes before entering temples & many homes" },
  { icon: "🌶️", tip: "Indian food is spicy — specify 'mild' when ordering" },
  { icon: "🤝", tip: "Bargaining in markets is both normal and expected" },
];

export default function ForeignerDashboard() {
  return (
    <div style={{ width: "100vw", minHeight: "100vh", background: "var(--bg-color)", overflowX: "hidden" }}>

      {/* ── HERO ── */}
      <section style={{ position: "relative", height: "58vh", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", marginTop: "70px" }}>
        <motion.img src="/T2.jpg" initial={{ scale: 1.1 }} animate={{ scale: 1 }} transition={{ duration: 2, ease: "easeOut" }}
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", zIndex: 0 }} />
        {/* Gold-blue premium overlay */}
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, rgba(0,30,80,0.6) 0%, rgba(0,0,0,0.4) 50%, rgba(180,130,0,0.2) 100%)", zIndex: 1 }} />
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "50%", background: "linear-gradient(to top, var(--bg-color), transparent)", zIndex: 2 }} />

        <div style={{ position: "relative", zIndex: 3, textAlign: "center", padding: "0 20px" }}>
          <motion.div initial={{ opacity: 0, y: -15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            style={{ display: "inline-flex", alignItems: "center", gap: "8px", background: "rgba(14,165,233,0.2)", backdropFilter: "blur(8px)", border: "1px solid rgba(14,165,233,0.4)", borderRadius: "50px", padding: "6px 18px", marginBottom: "18px", color: "#38bdf8", fontWeight: "700", fontSize: "0.9rem" }}>
            🌍 International Explorer Dashboard
          </motion.div>
          <motion.h1 initial={{ y: 25, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 }}
            style={{ fontSize: "clamp(2.5rem, 5vw, 4.5rem)", fontWeight: "900", color: "#fff", textShadow: "0 4px 30px rgba(0,0,0,0.6)", marginBottom: "12px", lineHeight: 1.1 }}>
            Welcome to <span style={{ color: "#f59e0b" }}>Incredible India</span>
          </motion.h1>
          <motion.p initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.3 }}
            style={{ fontSize: "1.2rem", color: "rgba(255,255,255,0.85)", fontWeight: 500, maxWidth: "600px", margin: "0 auto" }}>
            Your curated gateway to premium experiences, cultural wisdom, and seamless travel.
          </motion.p>
        </div>
      </section>

      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 20px 80px" }}>

        {/* ── e-VISA ALERT BANNER ── */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
          style={{ display: "flex", alignItems: "center", gap: "16px", padding: "18px 28px", background: "linear-gradient(to right, rgba(14,165,233,0.12), rgba(124,58,237,0.08))", borderRadius: "20px", border: "1px solid rgba(14,165,233,0.3)", marginBottom: "60px" }}>
          <ShieldCheck size={28} color="#38bdf8" />
          <div style={{ flex: 1 }}>
            <p style={{ color: "var(--text-primary)", fontWeight: "700", marginBottom: "2px" }}>India e-Visa is available for 165+ countries</p>
            <p style={{ color: "var(--text-secondary)", fontSize: "0.9rem" }}>Get approved in 72 hours. Tourist, Business &amp; Medical visas available online.</p>
          </div>
          <Link href="/booking">
            <button style={{ padding: "10px 22px", borderRadius: "50px", background: "#0ea5e9", color: "#fff", fontWeight: "700", border: "none", cursor: "pointer", whiteSpace: "nowrap" }}>
              Apply Now →
            </button>
          </Link>
        </motion.div>

        {/* ── QUICK ACCESS ── */}
        <section style={{ marginBottom: "70px" }}>
          <h2 style={{ fontSize: "1.9rem", fontWeight: "800", color: "var(--text-primary)", marginBottom: "30px" }}>⚡ Essential Tools</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))", gap: "18px" }}>
            {quickItems.map((item, i) => (
              <Link href={item.link} key={i}>
                <motion.div whileHover={{ y: -6, boxShadow: `0 14px 30px ${item.color}30` }} whileTap={{ scale: 0.97 }}
                  style={{ background: "var(--glass-bg)", border: `1px solid ${item.color}22`, borderRadius: "20px", padding: "24px 16px", display: "flex", flexDirection: "column", alignItems: "center", gap: "14px", cursor: "pointer" }}>
                  <div style={{ width: "52px", height: "52px", borderRadius: "16px", background: item.bg, display: "flex", alignItems: "center", justifyContent: "center", color: item.color }}>
                    {item.icon}
                  </div>
                  <span style={{ fontWeight: "700", fontSize: "0.9rem", color: "var(--text-primary)", textAlign: "center" }}>{item.label}</span>
                </motion.div>
              </Link>
            ))}
          </div>
        </section>

        {/* ── PREMIUM DESTINATIONS ── */}
        <section style={{ marginBottom: "70px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "30px" }}>
            <h2 style={{ fontSize: "1.9rem", fontWeight: "800", color: "var(--text-primary)" }}>✨ Premium Experiences</h2>
            <Link href="/explore">
              <span style={{ color: "#0ea5e9", fontWeight: "700", fontSize: "0.95rem", display: "flex", alignItems: "center", gap: "4px", cursor: "pointer" }}>
                See All <ChevronRight size={16} />
              </span>
            </Link>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: "24px" }}>
            {premiumDest.map((dest, i) => (
              <motion.div key={i} whileHover={{ y: -8 }} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                style={{ position: "relative", height: "320px", borderRadius: "24px", overflow: "hidden", cursor: "pointer", boxShadow: "0 14px 40px rgba(0,0,0,0.15)" }}>
                <img src={dest.img} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.1) 55%)" }} />
                <div style={{ position: "absolute", top: "16px", left: "16px", background: "rgba(245,158,11,0.85)", backdropFilter: "blur(6px)", borderRadius: "50px", padding: "4px 12px", fontSize: "0.75rem", fontWeight: "700", color: "#fff" }}>
                  {dest.tag}
                </div>
                <div style={{ position: "absolute", bottom: "20px", left: "20px", right: "20px" }}>
                  <p style={{ color: "#fff", fontWeight: "800", fontSize: "1.3rem", marginBottom: "6px" }}>{dest.name}</p>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div style={{ display: "flex", gap: "3px" }}>
                      {[1,2,3,4,5].map(s => <Star key={s} size={11} fill="#FFD700" color="#FFD700" />)}
                      <span style={{ color: "rgba(255,255,255,0.8)", fontSize: "0.8rem", marginLeft: "4px" }}>{dest.rating}</span>
                    </div>
                    <span style={{ color: "#fbbf24", fontWeight: "700", fontSize: "0.9rem" }}>{dest.price}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ── CULTURAL ETIQUETTE + GUIDE CARDS ── */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))", gap: "30px", marginBottom: "70px" }}>

          {/* Cultural Tips */}
          <div style={{ padding: "32px", background: "var(--glass-bg)", borderRadius: "28px", border: "1px solid var(--glass-border)" }}>
            <h3 style={{ fontSize: "1.5rem", fontWeight: "800", color: "var(--text-primary)", marginBottom: "24px", display: "flex", alignItems: "center", gap: "10px" }}>
              <Globe size={22} color="#0ea5e9" /> Cultural Etiquette
            </h3>
            {etiquetteTips.map((tip, i) => (
              <div key={i} style={{ display: "flex", gap: "16px", alignItems: "flex-start", padding: "14px 0", borderBottom: i < 3 ? "1px solid var(--glass-border)" : "none" }}>
                <span style={{ fontSize: "1.5rem", flexShrink: 0 }}>{tip.icon}</span>
                <p style={{ color: "var(--text-secondary)", fontSize: "0.95rem", lineHeight: "1.6" }}>{tip.tip}</p>
              </div>
            ))}
            <Link href="/culture">
              <button style={{ marginTop: "20px", width: "100%", padding: "12px", borderRadius: "14px", background: "rgba(14,165,233,0.12)", color: "#0ea5e9", fontWeight: "700", border: "1px solid rgba(14,165,233,0.3)", cursor: "pointer" }}>
                Full Cultural Guide →
              </button>
            </Link>
          </div>

          {/* Find a Guide + Emergency Info */}
          <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
            <motion.div whileHover={{ y: -4 }} style={{ position: "relative", height: "200px", borderRadius: "24px", overflow: "hidden", cursor: "pointer" }}>
              <img src="/C2.jpg" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.55)", display: "flex", flexDirection: "column", justifyContent: "center", padding: "28px" }}>
                <p style={{ color: "rgba(255,255,255,0.8)", fontSize: "0.85rem", marginBottom: "6px" }}>Speak & Explore Comfortably</p>
                <h3 style={{ color: "#fff", fontSize: "1.4rem", fontWeight: "800", marginBottom: "14px" }}>Find a Local Guide</h3>
                <Link href="/guiders">
                  <button style={{ alignSelf: "flex-start", padding: "9px 20px", borderRadius: "50px", background: "#0ea5e9", color: "#fff", fontWeight: "700", border: "none", cursor: "pointer", fontSize: "0.9rem" }}>
                    Browse Guides →
                  </button>
                </Link>
              </div>
            </motion.div>

            <div style={{ padding: "24px", background: "linear-gradient(135deg, rgba(239,68,68,0.08), rgba(239,68,68,0.03))", borderRadius: "20px", border: "1px solid rgba(239,68,68,0.2)" }}>
              <h4 style={{ color: "var(--text-primary)", fontWeight: "800", marginBottom: "14px", display: "flex", alignItems: "center", gap: "8px" }}>
                <Info size={18} color="#ef4444" /> Emergency Contacts
              </h4>
              {[
                { label: "Police", number: "100" },
                { label: "Tourist Helpline", number: "1800-11-1363" },
                { label: "Embassy Connect", number: "+91-11-XXXX" },
              ].map((c, i) => (
                <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: i < 2 ? "1px solid var(--glass-border)" : "none" }}>
                  <span style={{ color: "var(--text-secondary)", fontSize: "0.9rem" }}>{c.label}</span>
                  <span style={{ fontWeight: "800", color: "#ef4444" }}>{c.number}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── AI ASSISTANT CTA ── */}
        <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          style={{ padding: "60px 40px", background: "linear-gradient(135deg, #0f172a, #1e1b4b)", borderRadius: "32px", textAlign: "center", position: "relative", overflow: "hidden" }}>
          <div style={{ position: "absolute", top: "-40px", right: "-40px", width: "200px", height: "200px", background: "radial-gradient(circle, rgba(124,58,237,0.3), transparent)", borderRadius: "50%" }} />
          <div style={{ position: "absolute", bottom: "-30px", left: "-30px", width: "150px", height: "150px", background: "radial-gradient(circle, rgba(14,165,233,0.2), transparent)", borderRadius: "50%" }} />
          <div style={{ position: "relative", zIndex: 1 }}>
            <Sparkles size={44} color="#f59e0b" style={{ marginBottom: "18px" }} />
            <h2 style={{ fontSize: "2.5rem", fontWeight: "900", color: "#fff", marginBottom: "14px" }}>Your AI Travel Companion</h2>
            <p style={{ color: "rgba(255,255,255,0.75)", fontSize: "1.1rem", maxWidth: "550px", margin: "0 auto 30px" }}>
              Ask anything — from visa processes to cultural customs, itinerary planning to local phrases.
            </p>
            <Link href="/assistant">
              <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}
                style={{ padding: "16px 40px", borderRadius: "50px", background: "linear-gradient(135deg, #7c3aed, #0ea5e9)", color: "#fff", fontSize: "1.1rem", fontWeight: "800", border: "none", cursor: "pointer", boxShadow: "0 10px 30px rgba(124,58,237,0.4)", display: "inline-flex", alignItems: "center", gap: "10px" }}>
                <MessageCircle size={20} /> Chat with AI Assistant
              </motion.button>
            </Link>
          </div>
        </motion.div>

      </div>

      <footer style={{ textAlign: "center", padding: "40px 20px", borderTop: "1px solid var(--glass-border)", color: "var(--text-secondary)", fontSize: "0.9rem" }}>
        © {new Date().getFullYear()} India Hub • Incredible India 🌍
      </footer>
    </div>
  );
}
