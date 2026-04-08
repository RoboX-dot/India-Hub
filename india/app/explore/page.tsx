"use client";
import { useState, useRef, useEffect } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import {
  Search, Target, Shield, Rocket, Activity, Info, Map, Sparkles,
  Navigation, Trophy, Medal, Bike, Mountain, Waves, Globe,
  Camera, Music, Utensils, Heart, Star, ChevronRight, ArrowRight, Zap
} from "lucide-react";
import Link from "next/link";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 100 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.12 } }
};

const CATEGORIES = [
  { id: "all", label: "All", icon: <Globe size={16} /> },
  { id: "sports", label: "Sports", icon: <Trophy size={16} /> },
  { id: "nature", label: "Nature", icon: <Mountain size={16} /> },
  { id: "culture", label: "Culture", icon: <Music size={16} /> },
  { id: "adventure", label: "Adventure", icon: <Bike size={16} /> },
  { id: "food", label: "Food", icon: <Utensils size={16} /> },
];

const SPORTS_DATA = [
  {
    title: "Cricket — The Religion",
    img: "/G4.jpg",
    tag: "National Sport",
    desc: "From dusty gullies to packed stadiums — cricket is India's heartbeat.",
    color: "#FF9933",
    stats: ["140 Cr+ fans", "571 Int'l Wins", "4 World Cups"],
  },
  {
    title: "Hockey — A Legacy",
    img: "/G3.jpg",
    tag: "Olympic Gold",
    desc: "8 Olympic gold medals. India's most decorated sport of the 20th century.",
    color: "#138808",
    stats: ["8 Gold Medals", "3× World Champs", "7× Asian Games"],
  },
  {
    title: "Kabaddi — Born in India",
    img: "/G2.jpg",
    tag: "Indigenous Sport",
    desc: "An ancient contact sport now exported globally via Pro Kabaddi League.",
    color: "#7c3aed",
    stats: ["PKL 10 Seasons", "12 Nations play", "Asian Games Gold"],
  },
  {
    title: "Chess — Our Invention",
    img: "/G5.jpg",
    tag: "Ancient Origin",
    desc: "Chaturanga — the origin of chess was born in India 1500 years ago.",
    color: "#0ea5e9",
    stats: ["5 World Champions", "Anand's Era", "Global Grandmasters"],
  },
];

const ADVENTURE_DATA = [
  { title: "Trekking in Himalayas", img: "/N5.jpg", tag: "15,000 ft+", icon: <Mountain size={20} /> },
  { title: "Surfing in Goa", img: "/N3.jpg", tag: "Coastal Waves", icon: <Waves size={20} /> },
  { title: "Cycling — Leh Manali", img: "/N4.jpg", tag: "Epic Route", icon: <Bike size={20} /> },
  { title: "White Water Rafting", img: "/waterfall.jpg", tag: "Rishikesh Rapids", icon: <Zap size={20} /> },
  { title: "Paragliding — Kullu", img: "/N6.jpg", tag: "Himalayan Views", icon: <Navigation size={20} /> },
  { title: "Wildlife Safaris", img: "/W2.jpg", tag: "Jim Corbett", icon: <Shield size={20} /> },
];

const FOOD_DATA = [
  { name: "Biryani", region: "Pan-India", emoji: "🍚", img: "/C7.jpg", tag: "Iconic" },
  { name: "Masala Dosa", region: "South India", emoji: "🫓", img: "/C2.jpg", tag: "Street Food" },
  { name: "Butter Chicken", region: "Punjab", emoji: "🍗", img: "/C6.jpg", tag: "Global Favourite" },
  { name: "Pani Puri", region: "Maharashtra", emoji: "🫙", img: "/C1.jpg", tag: "Heavenly" },
];

export default function ExplorePage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const parallaxRef = useRef(null);
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: parallaxRef, offset: ["start end", "end start"] });
  const { scrollYProgress: heroProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [-100, 100]);
  const heroY = useTransform(heroProgress, [0, 1], [0, 150]);
  const heroOpacity = useTransform(heroProgress, [0, 0.6], [1, 0]);

  return (
    <div style={{ background: "var(--bg-color)", minHeight: "100vh", overflowX: "hidden" }}>

      {/* ── HERO ── */}
      <section ref={heroRef} style={{ position: "relative", height: "90vh", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
        <motion.img
          src="/H3.jpg"
          style={{ y: heroY, position: "absolute", inset: 0, width: "100%", height: "115%", objectFit: "cover", zIndex: 0 }}
        />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, rgba(0,0,0,0.3), rgba(0,0,0,0.6) 60%, var(--bg-color))", zIndex: 1 }} />
        <motion.div style={{ opacity: heroOpacity, position: "relative", zIndex: 2, textAlign: "center", padding: "0 20px" }}>
          <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6 }}
            style={{ display: "inline-flex", alignItems: "center", gap: "8px", background: "rgba(255,153,51,0.15)", backdropFilter: "blur(10px)", border: "1px solid rgba(255,153,51,0.4)", borderRadius: "50px", padding: "8px 20px", marginBottom: "24px", color: "#FF9933", fontWeight: "700" }}>
            <Sparkles size={16} /> Discover Incredible India
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.8 }}
            style={{ fontSize: "clamp(3rem, 7vw, 6rem)", fontWeight: "900", color: "#fff", textShadow: "0 4px 30px rgba(0,0,0,0.5)", marginBottom: "20px", lineHeight: 1.05 }}>
            Explore the Magic ✨
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}
            style={{ fontSize: "1.3rem", color: "rgba(255,255,255,0.85)", maxWidth: "650px", margin: "0 auto 40px" }}>
            Sports, adventure, culture, food &amp; the soul of 1.4 billion stories.
          </motion.p>

          {/* Search Bar */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
            style={{ display: "flex", justifyContent: "center", maxWidth: "700px", margin: "0 auto" }}>
            <div style={{ display: "flex", alignItems: "center", background: "rgba(255,255,255,0.1)", backdropFilter: "blur(20px)", border: "1px solid rgba(255,255,255,0.3)", borderRadius: "50px", padding: "8px 8px 8px 24px", width: "100%", boxShadow: "0 10px 40px rgba(0,0,0,0.3)" }}>
              <Search size={20} color="rgba(255,255,255,0.7)" />
              <input type="text" placeholder="Search places, sports, food, culture..." style={{ background: "transparent", border: "none", padding: "12px 16px", fontSize: "1rem", color: "#fff", width: "100%", outline: "none" }} />
              <button style={{ background: "var(--saffron)", color: "#fff", padding: "12px 28px", borderRadius: "50px", fontWeight: "700", border: "none", cursor: "pointer", boxShadow: "0 4px 15px rgba(255,153,51,0.5)", display: "flex", alignItems: "center", gap: "8px", whiteSpace: "nowrap" }}>
                Explore <ArrowRight size={16} />
              </button>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* ── CATEGORY FILTER BAR ── */}
      <div style={{ position: "sticky", top: "70px", zIndex: 50, padding: "16px 20px", background: "rgba(var(--bg-color-raw, 255,255,255), 0.85)", backdropFilter: "blur(20px)", borderBottom: "1px solid var(--glass-border)" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", display: "flex", gap: "12px", overflowX: "auto", scrollbarWidth: "none" }}>
          {CATEGORIES.map((cat) => (
            <button key={cat.id} onClick={() => setActiveCategory(cat.id)}
              style={{ display: "flex", alignItems: "center", gap: "8px", padding: "10px 22px", borderRadius: "50px", border: activeCategory === cat.id ? "1px solid var(--saffron)" : "1px solid var(--glass-border)", background: activeCategory === cat.id ? "var(--saffron)" : "var(--glass-bg)", color: activeCategory === cat.id ? "#fff" : "var(--text-secondary)", fontWeight: "700", cursor: "pointer", whiteSpace: "nowrap", transition: "all 0.25s", fontSize: "0.9rem" }}>
              {cat.icon} {cat.label}
            </button>
          ))}
        </div>
      </div>

      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "80px 20px 120px" }}>

        {/* ── SPORTS SECTION ── */}
        <AnimatePresence>
          {(activeCategory === "all" || activeCategory === "sports") && (
            <motion.section key="sports" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} style={{ marginBottom: "100px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "40px" }}>
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "8px" }}>
                    <div style={{ width: "5px", height: "40px", background: "linear-gradient(to bottom, #FF9933, #138808)", borderRadius: "3px" }} />
                    <h2 style={{ fontSize: "2.8rem", fontWeight: "900", color: "var(--text-primary)" }}>🏅 Sports &amp; Glory</h2>
                  </div>
                  <p style={{ color: "var(--text-secondary)", fontSize: "1.1rem", paddingLeft: "17px" }}>From ancient kabaddi to modern cricket — India competes with heart.</p>
                </div>
                <Link href="/explore">
                  <span style={{ color: "var(--saffron)", fontWeight: "700", display: "flex", alignItems: "center", gap: "4px", cursor: "pointer", whiteSpace: "nowrap" }}>All Sports <ChevronRight size={16} /></span>
                </Link>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "28px" }}>
                {SPORTS_DATA.map((sport, i) => (
                  <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                    whileHover={{ y: -10, boxShadow: `0 20px 50px ${sport.color}25` }}
                    style={{ borderRadius: "28px", overflow: "hidden", background: "var(--glass-bg)", border: `1px solid ${sport.color}22`, cursor: "pointer" }}>
                    <div style={{ position: "relative", height: "220px" }}>
                      <img src={sport.img} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                      <div style={{ position: "absolute", inset: 0, background: `linear-gradient(to top, rgba(0,0,0,0.8) 0%, transparent 50%)` }} />
                      <div style={{ position: "absolute", top: "16px", left: "16px", background: sport.color, borderRadius: "50px", padding: "4px 12px", fontSize: "0.75rem", fontWeight: "800", color: "#fff" }}>{sport.tag}</div>
                    </div>
                    <div style={{ padding: "24px" }}>
                      <h3 style={{ fontSize: "1.4rem", fontWeight: "800", color: "var(--text-primary)", marginBottom: "10px" }}>{sport.title}</h3>
                      <p style={{ color: "var(--text-secondary)", fontSize: "0.9rem", lineHeight: "1.6", marginBottom: "18px" }}>{sport.desc}</p>
                      <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                        {sport.stats.map((stat, j) => (
                          <span key={j} style={{ background: `${sport.color}15`, color: sport.color, padding: "4px 10px", borderRadius: "50px", fontSize: "0.75rem", fontWeight: "700" }}>{stat}</span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Sports Banner */}
              <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
                style={{ marginTop: "40px", position: "relative", height: "280px", borderRadius: "32px", overflow: "hidden" }}>
                <img src="/G1.jpg" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to right, rgba(0,0,0,0.85), rgba(0,0,0,0.3))", display: "flex", alignItems: "center", padding: "60px" }}>
                  <div>
                    <div style={{ display: "flex", gap: "20px", marginBottom: "20px" }}>
                      {[{ label: "Olympic Medals", value: "35+" }, { label: "World Champions", value: "50+" }, { label: "Sports Federations", value: "100+" }].map((s, i) => (
                        <div key={i} style={{ textAlign: "center" }}>
                          <p style={{ fontSize: "2rem", fontWeight: "900", color: "#FF9933" }}>{s.value}</p>
                          <p style={{ fontSize: "0.8rem", color: "rgba(255,255,255,0.7)", fontWeight: "600" }}>{s.label}</p>
                        </div>
                      ))}
                    </div>
                    <h3 style={{ fontSize: "2rem", fontWeight: "900", color: "#fff" }}>India's Olympic Story</h3>
                    <p style={{ color: "rgba(255,255,255,0.75)", marginTop: "8px" }}>A century of pride, sweat, and international glory.</p>
                  </div>
                </div>
              </motion.div>
            </motion.section>
          )}
        </AnimatePresence>

        {/* ── PRIDE OF INDIA ── */}
        {(activeCategory === "all" || activeCategory === "culture") && (
          <section style={{ marginBottom: "100px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "16px" }}>
              <div style={{ width: "5px", height: "40px", background: "linear-gradient(to bottom, #FF9933, #FFFFFF)", borderRadius: "3px" }} />
              <h2 style={{ fontSize: "2.8rem", fontWeight: "900", color: "var(--text-primary)" }}>🇮🇳 Pride of India</h2>
            </div>
            <p style={{ color: "var(--text-secondary)", lineHeight: "1.6", marginBottom: "40px", paddingLeft: "17px", fontSize: "1.1rem" }}>Achievements that made the world look East.</p>
            <div style={{ display: "flex", gap: "24px", overflowX: "auto", paddingBottom: "12px", scrollbarWidth: "none" }}>
              {[
                { title: "ISRO Space Missions", img: "/P1.jpg", desc: "Reaching the moon and beyond with Mangalyaan & Chandrayaan." },
                { title: "Economic Independence", img: "/P2.jpg", desc: "A rapidly growing digital infrastructure uniting 1.4 billion people." },
                { title: "Cultural Heritage", img: "/H2.jpg", desc: "Preserving monuments of unparalleled beauty and mathematical genius." },
                { title: "Sustainable Future", img: "/N2.jpg", desc: "Championing global environmental initiatives natively." },
                { title: "Digital India", img: "/A4.jpg", desc: "UPI transactions crossing 10 billion monthly — the world's largest fintech." },
              ].map((item, i) => (
                <motion.div key={i} whileHover={{ y: -8 }} initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                  style={{ minWidth: "320px", borderRadius: "24px", overflow: "hidden", background: "var(--glass-bg)", border: "1px solid var(--glass-border)", flexShrink: 0 }}>
                  <img src={item.img} style={{ width: "100%", height: "200px", objectFit: "cover" }} />
                  <div style={{ padding: "24px" }}>
                    <h3 style={{ fontSize: "1.3rem", fontWeight: "800", color: "var(--text-primary)", marginBottom: "8px" }}>{item.title}</h3>
                    <p style={{ color: "var(--text-secondary)", lineHeight: "1.6", fontSize: "0.95rem" }}>{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>
        )}

        {/* ── ADVENTURE SECTION ── */}
        {(activeCategory === "all" || activeCategory === "adventure") && (
          <section style={{ marginBottom: "100px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "16px" }}>
              <div style={{ width: "5px", height: "40px", background: "linear-gradient(to bottom, #0ea5e9, #7c3aed)", borderRadius: "3px" }} />
              <h2 style={{ fontSize: "2.8rem", fontWeight: "900", color: "var(--text-primary)" }}>🧗 Adventure &amp; Thrills</h2>
            </div>
            <p style={{ color: "var(--text-secondary)", marginBottom: "40px", paddingLeft: "17px", fontSize: "1.1rem" }}>Heart-pounding experiences across India's diverse terrains.</p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "20px" }}>
              {ADVENTURE_DATA.map((adv, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                  whileHover={{ scale: 1.02 }}
                  style={{ position: "relative", height: i === 0 ? "400px" : "280px", borderRadius: "24px", overflow: "hidden", gridColumn: i === 0 ? "span 2" : "span 1", cursor: "pointer" }}>
                  <img src={adv.img} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(0,0,0,0.85) 0%, transparent 55%)" }} />
                  <div style={{ position: "absolute", top: "16px", left: "16px", background: "rgba(14,165,233,0.85)", backdropFilter: "blur(8px)", borderRadius: "12px", padding: "8px 14px", display: "flex", alignItems: "center", gap: "8px", color: "#fff", fontWeight: "700", fontSize: "0.85rem" }}>
                    {adv.icon} {adv.tag}
                  </div>
                  <div style={{ position: "absolute", bottom: "20px", left: "20px" }}>
                    <h3 style={{ color: "#fff", fontWeight: "800", fontSize: "1.4rem" }}>{adv.title}</h3>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>
        )}

        {/* ── NATURE SECTION ── */}
        {(activeCategory === "all" || activeCategory === "nature") && (
          <section ref={parallaxRef} style={{ marginBottom: "100px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "16px" }}>
              <div style={{ width: "5px", height: "40px", background: "linear-gradient(to bottom, #138808, #0ea5e9)", borderRadius: "3px" }} />
              <h2 style={{ fontSize: "2.8rem", fontWeight: "900", color: "var(--text-primary)" }}>🏞️ Wild &amp; Beautiful India</h2>
            </div>
            <p style={{ color: "var(--text-secondary)", marginBottom: "40px", paddingLeft: "17px", fontSize: "1.1rem" }}>From mighty Himalayas to serene backwaters — nature in full bloom.</p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gridAutoRows: "280px", gap: "20px" }}>
              {[
                { src: "/N3.jpg", title: "Lush Waterfalls", span: "2 / span 2 / auto / span 2" },
                { src: "/N7.jpg", title: "Misty Valleys", span: "auto / span 1 / auto / span 1" },
                { src: "/N8.jpg", title: "Backwaters", span: "auto / span 1 / auto / span 1" },
                { src: "/N5.jpg", title: "Himalayan Peaks", span: "auto / span 2 / auto / span 2" },
                { src: "/elephant.jpg", title: "Wild Elephants", span: "auto / span 1 / auto / span 1" },
                { src: "/peacock.jpg", title: "National Bird", span: "auto / span 1 / auto / span 1" },
              ].map((img, i) => (
                <motion.div key={i} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                  whileHover={{ scale: 1.02 }}
                  style={{ position: "relative", borderRadius: "24px", overflow: "hidden", gridArea: img.span, cursor: "pointer" }}>
                  <motion.img src={img.src} whileHover={{ scale: 1.08 }} transition={{ duration: 0.6 }} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 50%)" }} />
                  <span style={{ position: "absolute", bottom: "18px", left: "18px", color: "#fff", fontWeight: "800", fontSize: "1.2rem" }}>{img.title}</span>
                </motion.div>
              ))}
            </div>
          </section>
        )}

        {/* ── FOOD & CULTURE SECTION ── */}
        {(activeCategory === "all" || activeCategory === "food" || activeCategory === "culture") && (
          <section style={{ marginBottom: "100px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "16px" }}>
              <div style={{ width: "5px", height: "40px", background: "linear-gradient(to bottom, #f59e0b, #ef4444)", borderRadius: "3px" }} />
              <h2 style={{ fontSize: "2.8rem", fontWeight: "900", color: "var(--text-primary)" }}>🍛 Food &amp; Culture</h2>
            </div>
            <p style={{ color: "var(--text-secondary)", marginBottom: "40px", paddingLeft: "17px", fontSize: "1.1rem" }}>A tapestry of flavours, traditions, and festivals.</p>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: "24px", marginBottom: "50px" }}>
              {FOOD_DATA.map((food, i) => (
                <motion.div key={i} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                  whileHover={{ y: -8 }}
                  style={{ position: "relative", height: "280px", borderRadius: "24px", overflow: "hidden", cursor: "pointer" }}>
                  <img src={food.img} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(0,0,0,0.88) 0%, transparent 55%)" }} />
                  <div style={{ position: "absolute", top: "14px", right: "14px", background: "#f59e0b", borderRadius: "50px", padding: "4px 12px", fontSize: "0.75rem", fontWeight: "800", color: "#fff" }}>{food.tag}</div>
                  <div style={{ position: "absolute", bottom: "20px", left: "20px" }}>
                    <p style={{ fontSize: "2rem", marginBottom: "4px" }}>{food.emoji}</p>
                    <p style={{ color: "#fff", fontWeight: "800", fontSize: "1.3rem" }}>{food.name}</p>
                    <p style={{ color: "rgba(255,255,255,0.7)", fontSize: "0.85rem", display: "flex", alignItems: "center", gap: "5px" }}>📍 {food.region}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Culture Cards */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "24px" }}>
              {[
                { title: "Festivals of Light", icon: "🪔", desc: "Diwali, Holi, Onam — each region celebrates life with fire and colour.", color: "#f59e0b" },
                { title: "Classical Dance", icon: "💃", desc: "Bharatanatyam, Kathak, Odissi — ancient stories told through movement.", color: "#ec4899" },
                { title: "Sacred Music", icon: "🎵", desc: "From Carnatic ragas to qawwali — music that heals and unites.", color: "#8b5cf6" },
              ].map((c, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                  whileHover={{ y: -6 }}
                  style={{ padding: "32px", background: "var(--glass-bg)", borderRadius: "24px", border: `1px solid ${c.color}22`, position: "relative", overflow: "hidden" }}>
                  <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "4px", background: c.color }} />
                  <div style={{ fontSize: "2.5rem", marginBottom: "16px" }}>{c.icon}</div>
                  <h3 style={{ fontSize: "1.4rem", fontWeight: "800", color: "var(--text-primary)", marginBottom: "12px" }}>{c.title}</h3>
                  <p style={{ color: "var(--text-secondary)", lineHeight: "1.7", fontSize: "0.95rem" }}>{c.desc}</p>
                </motion.div>
              ))}
            </div>
          </section>
        )}

        {/* ── ARMED FORCES PARALLAX ── */}
        {(activeCategory === "all") && (
          <section style={{ position: "relative", borderRadius: "32px", overflow: "hidden", marginBottom: "100px" }}>
            <motion.div style={{ y, position: "absolute", inset: 0, background: "url('/A2.jpg') center/cover", opacity: 0.2, zIndex: 0 }} />
            <div style={{ position: "relative", zIndex: 1, background: "linear-gradient(135deg, rgba(15,17,21,0.92), rgba(15,17,21,0.75))", padding: "80px 60px", borderRadius: "32px" }}>
              <div style={{ maxWidth: "900px", margin: "0 auto", textAlign: "center" }}>
                <motion.h2 initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
                  style={{ fontSize: "3rem", fontWeight: "900", color: "#fff", marginBottom: "16px" }}>🪖 Guardians of the Nation</motion.h2>
                <div style={{ width: "80px", height: "5px", background: "linear-gradient(to right, #FF9933, #fff, #138808)", margin: "0 auto 50px", borderRadius: "3px" }} />
                <motion.div variants={staggerContainer} initial="hidden" whileInView="show" viewport={{ once: true }}
                  style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "30px" }}>
                  {[
                    { name: "Indian Army", icon: <Shield size={36} color="#FF9933" />, desc: "Valour on the highest battlefields on Earth." },
                    { name: "Indian Navy", icon: <Navigation size={36} color="#fff" />, desc: "Protecting 7,516 km of strategic coastline." },
                    { name: "Indian Air Force", icon: <Target size={36} color="#138808" />, desc: "Touching the sky with unmatched glory." },
                  ].map((force, i) => (
                    <motion.div key={i} variants={fadeUp}
                      style={{ padding: "36px", background: "rgba(255,255,255,0.06)", backdropFilter: "blur(12px)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "24px" }}>
                      <div style={{ marginBottom: "18px" }}>{force.icon}</div>
                      <h3 style={{ fontSize: "1.6rem", color: "#fff", fontWeight: "800", marginBottom: "12px" }}>{force.name}</h3>
                      <p style={{ color: "rgba(255,255,255,0.7)", fontSize: "1rem", lineHeight: "1.6" }}>{force.desc}</p>
                    </motion.div>
                  ))}
                </motion.div>
              </div>
            </div>
          </section>
        )}

      </div>

      {/* Global style for scrollbar hiding */}
      <style jsx global>{`
        .hide-scrollbar::-webkit-scrollbar { display: none; }
        .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </div>
  );
}