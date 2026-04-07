"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Search, Target, Shield, Rocket, Activity, Info, Map, Sparkles, Navigation } from "lucide-react";
import Link from "next/link";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 100 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.15 } }
};

export default function ExplorePage() {
  const parallaxRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: parallaxRef, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [-100, 100]);

  return (
    <div style={{ background: "var(--bg-color)", minHeight: "100vh", overflowX: 'hidden' }}>
      
      {/* 🚀 TOP SECTION: Explore the Magic */}
      <section style={{ position: "relative", paddingTop: "120px", paddingBottom: "80px", textAlign: "center", overflow: "hidden" }}>
        <motion.div 
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }} transition={{ repeat: Infinity, duration: 10 }}
          style={{ position: 'absolute', top: '-20%', left: '20%', width: '60vw', height: '60vw', background: 'radial-gradient(circle, rgba(255, 153, 51, 0.15) 0%, transparent 60%)', filter: 'blur(80px)', zIndex: 0 }}
        />
        <div style={{ position: "relative", zIndex: 1, maxWidth: "800px", margin: "0 auto", padding: "0 20px" }}>
          <motion.h1 initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} style={{ fontSize: "4rem", fontWeight: "900", color: "var(--text-primary)", marginBottom: "20px" }}>
            Explore the Magic ✨
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} style={{ fontSize: "1.2rem", color: "var(--text-secondary)", marginBottom: "50px" }}>
            Dive deep into the cultural depth, emotional connection, and modern pride of India.
          </motion.p>
          
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} style={{ display: 'flex', justifyContent: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', background: 'var(--glass-bg)', border: '1px solid var(--saffron)', borderRadius: '50px', padding: '10px 20px', width: '100%', boxShadow: '0 0 30px rgba(255,153,51,0.2)' }}>
              <Search style={{ color: 'var(--saffron)', marginLeft: '10px' }} />
              <input type="text" placeholder="Search places, forces, history..." style={{ background: 'transparent', border: 'none', padding: '15px', fontSize: '1.2rem', color: 'var(--text-primary)', width: '100%', outline: 'none', marginLeft: '10px' }} />
              <button style={{ background: 'var(--saffron)', color: '#fff', padding: '12px 35px', borderRadius: '30px', fontWeight: 'bold', fontSize: '1.1rem', border: 'none', cursor: 'pointer', boxShadow: '0 4px 15px rgba(255,153,51,0.4)' }}>Deep Search</button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 🇮🇳 SECTION 1: Pride of India */}
      <section style={{ padding: "80px 0" }}>
        <div style={{ maxWidth: "1400px", margin: "0 auto", padding: "0 40px" }}>
          <h2 style={{ fontSize: "2.5rem", fontWeight: "800", color: "var(--text-primary)", marginBottom: "40px", borderLeft: "5px solid var(--saffron)", paddingLeft: "15px" }}>🇮🇳 Pride of India</h2>
          <motion.div 
            style={{ display: "flex", gap: "30px", overflowX: "auto", paddingBottom: "20px", scrollSnapType: "x mandatory", WebkitOverflowScrolling: "touch" }}
            className="hide-scrollbar"
          >
            {[
              { title: "ISRO Space Missions", img: "/indiagate.jpg", desc: "Reaching the moon and beyond with Mangalyaan & Chandrayaan." },
              { title: "Economic Independence", img: "/redfort.jpg", desc: "A rapidly growing digital infrastructure uniting 1.4 billion people." },
              { title: "Cultural Heritage", img: "/jaipurpalace.jpg", desc: "Preserving monuments of unparalleled beauty and mathematical genius." },
              { title: "Sustainable Future", img: "/keralabackwater.jpg", desc: "Championing global environmental initiatives natively." }
            ].map((item, i) => (
              <motion.div 
                key={i} whileHover={{ y: -10, boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }}
                style={{ scrollSnapAlign: "start", minWidth: "350px", flex: "0 0 auto", borderRadius: "24px", overflow: "hidden", background: "var(--glass-bg)", border: "1px solid var(--glass-border)" }}
              >
                <img src={item.img} alt={item.title} style={{ width: "100%", height: "200px", objectFit: "cover" }} />
                <div style={{ padding: "25px" }}>
                  <h3 style={{ fontSize: "1.4rem", fontWeight: "bold", color: "var(--text-primary)", marginBottom: "10px" }}>{item.title}</h3>
                  <p style={{ color: "var(--text-secondary)", lineHeight: "1.6" }}>{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 🪖 SECTION 2: Guardians of the Nation */}
      <section ref={parallaxRef} style={{ position: "relative", margin: "80px 0", overflow: "hidden" }}>
        <motion.div style={{ y, position: "absolute", inset: 0, background: "url('/ladakhmountains.jpg') center/cover", opacity: 0.15, zIndex: 0 }} />
        <div style={{ position: "relative", zIndex: 1, background: "linear-gradient(to right, rgba(15, 17, 21, 0.9), rgba(15, 17, 21, 0.7))", padding: "100px 40px" }}>
          <div style={{ maxWidth: "1400px", margin: "0 auto", textAlign: 'center' }}>
            <motion.div initial={{ rotate: -10, opacity: 0 }} whileInView={{ rotate: 0, opacity: 1 }} viewport={{ once: true }} transition={{ type: "spring" as any, stiffness: 100 }}>
              <h2 style={{ fontSize: "3.5rem", fontWeight: "900", color: "#fff", textTransform: "uppercase", letterSpacing: "2px", marginBottom: "20px" }}>Saluting the Brave Hearts of India</h2>
              <div style={{ width: "100px", height: "5px", background: "linear-gradient(to right, #FF9933, #FFFFFF, #138808)", margin: "0 auto 50px auto", borderRadius: "5px" }} />
            </motion.div>
            
            <motion.div variants={staggerContainer} initial="hidden" whileInView="show" viewport={{ once: true }} style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "40px" }}>
              {[
                { name: "Indian Army", icon: <Shield size={40} color="#FF9933"/>, desc: "Valour and sacrifice on land borders." },
                { name: "Indian Navy", icon: <Navigation size={40} color="#FFFFFF"/>, desc: "Protecting the vast peninsular coastline." },
                { name: "Indian Air Force", icon: <Target size={40} color="#138808"/>, desc: "Touching the sky with glory and absolute dominance." }
              ].map((force, i) => (
                <motion.div key={i} variants={fadeUp} style={{ padding: "40px", background: "rgba(255,255,255,0.05)", backdropFilter: "blur(10px)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "24px" }}>
                  <div style={{ marginBottom: "20px" }}>{force.icon}</div>
                  <h3 style={{ fontSize: "1.8rem", color: "#fff", fontWeight: "bold", marginBottom: "15px" }}>{force.name}</h3>
                  <p style={{ color: "rgba(255,255,255,0.7)", fontSize: "1.1rem" }}>{force.desc}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* 🏞️ SECTION 3: Explore Nature */}
      <section style={{ padding: "80px 0" }}>
         <div style={{ maxWidth: "1400px", margin: "0 auto", padding: "0 40px" }}>
            <h2 style={{ fontSize: "2.5rem", fontWeight: "800", color: "var(--text-primary)", marginBottom: "40px", borderLeft: "5px solid var(--green)", paddingLeft: "15px" }}>🏞️ Explore Nature</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(350px, 1fr))", gap: "30px" }}>
              {[
                { src: "/waterfall.jpg", title: "Lush Waterfalls", gridSpan: "span 2" },
                { src: "/tiger.jpg", title: "Untamed Forests", gridSpan: "span 1" },
                { src: "/ladakhmountains.jpg", title: "Himalayan Peaks", gridSpan: "span 2" },
                { src: "/peacock.jpg", title: "Vibrant Wildlife", gridSpan: "span 1" },
              ].map((img, i) => (
                <motion.div key={i} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                  style={{ position: 'relative', overflow: "hidden", borderRadius: "24px", minHeight: "350px", gridColumn: img.gridSpan }}
                >
                  <motion.img whileHover={{ scale: 1.15 }} transition={{ duration: 0.6 }} src={img.src} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  <motion.div initial={{ opacity: 0, backdropFilter: 'blur(0px)' }} whileHover={{ opacity: 1, backdropFilter: 'blur(8px)' }} style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.4)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <h3 style={{ color: "#fff", fontSize: "2rem", fontWeight: "bold", textShadow: "0 2px 10px rgba(0,0,0,0.5)" }}>{img.title}</h3>
                  </motion.div>
                </motion.div>
              ))}
            </div>
         </div>
      </section>

      {/* 🎭 SECTION 4: Culture & Traditions */}
      <section style={{ padding: "80px 0", background: "var(--glass-bg)" }}>
        <div style={{ maxWidth: "1400px", margin: "0 auto", padding: "0 40px" }}>
          <h2 style={{ fontSize: "2.5rem", fontWeight: "800", color: "var(--text-primary)", marginBottom: "40px", borderLeft: "5px solid #FF5722", paddingLeft: "15px" }}>🎭 Culture & Traditions</h2>
          <motion.div variants={staggerContainer} initial="hidden" whileInView="show" viewport={{ once: true }} style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "30px" }}>
            {[
              { title: "Festivals of Color & Light", icon: "🪔", desc: "Diwali, Holi, Eid, and Christmas celebrated together.", color: "#FF5722" },
              { title: "Classical Dance Forms", icon: "💃", desc: "Bharatnatyam, Kathak, and Odissi narrating ancient tales.", color: "#9C27B0" },
              { title: "Incredible Food Diversity", icon: "🍛", desc: "From rich Mughlai gravies to tangy South Indian dosas.", color: "#4CAF50" }
            ].map((culture, i) => (
              <motion.div key={i} variants={fadeUp} whileHover={{ y: -8 }}
                style={{ background: "var(--bg-color)", padding: "40px", borderRadius: "24px", position: "relative", overflow: "hidden" }}
              >
                <div style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "6px", background: culture.color }} />
                <div style={{ fontSize: "3rem", marginBottom: "20px" }}>{culture.icon}</div>
                <h3 style={{ fontSize: "1.5rem", fontWeight: "bold", color: "var(--text-primary)", marginBottom: "15px" }}>{culture.title}</h3>
                <p style={{ color: "var(--text-secondary)", lineHeight: "1.6", fontSize: "1.05rem" }}>{culture.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 📖 & 🚀 SECTION 5 & 6: Info & Platform Details */}
      <section style={{ padding: "100px 0 150px 0" }}>
        <div style={{ maxWidth: "1400px", margin: "0 auto", padding: "0 40px", display: "flex", flexWrap: "wrap", gap: "50px" }}>
          
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} style={{ flex: "1 1 500px", padding: "50px", background: "linear-gradient(135deg, rgba(255,153,51,0.1), transparent)", borderRadius: "30px", border: "1px solid var(--glass-border)" }}>
            <h2 style={{ fontSize: "2rem", fontWeight: "bold", color: "var(--text-primary)", marginBottom: "20px" }}>📖 About India</h2>
            <p style={{ fontSize: "1.1rem", color: "var(--text-secondary)", lineHeight: "1.8", marginBottom: "30px" }}>
              India is a land of unmatched diversity, unity, and heritage. A subcontinent where every state holds unique beauty.
            </p>
            <ul style={{ listStyle: "none", padding: 0, display: "flex", flexDirection: "column", gap: "15px" }}>
              <li style={{ display: "flex", alignItems: "center", gap: "15px", color: "var(--text-primary)", fontSize: "1.1rem", fontWeight: "600" }}><Map color="var(--saffron)"/> 28 States, 8 Union Territories</li>
              <li style={{ display: "flex", alignItems: "center", gap: "15px", color: "var(--text-primary)", fontSize: "1.1rem", fontWeight: "600" }}><Activity color="var(--blue)"/> 1000+ Spoken Languages</li>
              <li style={{ display: "flex", alignItems: "center", gap: "15px", color: "var(--text-primary)", fontSize: "1.1rem", fontWeight: "600" }}><Info color="var(--green)"/> Rich history spanning millennia</li>
            </ul>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} style={{ flex: "1 1 500px", padding: "50px", background: "var(--glass-bg)", borderRadius: "30px", border: "1px solid var(--glass-border)" }}>
            <h2 style={{ fontSize: "2rem", fontWeight: "bold", color: "var(--text-primary)", marginBottom: "20px", display: "flex", alignItems: "center", gap: "10px" }}><Rocket color="var(--blue)" /> Platform Vision</h2>
            <p style={{ fontSize: "1.1rem", color: "var(--text-secondary)", lineHeight: "1.8", marginBottom: "40px" }}>
              Incredible India Hub was created to consolidate the sheer magnitude of India into one accessible, emotionally resonant portal. We help users log their journeys, educate themselves, and connect securely.
            </p>
            <div style={{ display: "flex", gap: "20px" }}>
              <div style={{ flex: 1, padding: "20px", background: "var(--bg-color)", borderRadius: "16px", textAlign: "center", boxShadow: '0 4px 15px rgba(0,0,0,0.05)' }}>
                <Sparkles size={30} color="var(--saffron)" style={{ margin: "0 auto 10px auto" }} />
                <span style={{ fontWeight: "bold", color: "var(--text-primary)" }}>Inspires</span>
              </div>
              <div style={{ flex: 1, padding: "20px", background: "var(--bg-color)", borderRadius: "16px", textAlign: "center", boxShadow: '0 4px 15px rgba(0,0,0,0.05)' }}>
                <Target size={30} color="var(--green)" style={{ margin: "0 auto 10px auto" }} />
                <span style={{ fontWeight: "bold", color: "var(--text-primary)" }}>Educates</span>
              </div>
            </div>
          </motion.div>

        </div>
      </section>

    </div>
  );
}