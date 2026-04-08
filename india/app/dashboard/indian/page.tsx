"use client";
import { motion } from "framer-motion";
import {
  Train, Bus, Newspaper, MapPin, Shield, Sparkles, Users,
  TrendingUp, Sun, IndianRupee, Calendar, Heart, Cpu, Star,
  ChevronRight, Flame
} from "lucide-react";
import Link from "next/link";

const hour = new Date().getHours();
const greeting = hour < 12 ? "Suprabhat 🌅" : hour < 17 ? "Namaskar 🙏" : "Shubh Sandhya 🌙";

const quickItems = [
  { label: "Book Train", icon: <Train />, link: "/booking", color: "#FF9933", bg: "rgba(255,153,51,0.12)" },
  { label: "Bus Passes", icon: <Bus />, link: "/booking", color: "#138808", bg: "rgba(19,136,8,0.12)" },
  { label: "AI Guide", icon: <Sparkles />, link: "/assistant", color: "#7c3aed", bg: "rgba(124,58,237,0.12)" },
  { label: "Local Guiders", icon: <Users />, link: "/guiders", color: "#0ea5e9", bg: "rgba(14,165,233,0.12)" },
  { label: "Nature Spots", icon: <Shield />, link: "/explore", color: "#10b981", bg: "rgba(16,185,129,0.12)" },
  { label: "Citizen Services", icon: <Cpu />, link: "/citizen", color: "#f59e0b", bg: "rgba(245,158,11,0.12)" },
];

const hiddenGems = [
  { name: "Ziro Valley", state: "Arunachal Pradesh", img: "/N4.jpg", tag: "Tribal Culture" },
  { name: "Hampi Ruins", state: "Karnataka", img: "/H3.jpg", tag: "Ancient Heritage" },
  { name: "Majuli Island", state: "Assam", img: "/N1.jpg", tag: "River Island" },
  { name: "Spiti Valley", state: "Himachal Pradesh", img: "/N5.jpg", tag: "High Altitude" },
];

export default function IndianDashboard() {
  return (
    <div style={{ width: "100vw", minHeight: "100vh", background: "var(--bg-color)", overflowX: "hidden" }}>

      {/* ── HERO ── */}
      <section style={{ position: "relative", height: "55vh", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", marginTop: "70px" }}>
        <motion.img src="/C6.jpg" initial={{ scale: 1.1 }} animate={{ scale: 1 }} transition={{ duration: 2, ease: "easeOut" }}
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", zIndex: 0 }} />
        {/* Tricolour gradient overlay */}
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(255,153,51,0.2) 0%, rgba(0,0,0,0.55) 50%, rgba(19,136,8,0.25) 100%)", zIndex: 1 }} />
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "50%", background: "linear-gradient(to top, var(--bg-color), transparent)", zIndex: 2 }} />

        <div style={{ position: "relative", zIndex: 3, textAlign: "center", padding: "0 20px" }}>
          <motion.div initial={{ opacity: 0, y: -15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            style={{ display: "inline-flex", alignItems: "center", gap: "8px", background: "rgba(255,153,51,0.2)", backdropFilter: "blur(8px)", border: "1px solid rgba(255,153,51,0.4)", borderRadius: "50px", padding: "6px 18px", marginBottom: "18px", color: "#FF9933", fontWeight: "700", fontSize: "0.9rem" }}>
            🇮🇳 Bharat Dashboard
          </motion.div>
          <motion.h1 initial={{ y: 25, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 }}
            style={{ fontSize: "clamp(2.5rem, 5vw, 4.5rem)", fontWeight: "900", color: "#fff", textShadow: "0 4px 30px rgba(0,0,0,0.6)", marginBottom: "12px", lineHeight: 1.1 }}>
            {greeting}, Explorer!
          </motion.h1>
          <motion.p initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.3 }}
            style={{ fontSize: "1.2rem", color: "rgba(255,255,255,0.85)", fontWeight: 500 }}>
            Budget trips, hidden gems, citizen services &amp; more — only for you.
          </motion.p>
        </div>
      </section>

      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 20px 80px" }}>

        {/* ── QUICK ACCESS ── */}
        <section style={{ marginBottom: "70px" }}>
          <h2 style={{ fontSize: "1.9rem", fontWeight: "800", color: "var(--text-primary)", marginBottom: "30px" }}>⚡ Quick Access</h2>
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

        {/* ── HIDDEN GEMS ── */}
        <section style={{ marginBottom: "70px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "30px" }}>
            <h2 style={{ fontSize: "1.9rem", fontWeight: "800", color: "var(--text-primary)" }}>💎 Hidden Gems of Bharat</h2>
            <Link href="/explore">
              <span style={{ color: "var(--saffron)", fontWeight: "700", fontSize: "0.95rem", display: "flex", alignItems: "center", gap: "4px", cursor: "pointer" }}>
                See All <ChevronRight size={16} />
              </span>
            </Link>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: "24px" }}>
            {hiddenGems.map((gem, i) => (
              <motion.div key={i} whileHover={{ y: -8 }} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                style={{ position: "relative", height: "280px", borderRadius: "24px", overflow: "hidden", cursor: "pointer", boxShadow: "0 10px 30px rgba(0,0,0,0.1)" }}>
                <img src={gem.img} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(0,0,0,0.85), transparent 55%)" }} />
                <div style={{ position: "absolute", top: "16px", left: "16px", background: "rgba(255,153,51,0.85)", backdropFilter: "blur(6px)", borderRadius: "50px", padding: "4px 12px", fontSize: "0.75rem", fontWeight: "700", color: "#fff" }}>
                  {gem.tag}
                </div>
                <div style={{ position: "absolute", bottom: "20px", left: "20px" }}>
                  <p style={{ color: "#fff", fontWeight: "800", fontSize: "1.3rem", marginBottom: "4px" }}>{gem.name}</p>
                  <p style={{ color: "rgba(255,255,255,0.7)", fontSize: "0.85rem", display: "flex", alignItems: "center", gap: "5px" }}><MapPin size={12} /> {gem.state}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ── STATS + LIVE DATA ROW ── */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "30px", marginBottom: "70px" }}>

          {/* Citizen Stats */}
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <h2 style={{ fontSize: "1.5rem", fontWeight: "800", color: "var(--text-primary)", marginBottom: "6px" }}>📊 Live India</h2>
            {[
              { label: "SENSEX Today", value: "75,241 ▲", icon: <TrendingUp size={18} />, color: "#10b981" },
              { label: "USD / INR", value: "₹ 83.42", icon: <IndianRupee size={18} />, color: "#FF9933" },
              { label: "Delhi Weather", value: "32°C • Sunny", icon: <Sun size={18} />, color: "#f59e0b" },
            ].map((row, i) => (
              <motion.div key={i} whileHover={{ x: 4 }}
                style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "18px 22px", background: "var(--glass-bg)", borderRadius: "16px", border: "1px solid var(--glass-border)" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "10px", color: "var(--text-secondary)", fontWeight: "600" }}>
                  <span style={{ color: row.color }}>{row.icon}</span> {row.label}
                </div>
                <span style={{ fontWeight: "800", color: row.color, fontSize: "1.1rem" }}>{row.value}</span>
              </motion.div>
            ))}

            {/* Today's headline */}
            <motion.div whileHover={{ scale: 1.01 }}
              style={{ padding: "20px", background: "var(--glass-bg)", borderRadius: "16px", border: "1px solid var(--glass-border)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px", color: "var(--text-primary)", fontWeight: "700", marginBottom: "10px" }}>
                <Newspaper size={18} color="var(--saffron)" /> Today's Headlines
              </div>
              <p style={{ color: "var(--text-secondary)", fontSize: "0.9rem", lineHeight: "1.6" }}>
                India's GDP forecast upgraded to 7.4% by IMF for FY26. ISRO Venus mission on track for 2028.
              </p>
              <span style={{ fontSize: "0.82rem", color: "var(--saffron)", fontWeight: "700", cursor: "pointer" }}>Read More →</span>
            </motion.div>
          </div>

          {/* Trip Planner CTA + Festival Calendar */}
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <h2 style={{ fontSize: "1.5rem", fontWeight: "800", color: "var(--text-primary)", marginBottom: "6px" }}>🗺️ Plan Your Journey</h2>
            <motion.div whileHover={{ y: -4 }}
              style={{ position: "relative", height: "200px", borderRadius: "20px", overflow: "hidden", cursor: "pointer" }}>
              <img src="/T1.jpg" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to right, rgba(0,0,0,0.75), rgba(0,0,0,0.3))", display: "flex", flexDirection: "column", justifyContent: "center", padding: "28px" }}>
                <p style={{ color: "rgba(255,255,255,0.85)", fontSize: "0.9rem", marginBottom: "8px" }}>Budget of ₹5000 to spare?</p>
                <h3 style={{ color: "#fff", fontSize: "1.5rem", fontWeight: "800", marginBottom: "16px" }}>Build Your Trip Now</h3>
                <Link href="/tourism/planner">
                  <button style={{ alignSelf: "flex-start", padding: "10px 22px", borderRadius: "50px", background: "var(--saffron)", color: "#fff", fontWeight: "700", border: "none", cursor: "pointer", fontSize: "0.9rem" }}>
                    Open Planner →
                  </button>
                </Link>
              </div>
            </motion.div>

            <div style={{ padding: "22px", background: "var(--glass-bg)", borderRadius: "16px", border: "1px solid var(--glass-border)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px", color: "var(--text-primary)", fontWeight: "700", marginBottom: "14px" }}>
                <Calendar size={18} color="var(--green)" /> Upcoming Festivals
              </div>
              {[
                { name: "Bihu", date: "Apr 14", state: "Assam" },
                { name: "Akshaya Tritiya", date: "Apr 30", state: "Pan-India" },
                { name: "Eid ul-Fitr", date: "Mar 31", state: "Pan-India" },
              ].map((fest, i) => (
                <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: i < 2 ? "1px solid var(--glass-border)" : "none" }}>
                  <span style={{ fontWeight: "600", color: "var(--text-primary)" }}>{fest.name}</span>
                  <div style={{ textAlign: "right" }}>
                    <span style={{ fontSize: "0.8rem", color: "var(--saffron)", fontWeight: "700", display: "block" }}>{fest.date}</span>
                    <span style={{ fontSize: "0.75rem", color: "var(--text-secondary)" }}>{fest.state}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── TRENDING DESTINATIONS ── */}
        <section>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "30px" }}>
            <h2 style={{ fontSize: "1.9rem", fontWeight: "800", color: "var(--text-primary)" }}>
              <Flame size={22} color="var(--saffron)" style={{ verticalAlign: "middle", marginRight: "8px" }} />
              Trending This Season
            </h2>
          </div>
          <div style={{ display: "flex", gap: "20px", overflowX: "auto", paddingBottom: "12px", scrollbarWidth: "none" }}>
            {[
              { name: "Leh – Ladakh", img: "/N2.jpg", tag: "Scenic" },
              { name: "Varanasi Ghats", img: "/varanasi2.jpg", tag: "Spiritual" },
              { name: "Coorg, Karnataka", img: "/N8.jpg", tag: "Nature" },
              { name: "Jaipur Pink City", img: "/H4.jpg", tag: "Heritage" },
              { name: "Andaman Islands", img: "/N3.jpg", tag: "Beaches" },
            ].map((dest, i) => (
              <motion.div key={i} whileHover={{ y: -6 }} style={{ minWidth: "220px", position: "relative", height: "300px", borderRadius: "20px", overflow: "hidden", flexShrink: 0, boxShadow: "0 10px 30px rgba(0,0,0,0.12)", cursor: "pointer" }}>
                <img src={dest.img} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(0,0,0,0.8) 0%, transparent 55%)" }} />
                <div style={{ position: "absolute", top: "14px", right: "14px", background: "var(--saffron)", borderRadius: "50px", padding: "3px 10px", fontSize: "0.72rem", fontWeight: "700", color: "#fff" }}>{dest.tag}</div>
                <div style={{ position: "absolute", bottom: "18px", left: "18px" }}>
                  <p style={{ color: "#fff", fontWeight: "800", fontSize: "1.1rem" }}>{dest.name}</p>
                  <div style={{ display: "flex", gap: "3px", marginTop: "4px" }}>
                    {[1,2,3,4,5].map(s => <Star key={s} size={12} fill="#FFD700" color="#FFD700" />)}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

      </div>

      <footer style={{ textAlign: "center", padding: "40px 20px", borderTop: "1px solid var(--glass-border)", color: "var(--text-secondary)", fontSize: "0.9rem" }}>
        © {new Date().getFullYear()} India Hub • Jai Hind 🇮🇳
      </footer>
    </div>
  );
}
