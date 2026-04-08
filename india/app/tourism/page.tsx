"use client";

import { useState, useRef } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import {
  Search, Star, MapPin, Calendar, IndianRupee, ArrowRight, Compass,
  Mountain, Waves, Heart, Camera, Filter, ChevronRight, Clock,
  Users, Truck, ShieldCheck, Quote, Share2, MessageCircle, Rss, Video,
  Flame, TrendingUp, Sun, Wind
} from "lucide-react";
import Link from "next/link";

/* ─── DATA ─────────────────────────────────────────────── */
const DESTINATIONS = [
  { name: "Jaipur", state: "Rajasthan", img: "/H4.jpg", rating: 4.8, reviews: 1240, desc: "City of pink forts, palaces, and Rajput heritage.", type: "Heritage" },
  { name: "Goa", state: "Goa", img: "/N3.jpg", rating: 4.7, reviews: 2310, desc: "Sun-drenched beaches, Portuguese vibes, and vibrant nightlife.", type: "Beach" },
  { name: "Manali", state: "Himachal Pradesh", img: "/N5.jpg", rating: 4.9, reviews: 980, desc: "Snow-capped peaks, lush valleys, and snow sports paradise.", type: "Adventure" },
  { name: "Kerala", state: "Kerala", img: "/keralabackwater.jpg", rating: 4.9, reviews: 1780, desc: "Serene backwaters, spice gardens, and Ayurvedic retreats.", type: "Nature" },
  { name: "Varanasi", state: "Uttar Pradesh", img: "/varanasi2.jpg", rating: 4.7, reviews: 1540, desc: "Ancient city on the Ganges — spiritual soul of India.", type: "Spiritual" },
  { name: "Agra", state: "Uttar Pradesh", img: "/Taj2.jpg", rating: 4.8, reviews: 3200, desc: "Home to the Taj Mahal — a monument to eternal love.", type: "Heritage" },
];

const CATEGORIES = [
  { id: "Adventure", label: "Adventure", icon: <Mountain size={24} />, color: "#0ea5e9", bg: "rgba(14,165,233,0.12)", img: "/N4.jpg" },
  { id: "Spiritual", label: "Spiritual", icon: <Star size={24} />, color: "#f59e0b", bg: "rgba(245,158,11,0.12)", img: "/varanasi2.jpg" },
  { id: "Heritage", label: "Heritage", icon: <Compass size={24} />, color: "#FF9933", bg: "rgba(255,153,51,0.12)", img: "/H1.jpg" },
  { id: "Wildlife", label: "Wildlife", icon: <Heart size={24} />, color: "#10b981", bg: "rgba(16,185,129,0.12)", img: "/W3.jpg" },
  { id: "Beach", label: "Beaches", icon: <Waves size={24} />, color: "#06b6d4", bg: "rgba(6,182,212,0.12)", img: "/N3.jpg" },
  { id: "Nature", label: "Nature", icon: <Wind size={24} />, color: "#22c55e", bg: "rgba(34,197,94,0.12)", img: "/N8.jpg" },
];

const EXPERIENCES = [
  { title: "Desert Safari", sub: "Rajasthan", img: "/E1.jpg", caption: "Ride golden dunes at sunset on a royal camel safari." },
  { title: "Backwaters Cruise", sub: "Kerala", img: "/keralabackwater.jpg", caption: "Drift through tranquil canals on a traditional houseboat." },
  { title: "Himalayan Trek", sub: "Himachal Pradesh", img: "/N5.jpg", caption: "Climb above the clouds through pristine alpine meadows." },
  { title: "Ganga Aarti", sub: "Varanasi", img: "/varanasi2.jpg", caption: "Witness the sacred fire ceremony on the banks of the Ganga." },
];

const PACKAGES = [
  {
    name: "Golden Triangle", duration: "6 Days / 5 Nights", price: 18999, oldPrice: 24999,
    highlights: ["Delhi City Tour", "Agra Taj Mahal", "Jaipur Forts", "AC Transport", "4★ Hotels"],
    badge: "Best Seller", color: "#FF9933", img: "/H2.jpg"
  },
  {
    name: "Kerala Serenity", duration: "5 Days / 4 Nights", price: 22499, oldPrice: 29999,
    highlights: ["Munnar Tea Gardens", "Alleppey Houseboat", "Kovalam Beach", "Ayurveda Spa", "Meals Included"],
    badge: "Most Popular", color: "#138808", img: "/keralabackwater.jpg"
  },
  {
    name: "Himalayan Adventure", duration: "7 Days / 6 Nights", price: 26999, oldPrice: 34999,
    highlights: ["Manali Trek", "Rohtang Pass", "River Rafting", "Camping", "Guide Included"],
    badge: "Trending", color: "#0ea5e9", img: "/N5.jpg"
  },
];

const TESTIMONIALS = [
  { name: "Sarah Mitchell", country: "USA 🇺🇸", text: "India Hub made our entire Rajasthan trip seamless. The AI assistant helped us navigate every detail. Truly incredible experience!", rating: 5, avatar: "/C1.jpg" },
  { name: "Yuki Tanaka", country: "Japan 🇯🇵", text: "The Kerala houseboat package was beyond our expectations. Booking was so easy, guides were knowledgeable and warm.", rating: 5, avatar: "/C2.jpg" },
  { name: "Rajesh Kumar", country: "India 🇮🇳", text: "Finally a platform that understands what Indian travellers need! The hidden gems section revealed places I never knew existed.", rating: 5, avatar: "/C7.jpg" },
  { name: "Emma Thompson", country: "UK 🇬🇧", text: "From the e-Visa guidance to recommended local guides — everything was perfect. The Varanasi aarti was life-changing.", rating: 5, avatar: "/C6.jpg" },
];

const TYPES = ["All", "Adventure", "Spiritual", "Heritage", "Beach", "Nature"];

/* ─── STAR RATING ─── */
function Stars({ rating, size = 14 }: { rating: number; size?: number }) {
  return (
    <div style={{ display: "flex", gap: "2px" }}>
      {[1, 2, 3, 4, 5].map(s => (
        <Star key={s} size={size} fill={s <= Math.floor(rating) ? "#fbbf24" : "none"} color="#fbbf24" />
      ))}
    </div>
  );
}

/* ─── SKELETON ─── */
function Skeleton({ h = 280, r = 24 }: { h?: number; r?: number }) {
  return (
    <motion.div animate={{ opacity: [0.4, 0.8, 0.4] }} transition={{ repeat: Infinity, duration: 1.5 }}
      style={{ height: h, borderRadius: r, background: "var(--glass-bg)", border: "1px solid var(--glass-border)" }} />
  );
}

/* ─── MAIN ─── */
export default function TourismPage() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [budget, setBudget] = useState("");
  const [season, setSeason] = useState("");
  const [loading] = useState(false);
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const heroRef = useRef(null);
  const { scrollYProgress: heroScroll } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(heroScroll, [0, 1], [0, 200]);
  const heroOpacity = useTransform(heroScroll, [0, 0.7], [1, 0]);

  const filtered = DESTINATIONS.filter(d => {
    const matchType = activeFilter === "All" || d.type === activeFilter;
    const matchSearch = d.name.toLowerCase().includes(search.toLowerCase()) || d.state.toLowerCase().includes(search.toLowerCase());
    return matchType && matchSearch;
  });

  return (
    <div style={{ background: "var(--bg-color)", minHeight: "100vh", overflowX: "hidden" }}>

      {/* ══════════════════════════════════════════
          1. HERO SECTION
      ══════════════════════════════════════════ */}
      <section ref={heroRef} style={{ position: "relative", height: "100vh", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
        {/* Parallax BG */}
        <motion.div style={{ y: heroY, position: "absolute", inset: 0, zIndex: 0 }}>
          <img src="/Taj2.jpg" style={{ width: "100%", height: "115%", objectFit: "cover" }} />
        </motion.div>

        {/* Overlays */}
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(0,0,0,0.25) 0%, rgba(0,0,0,0.55) 50%, var(--bg-color) 100%)", zIndex: 1 }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to right, rgba(255,153,51,0.1), transparent, rgba(19,136,8,0.08))", zIndex: 1 }} />

        {/* Content */}
        <motion.div style={{ opacity: heroOpacity, position: "relative", zIndex: 2, textAlign: "center", padding: "0 20px", maxWidth: "900px" }}>
          <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5 }}
            style={{ display: "inline-flex", alignItems: "center", gap: "8px", background: "rgba(255,153,51,0.2)", backdropFilter: "blur(12px)", border: "1px solid rgba(255,153,51,0.5)", borderRadius: "50px", padding: "8px 22px", marginBottom: "28px", color: "#FF9933", fontWeight: "700", fontSize: "0.9rem" }}>
            <Flame size={16} /> Ministry of Tourism — India
          </motion.div>

          <motion.h1 initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.7 }}
            style={{ fontSize: "clamp(3rem, 8vw, 7rem)", fontWeight: "900", color: "#fff", lineHeight: 1.0, marginBottom: "24px", textShadow: "0 4px 40px rgba(0,0,0,0.5)" }}>
            Explore <span style={{ color: "#FF9933" }}>Incredible</span> India
          </motion.h1>

          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
            style={{ fontSize: "clamp(1.1rem, 2.5vw, 1.5rem)", color: "rgba(255,255,255,0.85)", fontWeight: "500", marginBottom: "50px", maxWidth: "650px", margin: "0 auto 50px" }}>
            Discover culture, heritage, wildlife, and beauty across every corner of Bharat
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}
            style={{ display: "flex", justifyContent: "center", gap: "18px", flexWrap: "wrap" }}>
            <Link href="/tourism/planner">
              <motion.button whileHover={{ scale: 1.06, boxShadow: "0 14px 40px rgba(255,153,51,0.5)" }} whileTap={{ scale: 0.97 }}
                style={{ padding: "18px 44px", borderRadius: "50px", background: "linear-gradient(135deg, #FF9933, #e68a2e)", color: "#fff", fontSize: "1.1rem", fontWeight: "800", border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: "10px" }}>
                <Calendar size={20} /> Plan Your Trip
              </motion.button>
            </Link>
            <Link href="/explore">
              <motion.button whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.97 }}
                style={{ padding: "18px 44px", borderRadius: "50px", background: "rgba(255,255,255,0.12)", backdropFilter: "blur(16px)", color: "#fff", fontSize: "1.1rem", fontWeight: "700", border: "2px solid rgba(255,255,255,0.35)", cursor: "pointer", display: "flex", alignItems: "center", gap: "10px" }}>
                <Compass size={20} /> Explore Destinations
              </motion.button>
            </Link>
          </motion.div>
        </motion.div>

        {/* Stats ribbon */}
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9 }}
          style={{ position: "absolute", bottom: "60px", left: "50%", transform: "translateX(-50%)", zIndex: 2, display: "flex", gap: "40px", background: "rgba(255,255,255,0.1)", backdropFilter: "blur(20px)", borderRadius: "20px", padding: "20px 50px", border: "1px solid rgba(255,255,255,0.2)" }}>
          {[{ v: "5000+", l: "Destinations" }, { v: "1M+", l: "Happy Tourists" }, { v: "100+", l: "Packages" }, { v: "4.9★", l: "Avg Rating" }].map((s, i) => (
            <div key={i} style={{ textAlign: "center" }}>
              <p style={{ color: "#FF9933", fontWeight: "900", fontSize: "1.6rem" }}>{s.v}</p>
              <p style={{ color: "rgba(255,255,255,0.75)", fontSize: "0.8rem", fontWeight: "600" }}>{s.l}</p>
            </div>
          ))}
        </motion.div>
      </section>

      {/* ══════════════════════════════════════════
          2. SEARCH / FILTER BAR
      ══════════════════════════════════════════ */}
      <section style={{ padding: "0 20px", marginTop: "-10px", position: "relative", zIndex: 10 }}>
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          style={{ maxWidth: "1100px", margin: "0 auto", background: "var(--glass-bg)", backdropFilter: "blur(30px)", borderRadius: "28px", border: "1px solid var(--glass-border)", padding: "30px", boxShadow: "0 20px 60px rgba(0,0,0,0.12)" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr auto auto auto auto", gap: "16px", alignItems: "center" }}>
            {/* Search */}
            <div style={{ position: "relative" }}>
              <Search size={18} style={{ position: "absolute", left: "16px", top: "50%", transform: "translateY(-50%)", color: "var(--saffron)" }} />
              <input value={search} onChange={e => setSearch(e.target.value)}
                placeholder="Search destinations, cities, states..." type="text"
                style={{ width: "100%", padding: "14px 16px 14px 48px", borderRadius: "16px", border: "1px solid var(--glass-border)", background: "var(--bg-darker)", color: "var(--text-primary)", fontSize: "0.95rem", outline: "none" }} />
            </div>

            {/* Budget */}
            <select value={budget} onChange={e => setBudget(e.target.value)}
              style={{ padding: "14px 20px", borderRadius: "16px", border: "1px solid var(--glass-border)", background: "var(--bg-darker)", color: "var(--text-primary)", fontSize: "0.9rem", outline: "none", cursor: "pointer" }}>
              <option value="">Budget (₹)</option>
              <option value="budget">Under ₹10,000</option>
              <option value="mid">₹10k – ₹30k</option>
              <option value="luxury">₹30k+</option>
            </select>

            {/* Season */}
            <select value={season} onChange={e => setSeason(e.target.value)}
              style={{ padding: "14px 20px", borderRadius: "16px", border: "1px solid var(--glass-border)", background: "var(--bg-darker)", color: "var(--text-primary)", fontSize: "0.9rem", outline: "none", cursor: "pointer" }}>
              <option value="">Season</option>
              <option value="winter">Winter (Oct–Feb)</option>
              <option value="summer">Summer (Mar–Jun)</option>
              <option value="monsoon">Monsoon (Jul–Sep)</option>
            </select>

            {/* Type filter */}
            <select style={{ padding: "14px 20px", borderRadius: "16px", border: "1px solid var(--glass-border)", background: "var(--bg-darker)", color: "var(--text-primary)", fontSize: "0.9rem", outline: "none", cursor: "pointer" }}>
              <option>Type</option>
              {TYPES.slice(1).map(t => <option key={t}>{t}</option>)}
            </select>

            {/* CTA */}
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.96 }}
              style={{ padding: "14px 30px", borderRadius: "16px", background: "var(--saffron)", color: "#fff", fontWeight: "800", border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: "8px", whiteSpace: "nowrap" }}>
              <Search size={16} /> Search
            </motion.button>
          </div>

          {/* Type pills */}
          <div style={{ display: "flex", gap: "10px", marginTop: "18px", flexWrap: "wrap" }}>
            {TYPES.map(t => (
              <button key={t} onClick={() => setActiveFilter(t)}
                style={{ padding: "7px 18px", borderRadius: "50px", border: activeFilter === t ? "1px solid var(--saffron)" : "1px solid var(--glass-border)", background: activeFilter === t ? "var(--saffron)" : "transparent", color: activeFilter === t ? "#fff" : "var(--text-secondary)", fontWeight: "700", fontSize: "0.85rem", cursor: "pointer", transition: "all 0.2s" }}>
                {t}
              </button>
            ))}
          </div>
        </motion.div>
      </section>

      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "80px 20px 40px" }}>

        {/* ══════════════════════════════════════════
            3. POPULAR DESTINATIONS
        ══════════════════════════════════════════ */}
        <section style={{ marginBottom: "100px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "50px" }}>
            <div>
              <p style={{ color: "var(--saffron)", fontWeight: "700", fontSize: "0.9rem", textTransform: "uppercase", letterSpacing: "2px", marginBottom: "10px" }}>✈️ Handpicked For You</p>
              <h2 style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)", fontWeight: "900", color: "var(--text-primary)", lineHeight: 1.1 }}>Popular Destinations</h2>
            </div>
            <Link href="/explore">
              <span style={{ color: "var(--saffron)", fontWeight: "700", display: "flex", alignItems: "center", gap: "6px", cursor: "pointer" }}>View All <ChevronRight size={18} /></span>
            </Link>
          </div>

          {loading ? (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", gap: "28px" }}>
              {[1, 2, 3].map(i => <Skeleton key={i} h={460} />)}
            </div>
          ) : (
            <motion.div layout style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", gap: "28px" }}>
              <AnimatePresence>
                {filtered.map((dest, i) => (
                  <motion.div key={dest.name} layout initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ delay: i * 0.07 }} whileHover={{ y: -10 }}
                    style={{ borderRadius: "28px", overflow: "hidden", background: "var(--glass-bg)", border: "1px solid var(--glass-border)", boxShadow: "0 10px 30px rgba(0,0,0,0.06)", cursor: "pointer" }}>
                    {/* Image */}
                    <div style={{ position: "relative", height: "240px", overflow: "hidden" }}>
                      <motion.img src={dest.img} whileHover={{ scale: 1.08 }} transition={{ duration: 0.5 }}
                        style={{ width: "100%", height: "100%", objectFit: "cover" }} loading="lazy" />
                      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(0,0,0,0.5) 0%, transparent 55%)" }} />
                      <div style={{ position: "absolute", top: "16px", left: "16px", background: "var(--saffron)", color: "#fff", padding: "4px 14px", borderRadius: "50px", fontSize: "0.75rem", fontWeight: "800" }}>{dest.type}</div>
                      <motion.button whileHover={{ scale: 1.2 }}
                        style={{ position: "absolute", top: "14px", right: "14px", background: "rgba(255,255,255,0.2)", backdropFilter: "blur(8px)", border: "none", borderRadius: "50%", width: "36px", height: "36px", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", cursor: "pointer" }}>
                        <Heart size={16} />
                      </motion.button>
                      <div style={{ position: "absolute", bottom: "14px", left: "16px" }}>
                        <p style={{ color: "#fff", fontWeight: "800", fontSize: "1.5rem" }}>{dest.name}</p>
                        <p style={{ color: "rgba(255,255,255,0.8)", fontSize: "0.85rem", display: "flex", alignItems: "center", gap: "4px" }}><MapPin size={12} /> {dest.state}</p>
                      </div>
                    </div>

                    {/* Body */}
                    <div style={{ padding: "22px" }}>
                      <p style={{ color: "var(--text-secondary)", fontSize: "0.9rem", lineHeight: "1.6", marginBottom: "16px" }}>{dest.desc}</p>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                          <Stars rating={dest.rating} />
                          <span style={{ fontWeight: "700", color: "var(--text-primary)", fontSize: "0.9rem" }}>{dest.rating}</span>
                          <span style={{ color: "var(--text-secondary)", fontSize: "0.8rem" }}>({dest.reviews.toLocaleString()})</span>
                        </div>
                        <motion.button whileHover={{ scale: 1.05, background: "var(--saffron)" }}
                          style={{ padding: "9px 20px", borderRadius: "50px", background: "var(--bg-darker)", color: "var(--text-primary)", fontWeight: "700", fontSize: "0.85rem", border: "1px solid var(--glass-border)", cursor: "pointer", transition: "all 0.2s" }}>
                          View Details
                        </motion.button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
              {filtered.length === 0 && (
                <div style={{ gridColumn: "1 / -1", textAlign: "center", padding: "80px 0", color: "var(--text-secondary)" }}>
                  <p style={{ fontSize: "3rem", marginBottom: "16px" }}>🔍</p>
                  <p style={{ fontWeight: "700", fontSize: "1.2rem" }}>No destinations match your search</p>
                  <button onClick={() => { setSearch(""); setActiveFilter("All"); }} style={{ marginTop: "16px", color: "var(--saffron)", fontWeight: "700", background: "none", border: "none", cursor: "pointer" }}>Clear Filters</button>
                </div>
              )}
            </motion.div>
          )}
        </section>

        {/* ══════════════════════════════════════════
            4. CATEGORIES
        ══════════════════════════════════════════ */}
        <section style={{ marginBottom: "100px" }}>
          <div style={{ textAlign: "center", marginBottom: "50px" }}>
            <p style={{ color: "var(--saffron)", fontWeight: "700", fontSize: "0.9rem", textTransform: "uppercase", letterSpacing: "2px", marginBottom: "10px" }}>Browse By Mood</p>
            <h2 style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)", fontWeight: "900", color: "var(--text-primary)" }}>Travel Your Way</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))", gap: "20px" }}>
            {CATEGORIES.map((cat, i) => (
              <motion.div key={cat.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                whileHover={{ y: -8, boxShadow: `0 16px 40px ${cat.color}30` }}
                style={{ position: "relative", height: "200px", borderRadius: "24px", overflow: "hidden", cursor: "pointer" }}>
                <img src={cat.img} style={{ width: "100%", height: "100%", objectFit: "cover" }} loading="lazy" />
                <div style={{ position: "absolute", inset: 0, background: `linear-gradient(to top, ${cat.color}dd 0%, ${cat.color}44 50%, transparent 100%)` }} />
                <div style={{ position: "absolute", bottom: "18px", left: 0, right: 0, textAlign: "center" }}>
                  <div style={{ display: "inline-flex", background: "rgba(255,255,255,0.2)", backdropFilter: "blur(8px)", borderRadius: "12px", padding: "8px", marginBottom: "8px", color: "#fff" }}>{cat.icon}</div>
                  <p style={{ color: "#fff", fontWeight: "800", fontSize: "1.1rem" }}>{cat.label}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ══════════════════════════════════════════
            5. FEATURED EXPERIENCES
        ══════════════════════════════════════════ */}
        <section style={{ marginBottom: "100px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "50px" }}>
            <div>
              <p style={{ color: "var(--saffron)", fontWeight: "700", fontSize: "0.9rem", textTransform: "uppercase", letterSpacing: "2px", marginBottom: "10px" }}>🌟 Once-In-A-Lifetime</p>
              <h2 style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)", fontWeight: "900", color: "var(--text-primary)" }}>Featured Experiences</h2>
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gridTemplateRows: "380px 380px", gap: "24px" }}>
            {EXPERIENCES.map((exp, i) => (
              <motion.div key={i} initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                whileHover={{ scale: 1.01 }}
                style={{ position: "relative", borderRadius: "28px", overflow: "hidden", cursor: "pointer", gridColumn: i === 0 ? "1" : i === 1 ? "2" : "auto" }}>
                <motion.img src={exp.img} whileHover={{ scale: 1.06 }} transition={{ duration: 0.6 }}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }} loading="lazy" />
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.2) 50%, transparent 100%)" }} />
                <div style={{ position: "absolute", top: "20px", left: "20px", background: "rgba(255,153,51,0.85)", backdropFilter: "blur(8px)", borderRadius: "50px", padding: "5px 16px", fontSize: "0.78rem", fontWeight: "800", color: "#fff" }}>
                  {exp.sub}
                </div>
                <div style={{ position: "absolute", bottom: "28px", left: "28px", right: "28px" }}>
                  <h3 style={{ color: "#fff", fontWeight: "900", fontSize: "1.8rem", marginBottom: "10px" }}>{exp.title}</h3>
                  <p style={{ color: "rgba(255,255,255,0.8)", fontSize: "0.95rem", lineHeight: "1.6", marginBottom: "20px" }}>{exp.caption}</p>
                  <button style={{ padding: "10px 24px", borderRadius: "50px", background: "rgba(255,255,255,0.15)", backdropFilter: "blur(10px)", color: "#fff", fontWeight: "700", border: "1px solid rgba(255,255,255,0.3)", cursor: "pointer", display: "flex", alignItems: "center", gap: "8px", fontSize: "0.9rem" }}>
                    <Camera size={16} /> Explore Experience
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ══════════════════════════════════════════
            6. TRAVEL PACKAGES
        ══════════════════════════════════════════ */}
        <section style={{ marginBottom: "100px" }}>
          <div style={{ textAlign: "center", marginBottom: "50px" }}>
            <p style={{ color: "var(--saffron)", fontWeight: "700", fontSize: "0.9rem", textTransform: "uppercase", letterSpacing: "2px", marginBottom: "10px" }}>🎒 All-Inclusive</p>
            <h2 style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)", fontWeight: "900", color: "var(--text-primary)", marginBottom: "14px" }}>Travel Packages</h2>
            <p style={{ color: "var(--text-secondary)", fontSize: "1.1rem" }}>Curated experiences with everything taken care of.</p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", gap: "28px" }}>
            {PACKAGES.map((pkg, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                whileHover={{ y: -10 }}
                style={{ borderRadius: "28px", overflow: "hidden", border: i === 1 ? `2px solid ${pkg.color}` : "1px solid var(--glass-border)", background: "var(--glass-bg)", boxShadow: i === 1 ? `0 20px 50px ${pkg.color}25` : "none" }}>
                {/* Image Banner */}
                <div style={{ position: "relative", height: "200px" }}>
                  <img src={pkg.img} style={{ width: "100%", height: "100%", objectFit: "cover" }} loading="lazy" />
                  <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.35)" }} />
                  <div style={{ position: "absolute", top: "16px", right: "16px", background: pkg.color, color: "#fff", padding: "4px 14px", borderRadius: "50px", fontSize: "0.75rem", fontWeight: "800" }}>
                    {pkg.badge}
                  </div>
                  {i === 1 && (
                    <div style={{ position: "absolute", top: "-1px", left: "50%", transform: "translateX(-50%)", background: pkg.color, color: "#fff", padding: "4px 20px", borderRadius: "0 0 14px 14px", fontSize: "0.8rem", fontWeight: "800" }}>
                      ⭐ RECOMMENDED
                    </div>
                  )}
                </div>

                <div style={{ padding: "28px" }}>
                  <h3 style={{ fontSize: "1.5rem", fontWeight: "900", color: "var(--text-primary)", marginBottom: "6px" }}>{pkg.name}</h3>
                  <div style={{ display: "flex", gap: "16px", marginBottom: "20px" }}>
                    <span style={{ display: "flex", alignItems: "center", gap: "5px", color: "var(--text-secondary)", fontSize: "0.85rem" }}><Clock size={14} /> {pkg.duration}</span>
                    <span style={{ display: "flex", alignItems: "center", gap: "5px", color: "var(--text-secondary)", fontSize: "0.85rem" }}><Users size={14} /> Min 2 persons</span>
                  </div>

                  <div style={{ marginBottom: "22px" }}>
                    {pkg.highlights.map((h, j) => (
                      <div key={j} style={{ display: "flex", alignItems: "center", gap: "8px", padding: "6px 0", borderBottom: j < pkg.highlights.length - 1 ? "1px solid var(--glass-border)" : "none" }}>
                        <ShieldCheck size={14} color={pkg.color} />
                        <span style={{ color: "var(--text-secondary)", fontSize: "0.88rem" }}>{h}</span>
                      </div>
                    ))}
                  </div>

                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div>
                      <span style={{ fontSize: "0.8rem", color: "var(--text-secondary)", textDecoration: "line-through" }}>₹{pkg.oldPrice.toLocaleString()}</span>
                      <p style={{ fontSize: "1.8rem", fontWeight: "900", color: pkg.color, lineHeight: 1 }}>₹{pkg.price.toLocaleString()}</p>
                      <span style={{ fontSize: "0.75rem", color: "var(--text-secondary)" }}>per person</span>
                    </div>
                    <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}
                      style={{ padding: "14px 26px", borderRadius: "50px", background: pkg.color, color: "#fff", fontWeight: "800", border: "none", cursor: "pointer", fontSize: "0.95rem", boxShadow: `0 8px 24px ${pkg.color}40` }}>
                      Book Now
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ══════════════════════════════════════════
            7. TESTIMONIALS
        ══════════════════════════════════════════ */}
        <section style={{ marginBottom: "100px" }}>
          <div style={{ textAlign: "center", marginBottom: "50px" }}>
            <p style={{ color: "var(--saffron)", fontWeight: "700", fontSize: "0.9rem", textTransform: "uppercase", letterSpacing: "2px", marginBottom: "10px" }}>💬 Real Stories</p>
            <h2 style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)", fontWeight: "900", color: "var(--text-primary)" }}>Traveller Reviews</h2>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "24px" }}>
            {TESTIMONIALS.map((t, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                whileHover={{ y: -6 }}
                style={{ padding: "30px", background: "var(--glass-bg)", borderRadius: "24px", border: "1px solid var(--glass-border)", boxShadow: "0 8px 30px rgba(0,0,0,0.05)" }}>
                <Quote size={28} color="var(--saffron)" style={{ marginBottom: "16px", opacity: 0.7 }} />
                <p style={{ color: "var(--text-secondary)", fontSize: "0.95rem", lineHeight: "1.8", marginBottom: "24px", fontStyle: "italic" }}>"{t.text}"</p>
                <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                  <div style={{ width: "48px", height: "48px", borderRadius: "50%", overflow: "hidden", border: "2px solid var(--saffron)", flexShrink: 0 }}>
                    <img src={t.avatar} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  </div>
                  <div>
                    <p style={{ fontWeight: "800", color: "var(--text-primary)", marginBottom: "2px" }}>{t.name}</p>
                    <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)" }}>{t.country}</p>
                  </div>
                  <div style={{ marginLeft: "auto" }}>
                    <Stars rating={t.rating} size={12} />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

      </div>

      {/* ══════════════════════════════════════════
          8. CTA BANNER
      ══════════════════════════════════════════ */}
      <section style={{ position: "relative", overflow: "hidden", margin: "0 20px 80px", borderRadius: "40px" }}>
        <img src="/H1.jpg" style={{ width: "100%", height: "400px", objectFit: "cover" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, rgba(255,153,51,0.85), rgba(19,136,8,0.7))" }} />
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", padding: "40px" }}>
          <h2 style={{ fontSize: "clamp(2rem, 5vw, 4rem)", fontWeight: "900", color: "#fff", marginBottom: "16px" }}>Ready to Begin Your Story?</h2>
          <p style={{ color: "rgba(255,255,255,0.9)", fontSize: "1.2rem", marginBottom: "36px" }}>Let us plan the perfect India journey tailored just for you.</p>
          <div style={{ display: "flex", gap: "16px", flexWrap: "wrap", justifyContent: "center" }}>
            <Link href="/tourism/planner">
              <motion.button whileHover={{ scale: 1.06 }} style={{ padding: "16px 40px", borderRadius: "50px", background: "#fff", color: "#FF9933", fontWeight: "900", border: "none", cursor: "pointer", fontSize: "1.1rem" }}>
                Start Planning →
              </motion.button>
            </Link>
            <Link href="/guiders">
              <motion.button whileHover={{ scale: 1.06 }} style={{ padding: "16px 40px", borderRadius: "50px", background: "rgba(255,255,255,0.15)", backdropFilter: "blur(10px)", color: "#fff", fontWeight: "700", border: "2px solid rgba(255,255,255,0.4)", cursor: "pointer", fontSize: "1.05rem" }}>
                Find a Guide
              </motion.button>
            </Link>
          </div>
        </motion.div>
      </section>

      {/* ══════════════════════════════════════════
          9. FOOTER
      ══════════════════════════════════════════ */}
      <footer style={{ background: "var(--bg-darker)", borderTop: "1px solid var(--glass-border)", padding: "60px 20px 30px" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: "50px", marginBottom: "50px" }}>
            {/* Brand */}
            <div>
              <h3 style={{ fontSize: "1.8rem", fontWeight: "900", color: "var(--text-primary)", marginBottom: "14px" }}>India Hub 🇮🇳</h3>
              <p style={{ color: "var(--text-secondary)", lineHeight: "1.7", fontSize: "0.95rem", marginBottom: "24px" }}>
                Your ultimate gateway to experiencing the magic, heritage, and soul of Incredible India.
              </p>
              <div style={{ display: "flex", gap: "12px" }}>
                {[Share2, MessageCircle, Rss, Video].map((Icon, i) => (
                  <motion.button key={i} whileHover={{ scale: 1.1, background: "var(--saffron)", color: "#fff" }}
                    style={{ width: "40px", height: "40px", borderRadius: "12px", background: "var(--glass-bg)", border: "1px solid var(--glass-border)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--text-secondary)", cursor: "pointer", transition: "all 0.2s" }}>
                    <Icon size={18} />
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Explore */}
            <div>
              <p style={{ fontWeight: "800", color: "var(--text-primary)", marginBottom: "20px", fontSize: "1rem" }}>Explore</p>
              {["Destinations", "Experiences", "Packages", "Guiders", "Wildlife"].map(l => (
                <Link key={l} href="/">
                  <p style={{ color: "var(--text-secondary)", padding: "6px 0", fontSize: "0.9rem", cursor: "pointer", transition: "color 0.2s" }}>{l}</p>
                </Link>
              ))}
            </div>

            {/* Services */}
            <div>
              <p style={{ fontWeight: "800", color: "var(--text-primary)", marginBottom: "20px", fontSize: "1rem" }}>Services</p>
              {["Book Tickets", "AI Assistant", "Trip Planner", "e-Visa Help", "Currency"].map(l => (
                <Link key={l} href="/">
                  <p style={{ color: "var(--text-secondary)", padding: "6px 0", fontSize: "0.9rem", cursor: "pointer" }}>{l}</p>
                </Link>
              ))}
            </div>

            {/* Company */}
            <div>
              <p style={{ fontWeight: "800", color: "var(--text-primary)", marginBottom: "20px", fontSize: "1rem" }}>Company</p>
              {["About Us", "Contact", "Privacy Policy", "Terms of Use", "FAQs"].map(l => (
                <Link key={l} href="/">
                  <p style={{ color: "var(--text-secondary)", padding: "6px 0", fontSize: "0.9rem", cursor: "pointer" }}>{l}</p>
                </Link>
              ))}
            </div>
          </div>

          <div style={{ borderTop: "1px solid var(--glass-border)", paddingTop: "28px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "16px" }}>
            <p style={{ color: "var(--text-secondary)", fontSize: "0.88rem" }}>© {new Date().getFullYear()} Incredible India Hub. All rights reserved.</p>
            <div style={{ display: "flex", gap: "24px" }}>
              {["Privacy Policy", "Terms of Use", "Sitemap"].map(l => (
                <Link key={l} href="/"><span style={{ color: "var(--text-secondary)", fontSize: "0.88rem", cursor: "pointer" }}>{l}</span></Link>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}