"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  MapPin, ChevronRight, Clock, Calendar, Star,
  Shield, Leaf, Eye, Zap, TreePine, Droplets,
  ArrowRight, Share2, MessageCircle, Rss, Video, Navigation
} from "lucide-react";
import Link from "next/link";

/* ─────────────────────────────────────────────────── */
/*  THEME: CSS variable tokens (dark + light aware)   */
/* ─────────────────────────────────────────────────── */
// These are injected into a <style> block so they cascade from the
// global .dark / :root toggle already in globals.css
const WILD_VARS = `
  :root {
    --w-bg0: #f0f5ec;
    --w-bg1: #e6ede0;
    --w-bg2: #dce8d4;
    --w-panel: rgba(220, 235, 210, 0.75);
    --w-border: rgba(34, 134, 58, 0.25);
    --w-border-fx: rgba(34, 134, 58, 0.6);
    --w-green: #22863a;
    --w-green-glow: rgba(34,134,58,0.3);
    --w-gold: #a0762f;
    --w-text: #1a2b14;
    --w-text-dim: rgba(30,50,20,0.6);
    --w-overlay: rgba(240,245,236,0.85);
    --w-track: rgba(0,0,0,0.08);
  }
  .dark {
    --w-bg0: #040d06;
    --w-bg1: #081209;
    --w-bg2: #0c1a0e;
    --w-panel: rgba(5, 18, 7, 0.75);
    --w-border: rgba(57, 211, 83, 0.18);
    --w-border-fx: rgba(57, 211, 83, 0.5);
    --w-green: #39d353;
    --w-green-glow: rgba(57,211,83,0.35);
    --w-gold: #d4a853;
    --w-text: #e2f0d8;
    --w-text-dim: rgba(200,230,195,0.65);
    --w-overlay: rgba(4,13,6,0.85);
    --w-track: rgba(255,255,255,0.08);
  }
`;

/* ─── STATIC DATA ────────────────────────────────── */
const PARKS = [
  { name: "Jim Corbett",   state: "Uttarakhand",  img: "/W3.jpg",       animals: ["🐯 Tiger","🦜 Leopard","🦌 Deer"],            tag: "India's Oldest",   area: "1,318 km²" },
  { name: "Kaziranga",     state: "Assam",         img: "/elephant.jpg", animals: ["🦏 Rhino","🐯 Tiger","🐘 Elephant"],          tag: "UNESCO Heritage",  area: "858 km²"   },
  { name: "Ranthambore",   state: "Rajasthan",     img: "/tiger.jpg",    animals: ["🐯 Tiger","🐊 Crocodile","🦅 Raptor"],         tag: "Tiger Stronghold", area: "1,334 km²" },
  { name: "Sundarbans",    state: "West Bengal",   img: "/W1.jpg",       animals: ["🐯 Bengal Tiger","🦈 Shark","🦅 Stork"],       tag: "Mangrove Delta",   area: "10,000 km²"},
  { name: "Periyar",       state: "Kerala",        img: "/W2.jpg",       animals: ["🐘 Elephant","🐗 Gaur","🦦 Otter"],            tag: "Tiger Reserve",    area: "925 km²"   },
  { name: "Gir Forest",    state: "Gujarat",       img: "/W4.jpg",       animals: ["🦁 Asiatic Lion","🐆 Leopard","🐊 Crocodile"], tag: "Last Lions",       area: "1,412 km²" },
];

const ANIMALS = [
  { name: "Bengal Tiger",    img: "/tiger.jpg",    fact: "Can leap up to 10 metres in a single bound.",                            status: "Endangered",   accentColor: "#f97316" },
  { name: "Asian Elephant",  img: "/elephant.jpg", fact: "Communicate through infrasonic vibrations felt through the ground.",     status: "Vulnerable",   accentColor: "#a855f7" },
  { name: "Indian Peacock",  img: "/peacock.jpg",  fact: "National bird of India with 200 feathers in its train.",                status: "Least Concern",accentColor: "#22c55e" },
  { name: "Snow Leopard",    img: "/N5.jpg",       fact: "Can travel 40 km/day through rugged mountain terrain.",                  status: "Vulnerable",   accentColor: "#38bdf8" },
  { name: "One-horned Rhino",img: "/W3.jpg",       fact: "95% of the global population lives in India's Kaziranga.",              status: "Vulnerable",   accentColor: "#d4a853" },
  { name: "Indian Gaur",     img: "/W2.jpg",       fact: "World's largest cattle species — weighs up to 1,500 kg.",               status: "Vulnerable",   accentColor: "#84cc16" },
];

const SAFARIS = [
  { type: "Jeep Safari",      img: "/W4.jpg",       duration: "3–4 hours", difficulty: "Easy",     bestSeason: "Oct – Apr", price: "₹1,200", accentColor: "#f97316", desc: "Traditional 6-seater open jeeps penetrate deep forest zones, guided by expert naturalists.", icon: <Navigation size={28} /> },
  { type: "Elephant Safari",  img: "/elephant.jpg", duration: "2–3 hours", difficulty: "Easy",     bestSeason: "Nov – Mar", price: "₹2,500", accentColor: "#d4a853", desc: "Traverse tall grasslands on elephant-back — the most ancient and intimate way to explore.", icon: <Shield size={28} /> },
  { type: "Bird Watching",    img: "/N7.jpg",       duration: "4–6 hours", difficulty: "Moderate", bestSeason: "Sep – Jan", price: "₹800",   accentColor: "#39d353", desc: "India's 1,350+ bird species await. Dawn excursions with binoculars and expert ornithologists.", icon: <Eye size={28} /> },
];

const CONSERVATION = [
  { label: "Tiger Count Growth",      value: 75, desc: "India hosts 75% of world's wild tigers — up from 1,411 in 2006 to 3,682 in 2023.", icon: <Shield size={20} />,   accentColor: "#f97316" },
  { label: "Protected Area Coverage", value: 55, desc: "5.2% of India's land is formally protected through national parks and sanctuaries.",  icon: <TreePine size={20} />, accentColor: "#39d353" },
  { label: "Project Rhino Success",   value: 90, desc: "Indian one-horned rhino recovered from 200 individuals in 1900 to 4,000 today.",     icon: <Leaf size={20} />,    accentColor: "#d4a853" },
  { label: "Marine Biodiversity",     value: 40, desc: "India's coastline shelters 12% of world's fish species across 7,516 km.",             icon: <Droplets size={20} />,accentColor: "#38bdf8" },
];

const TESTIMONIALS = [
  { name: "Priya Mehta",    from: "Mumbai 🇮🇳",    text: "The Ranthambore jeep safari changed my life. Seeing a tiger 3 metres away will never leave me.",           rating: 5, img: "/C7.jpg" },
  { name: "David Coleman",  from: "Australia 🇦🇺",  text: "Sundarbans at dawn is the most haunting, beautiful experience I've ever had. Truly life-altering.",         rating: 5, img: "/C2.jpg" },
  { name: "Lin Wei",        from: "China 🇨🇳",      text: "Bird watching at Kaziranga was beyond expectations. 400+ species in a morning. Guide knew every call.",     rating: 5, img: "/C6.jpg" },
];

const MAP_PINS = [
  { name: "Jim Corbett",  top: "22%", left: "28%", accentColor: "#f97316" },
  { name: "Kaziranga",    top: "30%", left: "70%", accentColor: "#d4a853" },
  { name: "Ranthambore",  top: "40%", left: "22%", accentColor: "#39d353" },
  { name: "Sundarbans",   top: "52%", left: "68%", accentColor: "#38bdf8" },
  { name: "Periyar",      top: "80%", left: "30%", accentColor: "#a855f7" },
  { name: "Gir Forest",   top: "55%", left: "14%", accentColor: "#84cc16" },
];

/* ─── Pre-computed stable particle positions ─────── */
// These are deterministic — no Math.random() during render.
const FIREFLY_SEEDS = [
  { x: 12, y: 15, dx: 18, dy: -42, dur: 5.2, repeat: 2.1 },
  { x: 28, y: 62, dx: -9, dy: -55, dur: 6.8, repeat: 1.4 },
  { x: 45, y: 33, dx: 25, dy: -30, dur: 4.5, repeat: 3.2 },
  { x: 67, y: 80, dx: -15,dy: -48, dur: 7.1, repeat: 0.8 },
  { x: 83, y: 20, dx: 10, dy: -60, dur: 5.9, repeat: 2.5 },
  { x: 5,  y: 55, dx: 20, dy: -35, dur: 6.3, repeat: 1.9 },
  { x: 55, y: 10, dx: -20,dy: -50, dur: 5.0, repeat: 3.6 },
  { x: 90, y: 45, dx: 12, dy: -40, dur: 7.6, repeat: 0.5 },
  { x: 35, y: 88, dx: -8, dy: -55, dur: 4.9, repeat: 2.9 },
  { x: 72, y: 70, dx: 22, dy: -28, dur: 6.1, repeat: 1.7 },
  { x: 18, y: 40, dx: -12,dy: -45, dur: 5.5, repeat: 2.3 },
  { x: 60, y: 25, dx: 16, dy: -52, dur: 7.0, repeat: 0.9 },
  { x: 40, y: 75, dx: -18,dy: -38, dur: 5.8, repeat: 3.0 },
  { x: 77, y: 50, dx: 9,  dy: -60, dur: 4.7, repeat: 2.7 },
  { x: 22, y: 90, dx: 14, dy: -42, dur: 6.5, repeat: 1.3 },
  { x: 50, y: 60, dx: -10,dy: -35, dur: 5.3, repeat: 3.4 },
];
const LEAF_SEEDS = [
  { x: 5,  delay: 0   },
  { x: 18, delay: 1.5 },
  { x: 31, delay: 3.0 },
  { x: 44, delay: 0.8 },
  { x: 57, delay: 2.2 },
  { x: 70, delay: 4.1 },
  { x: 83, delay: 1.1 },
  { x: 96, delay: 3.5 },
];

/* ─── COMPONENTS ────────────────────────────────── */
function Stars({ n }: { n: number }) {
  return (
    <div style={{ display: "flex", gap: "2px" }}>
      {Array.from({ length: n }).map((_, i) => <Star key={i} size={13} fill="#d4a853" color="#d4a853" />)}
    </div>
  );
}

function StatBar({ label, value, desc, icon, accentColor }: { label: string; value: number; desc: string; icon: React.ReactNode; accentColor: string }) {
  return (
    <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
      style={{ padding: "28px", background: "var(--w-panel)", borderRadius: "20px", border: "1px solid var(--w-border)", backdropFilter: "blur(16px)" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "14px" }}>
        <div style={{ color: accentColor }}>{icon}</div>
        <h4 style={{ color: "var(--w-text)", fontWeight: "800", fontSize: "1rem" }}>{label}</h4>
      </div>
      <div style={{ height: "8px", background: "var(--w-track)", borderRadius: "50px", overflow: "hidden", marginBottom: "14px" }}>
        <motion.div initial={{ width: 0 }} whileInView={{ width: `${value}%` }} viewport={{ once: true }} transition={{ duration: 1.5, delay: 0.3, ease: "easeOut" }}
          style={{ height: "100%", borderRadius: "50px", background: `linear-gradient(90deg, ${accentColor}, ${accentColor}88)`, boxShadow: `0 0 8px ${accentColor}` }} />
      </div>
      <p style={{ color: "var(--w-text-dim)", fontSize: "0.85rem", lineHeight: "1.6" }}>{desc}</p>
    </motion.div>
  );
}

/* ═══════════════════════════════════ MAIN PAGE ══════════════════════════ */
export default function WildlifePage() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY       = useTransform(scrollYProgress, [0, 1], [0, 250]);
  const heroScale   = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  // ── Client-only particles (fix hydration error) ──
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);

  return (
    <>
      {/* Inject scoped CSS variables */}
      <style>{WILD_VARS}</style>

      <div style={{ background: "var(--w-bg0)", minHeight: "100vh", overflowX: "hidden", color: "var(--w-text)", transition: "background 0.3s, color 0.3s" }}>

        {/* ══════════ 1. HERO ══════════ */}
        <section ref={heroRef} style={{ position: "relative", height: "100vh", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
          <motion.div style={{ y: heroY, scale: heroScale, position: "absolute", inset: "-10%", zIndex: 0 }}>
            <img src="/tiger.jpg" alt="Tiger" style={{ width: "100%", height: "100%", objectFit: "cover", filter: "brightness(0.4) saturate(0.75)" }} />
          </motion.div>

          {/* Dark jungle overlay */}
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(4,13,6,0.35) 0%, rgba(4,13,6,0.6) 55%, var(--w-bg0) 100%)", zIndex: 1 }} />
          <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at 20% 80%, var(--w-green-glow) 0%, transparent 60%)", zIndex: 1 }} />
          <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "30%", background: "linear-gradient(to bottom, rgba(4,13,6,0.7), transparent)", zIndex: 1 }} />

          {/* ── Fireflies — only after hydration ── */}
          {mounted && FIREFLY_SEEDS.map((f, i) => (
            <motion.div key={i}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: [0, 0.9, 0.5, 1, 0], scale: [0, 1, 0.7, 1, 0], x: [0, f.dx, 0], y: [0, f.dy, 0] }}
              transition={{ duration: f.dur, delay: i * 0.4, repeat: Infinity, repeatDelay: f.repeat }}
              style={{ position: "absolute", left: `${f.x}%`, top: `${f.y}%`, width: "5px", height: "5px", borderRadius: "50%", background: "var(--w-green)", boxShadow: "0 0 8px var(--w-green), 0 0 18px var(--w-green-glow)", zIndex: 2, pointerEvents: "none" }}
            />
          ))}

          {/* ── Falling leaves — only after hydration ── */}
          {mounted && LEAF_SEEDS.map((l, i) => (
            <motion.div key={i}
              initial={{ y: -20, x: 0, opacity: 1, rotate: 0 }}
              animate={{ y: "100vh", x: [0, 28, -18, 36, 0], opacity: [1, 0.8, 0.5, 0], rotate: [0, 45, -30, 60] }}
              transition={{ duration: 9 + i * 0.7, delay: l.delay, repeat: Infinity, ease: "linear" }}
              style={{ position: "absolute", left: `${l.x}%`, top: 0, fontSize: "1.1rem", zIndex: 2, pointerEvents: "none" }}>
              🍃
            </motion.div>
          ))}

          {/* Hero content */}
          <motion.div style={{ opacity: heroOpacity, position: "relative", zIndex: 3, textAlign: "center", padding: "0 20px", maxWidth: "950px" }}>
            <motion.div initial={{ opacity: 0, y: -18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
              style={{ display: "inline-flex", alignItems: "center", gap: "8px", background: "rgba(57,211,83,0.1)", backdropFilter: "blur(12px)", border: "1px solid var(--w-border)", borderRadius: "50px", padding: "7px 20px", marginBottom: "28px", color: "var(--w-green)", fontWeight: "700", fontSize: "0.88rem", letterSpacing: "1px" }}>
              <Leaf size={14} /> Project Tiger • Ministry of Forests
            </motion.div>

            <motion.h1 initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, duration: 0.7 }}
              style={{ fontSize: "clamp(3.5rem, 9vw, 8rem)", fontWeight: "900", lineHeight: 0.95, marginBottom: "24px", letterSpacing: "-2px" }}>
              <span style={{ color: "#e2f0d8" }}>Into the</span>
              <br />
              <span style={{ color: "var(--w-green)", textShadow: "0 0 60px var(--w-green-glow)" }}>Wild India</span>
            </motion.h1>

            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}
              style={{ fontSize: "clamp(1.1rem, 2.5vw, 1.5rem)", color: "rgba(200,230,195,0.82)", marginBottom: "52px", maxWidth: "660px", margin: "0 auto 52px", lineHeight: "1.6" }}>
              Explore ancient forests, legendary wildlife, and the last great nature reserves of Incredible India.
            </motion.p>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }}
              style={{ display: "flex", justifyContent: "center", gap: "18px", flexWrap: "wrap" }}>
              <motion.button whileHover={{ scale: 1.06, boxShadow: "0 0 40px var(--w-green)" }} whileTap={{ scale: 0.97 }}
                style={{ padding: "17px 42px", borderRadius: "50px", background: "var(--w-green)", color: "#040d06", fontSize: "1.05rem", fontWeight: "900", border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: "10px" }}>
                <Navigation size={18} /> Explore Safaris
              </motion.button>
              <motion.button whileHover={{ scale: 1.06, borderColor: "var(--w-green)" }} whileTap={{ scale: 0.97 }}
                style={{ padding: "17px 42px", borderRadius: "50px", background: "rgba(255,255,255,0.06)", backdropFilter: "blur(16px)", color: "rgba(200,230,195,0.82)", fontSize: "1.05rem", fontWeight: "700", border: "2px solid rgba(255,255,255,0.2)", cursor: "pointer", display: "flex", alignItems: "center", gap: "10px", transition: "all 0.25s" }}>
                <Eye size={18} /> View Parks
              </motion.button>
            </motion.div>
          </motion.div>

          {/* Stats ticker */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }}
            style={{ position: "absolute", bottom: "40px", left: "50%", transform: "translateX(-50%)", zIndex: 3, display: "flex", gap: "50px", flexWrap: "wrap", justifyContent: "center" }}>
            {[{ v: "3,682", l: "Wild Tigers" }, { v: "4,000+", l: "Rhinos" }, { v: "106", l: "National Parks" }, { v: "565", l: "Sanctuaries" }].map((s, i) => (
              <div key={i} style={{ textAlign: "center" }}>
                <p style={{ color: "var(--w-green)", fontWeight: "900", fontSize: "1.8rem", textShadow: "0 0 20px var(--w-green-glow)" }}>{s.v}</p>
                <p style={{ color: "rgba(200,230,195,0.65)", fontSize: "0.78rem", fontWeight: "600", letterSpacing: "1px", textTransform: "uppercase" }}>{s.l}</p>
              </div>
            ))}
          </motion.div>
        </section>

        {/* ══════════ 2. PARKS ══════════ */}
        <section style={{ padding: "100px 20px", background: "var(--w-bg1)", transition: "background 0.3s" }}>
          <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} style={{ marginBottom: "60px" }}>
              <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", background: "rgba(57,211,83,0.08)", border: "1px solid var(--w-border)", borderRadius: "50px", padding: "6px 18px", marginBottom: "14px", color: "var(--w-green)", fontWeight: "700", fontSize: "0.82rem", letterSpacing: "1px" }}>
                <TreePine size={14} /> PROTECTED LANDSCAPES
              </div>
              <h2 style={{ fontSize: "clamp(2.2rem, 4vw, 4rem)", fontWeight: "900", color: "var(--w-text)", marginBottom: "12px" }}>Wildlife Parks &amp; Sanctuaries</h2>
              <p style={{ color: "var(--w-text-dim)", fontSize: "1.1rem" }}>India's crown jewels of conservation — home to the most biodiverse ecosystems on Earth.</p>
            </motion.div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(360px, 1fr))", gap: "28px" }}>
              {PARKS.map((park, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                  whileHover={{ y: -10, boxShadow: "0 20px 60px var(--w-green-glow)" }}
                  style={{ borderRadius: "24px", overflow: "hidden", background: "var(--w-panel)", border: "1px solid var(--w-border)", backdropFilter: "blur(16px)", cursor: "pointer" }}>
                  <div style={{ position: "relative", height: "220px", overflow: "hidden" }}>
                    <motion.img src={park.img} loading="lazy" whileHover={{ scale: 1.1 }} transition={{ duration: 0.6 }}
                      style={{ width: "100%", height: "100%", objectFit: "cover", filter: "brightness(0.82) saturate(0.9)" }} />
                    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(4,13,6,0.88) 0%, transparent 55%)" }} />
                    <div style={{ position: "absolute", top: "14px", left: "14px", background: "rgba(57,211,83,0.15)", backdropFilter: "blur(8px)", border: "1px solid var(--w-border)", borderRadius: "50px", padding: "4px 14px", fontSize: "0.72rem", fontWeight: "800", color: "var(--w-green)", letterSpacing: "0.5px" }}>{park.tag}</div>
                    <div style={{ position: "absolute", top: "14px", right: "14px", background: "rgba(0,0,0,0.45)", backdropFilter: "blur(8px)", borderRadius: "10px", padding: "4px 10px", fontSize: "0.72rem", color: "rgba(200,230,195,0.8)", fontWeight: "600" }}>📐 {park.area}</div>
                  </div>
                  <div style={{ padding: "22px" }}>
                    <h3 style={{ fontSize: "1.5rem", fontWeight: "900", color: "var(--w-text)", marginBottom: "4px" }}>{park.name}</h3>
                    <p style={{ display: "flex", alignItems: "center", gap: "5px", color: "var(--w-text-dim)", fontSize: "0.85rem", marginBottom: "16px" }}>
                      <MapPin size={13} color="var(--w-green)" /> {park.state}
                    </p>
                    <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "20px" }}>
                      {park.animals.map((a, j) => (
                        <span key={j} style={{ background: "rgba(57,211,83,0.08)", border: "1px solid var(--w-border)", borderRadius: "50px", padding: "4px 12px", fontSize: "0.78rem", color: "var(--w-text-dim)", fontWeight: "600" }}>{a}</span>
                      ))}
                    </div>
                    <motion.button whileHover={{ background: "var(--w-green)", color: "#040d06" }} whileTap={{ scale: 0.97 }}
                      style={{ width: "100%", padding: "12px", borderRadius: "14px", background: "transparent", border: "1px solid var(--w-border)", color: "var(--w-green)", fontWeight: "800", cursor: "pointer", fontSize: "0.9rem", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", transition: "all 0.25s" }}>
                      Explore Park <ChevronRight size={16} />
                    </motion.button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ══════════ 3. ANIMALS SPOTLIGHT ══════════ */}
        <section style={{ padding: "100px 0", background: "var(--w-bg2)", overflow: "hidden", transition: "background 0.3s" }}>
          <div style={{ maxWidth: "1200px", margin: "0 auto 50px", padding: "0 20px" }}>
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", background: "rgba(212,168,83,0.12)", border: "1px solid rgba(212,168,83,0.3)", borderRadius: "50px", padding: "6px 18px", marginBottom: "14px", color: "var(--w-gold)", fontWeight: "700", fontSize: "0.82rem", letterSpacing: "1px" }}>
                🐾 CREATURE SPOTLIGHT
              </div>
              <h2 style={{ fontSize: "clamp(2.2rem, 4vw, 4rem)", fontWeight: "900", color: "var(--w-text)" }}>India's Wild Icons</h2>
            </motion.div>
          </div>

          <div style={{ display: "flex", gap: "24px", overflowX: "auto", padding: "10px 20px 30px", scrollbarWidth: "none" }}>
            {ANIMALS.map((animal, i) => (
              <motion.div key={i} initial={{ opacity: 0, scale: 0.92 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                whileHover={{ y: -12, boxShadow: `0 0 40px ${animal.accentColor}30, 0 0 0 1px ${animal.accentColor}50` }}
                style={{ minWidth: "280px", borderRadius: "28px", overflow: "hidden", background: "var(--w-panel)", border: "1px solid var(--w-border)", backdropFilter: "blur(16px)", flexShrink: 0, cursor: "pointer" }}>
                <div style={{ position: "relative", height: "280px", overflow: "hidden" }}>
                  <motion.img src={animal.img} loading="lazy" whileHover={{ scale: 1.1 }} transition={{ duration: 0.7 }}
                    style={{ width: "100%", height: "100%", objectFit: "cover", filter: "brightness(0.75) saturate(1.1)" }} />
                  <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(4,13,6,0.95) 0%, transparent 50%)" }} />
                  <div style={{ position: "absolute", top: "14px", right: "14px", padding: "4px 12px", borderRadius: "50px", background: `${animal.accentColor}22`, border: `1px solid ${animal.accentColor}55`, fontSize: "0.72rem", fontWeight: "800", color: animal.accentColor }}>{animal.status}</div>
                </div>
                <div style={{ padding: "22px" }}>
                  <h3 style={{ fontSize: "1.4rem", fontWeight: "900", color: "var(--w-text)", marginBottom: "10px" }}>{animal.name}</h3>
                  <p style={{ color: "var(--w-text-dim)", fontSize: "0.88rem", lineHeight: "1.7" }}>💡 {animal.fact}</p>
                  <div style={{ marginTop: "16px", height: "2px", background: `linear-gradient(to right, ${animal.accentColor}, transparent)`, borderRadius: "2px" }} />
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ══════════ 4. SAFARI EXPERIENCES ══════════ */}
        <section style={{ padding: "100px 20px", background: "var(--w-bg0)", transition: "background 0.3s" }}>
          <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} style={{ textAlign: "center", marginBottom: "60px" }}>
              <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", background: "rgba(249,115,22,0.1)", border: "1px solid rgba(249,115,22,0.25)", borderRadius: "50px", padding: "6px 18px", marginBottom: "14px", color: "#f97316", fontWeight: "700", fontSize: "0.82rem", letterSpacing: "1px" }}>
                🧭 DEEP JUNGLE ACCESS
              </div>
              <h2 style={{ fontSize: "clamp(2.2rem, 4vw, 4rem)", fontWeight: "900", color: "var(--w-text)", marginBottom: "14px" }}>Safari Experiences</h2>
              <p style={{ color: "var(--w-text-dim)", fontSize: "1.1rem", maxWidth: "600px", margin: "0 auto" }}>Every format, every terrain — designed for the serious wildlife explorer in you.</p>
            </motion.div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", gap: "28px" }}>
              {SAFARIS.map((safari, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.12 }}
                  whileHover={{ y: -10 }}
                  style={{ borderRadius: "28px", overflow: "hidden", background: "var(--w-panel)", border: "1px solid var(--w-border)", backdropFilter: "blur(20px)" }}>
                  <div style={{ position: "relative", height: "200px" }}>
                    <img src={safari.img} loading="lazy" style={{ width: "100%", height: "100%", objectFit: "cover", filter: "brightness(0.6) saturate(0.85)" }} />
                    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, transparent, rgba(4,13,6,0.9))" }} />
                    <div style={{ position: "absolute", bottom: "18px", left: "20px", color: safari.accentColor }}>{safari.icon}</div>
                    <div style={{ position: "absolute", bottom: "18px", right: "20px", background: `${safari.accentColor}22`, border: `1px solid ${safari.accentColor}55`, borderRadius: "50px", padding: "5px 14px", color: safari.accentColor, fontWeight: "800", fontSize: "0.85rem" }}>
                      {safari.price}<span style={{ fontWeight: "500", fontSize: "0.7rem" }}>/person</span>
                    </div>
                  </div>
                  <div style={{ padding: "26px" }}>
                    <h3 style={{ fontSize: "1.5rem", fontWeight: "900", color: "var(--w-text)", marginBottom: "10px" }}>{safari.type}</h3>
                    <p style={{ color: "var(--w-text-dim)", fontSize: "0.9rem", lineHeight: "1.7", marginBottom: "20px" }}>{safari.desc}</p>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "12px", marginBottom: "22px" }}>
                      {[
                        { icon: <Clock size={13} />, label: "Duration",    val: safari.duration },
                        { icon: <Zap size={13} />,   label: "Difficulty",  val: safari.difficulty },
                        { icon: <Calendar size={13} />, label: "Best Season", val: safari.bestSeason },
                      ].map((info, j) => (
                        <div key={j} style={{ background: "var(--w-track)", borderRadius: "12px", padding: "10px 8px", textAlign: "center" }}>
                          <div style={{ display: "flex", justifyContent: "center", color: safari.accentColor, marginBottom: "4px" }}>{info.icon}</div>
                          <p style={{ color: "var(--w-text-dim)", fontSize: "0.68rem", letterSpacing: "0.5px", textTransform: "uppercase", marginBottom: "2px" }}>{info.label}</p>
                          <p style={{ color: "var(--w-text)", fontSize: "0.78rem", fontWeight: "700" }}>{info.val}</p>
                        </div>
                      ))}
                    </div>
                    <motion.button whileHover={{ background: safari.accentColor, color: "#040d06" }} whileTap={{ scale: 0.97 }}
                      style={{ width: "100%", padding: "14px", borderRadius: "16px", background: "transparent", border: `1px solid ${safari.accentColor}55`, color: safari.accentColor, fontWeight: "800", cursor: "pointer", transition: "all 0.25s", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px" }}>
                      📅 Book Safari
                    </motion.button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ══════════ 5. CONSERVATION ══════════ */}
        <section style={{ padding: "100px 20px", background: "var(--w-bg1)", transition: "background 0.3s" }}>
          <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "80px", alignItems: "center" }}>
              <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", background: "rgba(57,211,83,0.08)", border: "1px solid var(--w-border)", borderRadius: "50px", padding: "6px 18px", marginBottom: "20px", color: "var(--w-green)", fontWeight: "700", fontSize: "0.82rem", letterSpacing: "1px" }}>
                  🌱 CONSERVATION
                </div>
                <h2 style={{ fontSize: "clamp(2rem, 4vw, 3.8rem)", fontWeight: "900", color: "var(--w-text)", lineHeight: 1.1, marginBottom: "22px" }}>
                  Protecting the<br /><span style={{ color: "var(--w-green)" }}>Last Wild Frontiers</span>
                </h2>
                <p style={{ color: "var(--w-text-dim)", fontSize: "1.05rem", lineHeight: "1.8", marginBottom: "30px" }}>
                  India's conservation story is one of the world's greatest environmental turnarounds. Project Tiger, Save the Rhino, and countless grassroots missions are reversing decades of habitat loss.
                </p>
                <motion.button whileHover={{ background: "var(--w-green)", color: "#040d06" }} whileTap={{ scale: 0.97 }}
                  style={{ padding: "14px 32px", borderRadius: "50px", background: "transparent", border: "2px solid var(--w-green)", color: "var(--w-green)", fontWeight: "800", cursor: "pointer", fontSize: "0.95rem", display: "flex", alignItems: "center", gap: "10px", transition: "all 0.25s" }}>
                  <Leaf size={18} /> Join the Movement
                </motion.button>
              </motion.div>
              <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
                {CONSERVATION.map((stat, i) => <StatBar key={i} {...stat} />)}
              </div>
            </div>
          </div>
        </section>

        {/* ══════════ 6. MAP ══════════ */}
        <section style={{ padding: "100px 20px", background: "var(--w-bg2)", transition: "background 0.3s" }}>
          <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} style={{ textAlign: "center", marginBottom: "50px" }}>
              <h2 style={{ fontSize: "clamp(2.2rem, 4vw, 4rem)", fontWeight: "900", color: "var(--w-text)", marginBottom: "14px" }}>🗺️ Wildlife Reserve Map</h2>
              <p style={{ color: "var(--w-text-dim)", fontSize: "1.1rem" }}>India's national parks span every ecological zone — from the Himalayas to the tropics.</p>
            </motion.div>
            <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
              style={{ position: "relative", borderRadius: "28px", overflow: "hidden", border: "1px solid var(--w-border)", boxShadow: "0 0 60px var(--w-green-glow)" }}>
              <img src="/N8.jpg" style={{ width: "100%", height: "500px", objectFit: "cover", filter: "brightness(0.28) saturate(0.5) hue-rotate(90deg)" }} />
              <div style={{ position: "absolute", inset: 0, background: "rgba(4,13,6,0.55)" }} />
              <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(57,211,83,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(57,211,83,0.05) 1px, transparent 1px)", backgroundSize: "60px 60px" }} />
              {MAP_PINS.map((pin, i) => (
                <motion.div key={i} initial={{ opacity: 0, scale: 0 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.15 }}
                  style={{ position: "absolute", top: pin.top, left: pin.left, transform: "translate(-50%, -50%)", zIndex: 5 }}>
                  <motion.div animate={{ y: [0, -6, 0] }} transition={{ repeat: Infinity, duration: 2, delay: i * 0.3 }}>
                    <div style={{ position: "relative" }}>
                      <motion.div animate={{ scale: [1, 2.2, 1], opacity: [0.5, 0, 0.5] }} transition={{ repeat: Infinity, duration: 2, delay: i * 0.4 }}
                        style={{ position: "absolute", inset: "-8px", borderRadius: "50%", background: pin.accentColor, opacity: 0.3 }} />
                      <div style={{ width: "16px", height: "16px", borderRadius: "50%", background: pin.accentColor, boxShadow: `0 0 16px ${pin.accentColor}` }} />
                      <div style={{ position: "absolute", top: "20px", left: "50%", transform: "translateX(-50%)", background: "rgba(4,13,6,0.9)", backdropFilter: "blur(8px)", border: `1px solid ${pin.accentColor}55`, borderRadius: "8px", padding: "3px 10px", whiteSpace: "nowrap", fontSize: "0.72rem", fontWeight: "800", color: "#e2f0d8" }}>
                        {pin.name}
                      </div>
                    </div>
                  </motion.div>
                </motion.div>
              ))}
              <div style={{ position: "absolute", top: "20px", left: "20px", background: "var(--w-panel)", backdropFilter: "blur(12px)", border: "1px solid var(--w-border)", borderRadius: "14px", padding: "12px 18px", display: "flex", alignItems: "center", gap: "10px" }}>
                <div style={{ width: "10px", height: "10px", borderRadius: "50%", background: "var(--w-green)", boxShadow: "0 0 10px var(--w-green)" }} />
                <span style={{ color: "var(--w-text)", fontWeight: "700", fontSize: "0.85rem" }}>106 National Parks Across India</span>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ══════════ 7. TESTIMONIALS ══════════ */}
        <section style={{ padding: "100px 20px", background: "var(--w-bg0)", transition: "background 0.3s" }}>
          <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} style={{ textAlign: "center", marginBottom: "60px" }}>
              <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", background: "rgba(212,168,83,0.1)", border: "1px solid rgba(212,168,83,0.25)", borderRadius: "50px", padding: "6px 18px", marginBottom: "14px", color: "var(--w-gold)", fontWeight: "700", fontSize: "0.82rem", letterSpacing: "1px" }}>
                🏕️ EXPLORER TALES
              </div>
              <h2 style={{ fontSize: "clamp(2.2rem, 4vw, 4rem)", fontWeight: "900", color: "var(--w-text)" }}>From Wild Expeditions</h2>
            </motion.div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", gap: "28px" }}>
              {TESTIMONIALS.map((t, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                  whileHover={{ y: -8, boxShadow: "0 0 40px var(--w-green-glow), 0 0 0 1px var(--w-border-fx)" }}
                  style={{ padding: "32px", background: "var(--w-panel)", border: "1px solid var(--w-border)", borderRadius: "24px", backdropFilter: "blur(20px)" }}>
                  <div style={{ fontSize: "2.5rem", opacity: 0.35, marginBottom: "16px", color: "var(--w-green)", fontFamily: "serif", lineHeight: 1 }}>"</div>
                  <p style={{ color: "var(--w-text-dim)", fontSize: "0.95rem", lineHeight: "1.8", marginBottom: "28px", fontStyle: "italic" }}>{t.text}</p>
                  <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                    <div style={{ width: "48px", height: "48px", borderRadius: "50%", overflow: "hidden", border: "2px solid var(--w-green)", flexShrink: 0 }}>
                      <img src={t.img} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                    </div>
                    <div>
                      <p style={{ color: "var(--w-text)", fontWeight: "800", marginBottom: "2px" }}>{t.name}</p>
                      <p style={{ color: "var(--w-text-dim)", fontSize: "0.78rem" }}>{t.from}</p>
                    </div>
                    <div style={{ marginLeft: "auto" }}><Stars n={t.rating} /></div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ══════════ CTA BANNER ══════════ */}
        <section style={{ position: "relative", overflow: "hidden", margin: "0 20px 80px", borderRadius: "36px" }}>
          <img src="/W1.jpg" style={{ width: "100%", height: "380px", objectFit: "cover", filter: "brightness(0.3) saturate(0.8)" }} />
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, rgba(4,13,6,0.6) 0%, rgba(57,211,83,0.15) 100%)" }} />
          <motion.div animate={{ top: ["-10%", "110%"] }} transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
            style={{ position: "absolute", left: 0, right: 0, height: "1px", background: "linear-gradient(to right, transparent, var(--w-green) 44%, transparent)", zIndex: 2 }} />
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", padding: "40px", zIndex: 3 }}>
            <h2 style={{ fontSize: "clamp(2rem, 5vw, 4rem)", fontWeight: "900", color: "#e2f0d8", marginBottom: "16px" }}>
              Ready for the <span style={{ color: "var(--w-green)", textShadow: "0 0 30px var(--w-green-glow)" }}>Wild Call?</span>
            </h2>
            <p style={{ color: "rgba(200,230,195,0.8)", fontSize: "1.1rem", marginBottom: "36px" }}>Book your safari. Every visit directly funds Indian wildlife conservation.</p>
            <Link href="/booking">
              <motion.button whileHover={{ scale: 1.06, boxShadow: "0 0 50px var(--w-green)" }} whileTap={{ scale: 0.97 }}
                style={{ padding: "17px 46px", borderRadius: "50px", background: "var(--w-green)", color: "#040d06", fontWeight: "900", border: "none", cursor: "pointer", fontSize: "1.1rem", display: "flex", alignItems: "center", gap: "10px" }}>
                Book Safari Now <ArrowRight size={20} />
              </motion.button>
            </Link>
          </motion.div>
        </section>

        {/* ══════════ 8. FOOTER ══════════ */}
        <footer style={{ background: "var(--w-bg1)", borderTop: "1px solid var(--w-border)", padding: "60px 20px 30px", transition: "background 0.3s" }}>
          <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
            <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: "50px", marginBottom: "50px" }}>
              <div>
                <h3 style={{ fontSize: "1.8rem", fontWeight: "900", color: "var(--w-text)", marginBottom: "8px" }}>India Wild 🐯</h3>
                <p style={{ color: "var(--w-text-dim)", fontSize: "0.88rem", lineHeight: "1.7", marginBottom: "24px" }}>A project of India Hub — dedicated to showcasing and protecting India's extraordinary biodiversity.</p>
                <div style={{ display: "flex", gap: "12px" }}>
                  {[Share2, MessageCircle, Rss, Video].map((Icon, i) => (
                    <motion.button key={i} whileHover={{ scale: 1.15, background: "var(--w-green)", color: "#040d06", boxShadow: "0 0 20px var(--w-green)" }}
                      style={{ width: "40px", height: "40px", borderRadius: "12px", background: "rgba(57,211,83,0.06)", border: "1px solid var(--w-border)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--w-text-dim)", cursor: "pointer", transition: "all 0.25s" }}>
                      <Icon size={18} />
                    </motion.button>
                  ))}
                </div>
              </div>
              {[
                { title: "Wildlife", links: ["National Parks", "Sanctuaries", "Tiger Reserves", "Marine Parks"] },
                { title: "Safaris",  links: ["Jeep Safari", "Elephant Safari", "Bird Watching", "Night Safari"] },
                { title: "Info",     links: ["About Wildlife", "Conservation", "Contact", "Privacy Policy"] },
              ].map((col, i) => (
                <div key={i}>
                  <p style={{ fontWeight: "800", color: "var(--w-text)", marginBottom: "20px", fontSize: "0.95rem" }}>{col.title}</p>
                  {col.links.map(l => <p key={l} style={{ color: "var(--w-text-dim)", padding: "7px 0", fontSize: "0.88rem", cursor: "pointer" }}>{l}</p>)}
                </div>
              ))}
            </div>
            <div style={{ borderTop: "1px solid var(--w-border)", paddingTop: "28px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "16px" }}>
              <p style={{ color: "var(--w-text-dim)", fontSize: "0.82rem" }}>© {new Date().getFullYear()} India Wild — India Hub. Every purchase protects wildlife.</p>
              <p style={{ color: "var(--w-green)", fontSize: "0.82rem", display: "flex", alignItems: "center", gap: "6px" }}><Leaf size={13} /> Carbon Neutral Platform</p>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}