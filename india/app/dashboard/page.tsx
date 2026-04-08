"use client";
import { motion } from 'framer-motion';
import { Compass, Globe, Map, Shield, MapPin, Newspaper, Users, Sun, TrendingUp, Sparkles, ChevronRight } from 'lucide-react';
import Link from 'next/link';

export default function Dashboard() {
  return (
    <div style={{ width: '100vw', minHeight: '100vh', background: 'var(--bg-color)', overflowX: 'hidden', paddingBottom: '20px' }}>
      
      {/* HERO SECTION */}
      <section style={{ position: "relative", height: "50vh", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", marginTop: "70px" }}>
        <motion.img 
          src="/H1.jpg" 
          initial={{ scale: 1.1 }} animate={{ scale: 1 }} transition={{ duration: 1.5, ease: "easeOut" }}
          style={{ position: 'absolute', width: '100%', height: '100%', objectFit: 'cover', opacity: 0.6, zIndex: 0 }} 
        />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, var(--bg-color), transparent)', zIndex: 1 }} />
        <div style={{ position: 'relative', zIndex: 2, textAlign: 'center' }}>
           <motion.h1 initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 }} style={{ fontSize: '4rem', fontWeight: '900', color: '#fff', textShadow: '0 4px 20px rgba(0,0,0,0.5)', marginBottom: '10px' }}>Welcome to India Hub</motion.h1>
           <motion.p initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.3 }} style={{ fontSize: '1.3rem', color: '#eaeaea', fontWeight: '500' }}>Explore India your way — travel, discover, and stay updated.</motion.p>
        </div>
      </section>

      <div style={{ maxWidth: "1200px", margin: "-80px auto 0 auto", position: "relative", zIndex: 10, padding: "0 20px" }}>

        {/* MODE SELECTION */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(400px, 1fr))", gap: "30px", marginBottom: "60px" }}>
           <Link href="/dashboard/indian">
             <motion.div whileHover={{ y: -10, boxShadow: "0 20px 50px rgba(255, 153, 51, 0.35)" }} style={{ position: "relative", height: "280px", borderRadius: "28px", overflow: "hidden", cursor: "pointer", border: "2px solid rgba(255,153,51,0.3)" }}>
               <img src="/C6.jpg" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
               <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, rgba(0,0,0,0.85) 0%, rgba(255,153,51,0.2) 100%)", padding: "30px", display: "flex", flexDirection: "column", justifyContent: "flex-end" }}>
                 <div style={{ display: "inline-flex", alignItems: "center", background: "rgba(255,153,51,0.2)", borderRadius: "50px", padding: "4px 12px", width: "fit-content", marginBottom: "12px", border: "1px solid rgba(255,153,51,0.4)" }}>
                   <span style={{ color: "#FF9933", fontSize: "0.8rem", fontWeight: "800" }}>🇮🇳 FOR INDIANS</span>
                 </div>
                 <h2 style={{ fontSize: "2rem", fontWeight: "900", color: "#fff", marginBottom: "8px", display: "flex", alignItems: "center", gap: "10px" }}>
                   <MapPin color="#FF9933" size={22} /> Explore as Indian
                 </h2>
                 <p style={{ color: "rgba(255,255,255,0.75)", fontSize: "0.95rem", marginBottom: "20px" }}>Budget travel • Local transport • Hidden gems • Citizen services</p>
                 <div style={{ display: "flex", alignItems: "center", gap: "6px", color: "#FF9933", fontWeight: "700" }}>
                   Enter Your Dashboard <ChevronRight size={18} />
                 </div>
               </div>
             </motion.div>
           </Link>

           <Link href="/dashboard/foreigner">
             <motion.div whileHover={{ y: -10, boxShadow: "0 20px 50px rgba(14, 165, 233, 0.35)" }} style={{ position: "relative", height: "280px", borderRadius: "28px", overflow: "hidden", cursor: "pointer", border: "2px solid rgba(14,165,233,0.3)" }}>
               <img src="/T2.jpg" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
               <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, rgba(0,0,30,0.85) 0%, rgba(14,165,233,0.2) 100%)", padding: "30px", display: "flex", flexDirection: "column", justifyContent: "flex-end" }}>
                 <div style={{ display: "inline-flex", alignItems: "center", background: "rgba(14,165,233,0.2)", borderRadius: "50px", padding: "4px 12px", width: "fit-content", marginBottom: "12px", border: "1px solid rgba(14,165,233,0.4)" }}>
                   <span style={{ color: "#38bdf8", fontSize: "0.8rem", fontWeight: "800" }}>🌍 FOR FOREIGNERS</span>
                 </div>
                 <h2 style={{ fontSize: "2rem", fontWeight: "900", color: "#fff", marginBottom: "8px", display: "flex", alignItems: "center", gap: "10px" }}>
                   <Globe color="#38bdf8" size={22} /> Explore as Foreigner
                 </h2>
                 <p style={{ color: "rgba(255,255,255,0.75)", fontSize: "0.95rem", marginBottom: "20px" }}>Cultural guides • Visa updates • Premium destinations • AI companion</p>
                 <div style={{ display: "flex", alignItems: "center", gap: "6px", color: "#38bdf8", fontWeight: "700" }}>
                   Enter Your Dashboard <ChevronRight size={18} />
                 </div>
               </div>
             </motion.div>
           </Link>
        </div>

        {/* QUICK ACCESS GRID */}
        <h3 style={{ fontSize: "1.8rem", fontWeight: "bold", color: "var(--text-primary)", marginBottom: "25px" }}>Quick Access</h3>
        <div style={{ display: "flex", gap: "20px", overflowX: "auto", paddingBottom: "20px", marginBottom: "60px", scrollbarWidth: "none" }}>
           {[
             { label: "Culture", icon: <Globe />, link: "/culture" },
             { label: "AI Assistant", icon: <Sparkles />, link: "/assistant" },
             { label: "Bookings", icon: <Map />, link: "/booking" },
             { label: "Guiders", icon: <Users />, link: "/guiders" },
             { label: "Wildlife", icon: <Shield />, link: "/wildlife" },
             { label: "Trip Planner", icon: <Map />, link: "/tourism/planner" }
           ].map((item, i) => (
             <Link href={item.link} key={i}>
               <motion.div whileHover={{ scale: 1.05 }} style={{ minWidth: "160px", padding: "20px", background: "var(--glass-bg)", border: "1px solid var(--glass-border)", borderRadius: "20px", display: "flex", flexDirection: "column", alignItems: "center", gap: "15px", boxShadow: "0 10px 30px rgba(0,0,0,0.05)" }}>
                 <div style={{ color: "var(--saffron)" }}>{item.icon}</div>
                 <span style={{ fontWeight: "600", color: "var(--text-primary)" }}>{item.label}</span>
               </motion.div>
             </Link>
           ))}
        </div>

        {/* LIVE INDIA & FEATURED SECTIONS ROW */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(350px, 1fr))", gap: "40px" }}>
          
          {/* LIVE INDIA SECTION */}
          <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
             <h3 style={{ fontSize: "1.8rem", fontWeight: "bold", color: "var(--text-primary)", marginBottom: "10px" }}>Live Updates</h3>
             
             {/* News Preview */}
             <motion.div whileHover={{ scale: 1.02 }} style={{ background: "var(--glass-bg)", padding: "25px", borderRadius: "20px", border: "1px solid var(--glass-border)", boxShadow: "0 10px 30px rgba(0,0,0,0.05)" }}>
               <div style={{ display: "flex", alignItems: "center", gap: "10px", color: "var(--text-primary)", marginBottom: "15px" }}><Newspaper size={20} /> <span style={{ fontWeight: "bold" }}>Latest Headlines</span></div>
               <p style={{ color: "var(--text-secondary)", fontSize: "0.95rem", marginBottom: "10px" }}>ISRO targets Venus mission later this year, global space community optimistic about the launch window.</p>
               <span style={{ fontSize: "0.85rem", color: "var(--saffron)", fontWeight: "bold", cursor: "pointer" }}>Read Full Article →</span>
             </motion.div>

             {/* Weather Preview */}
             <motion.div whileHover={{ scale: 1.02 }} style={{ background: "var(--glass-bg)", padding: "25px", borderRadius: "20px", border: "1px solid var(--glass-border)", boxShadow: "0 10px 30px rgba(0,0,0,0.05)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
               <div>
                 <span style={{ display: "block", color: "var(--text-secondary)", fontSize: "0.9rem", marginBottom: "5px" }}>New Delhi, IN</span>
                 <span style={{ fontSize: "2.5rem", fontWeight: "bold", color: "var(--text-primary)" }}>32°C</span>
               </div>
               <Sun size={50} color="#FFD700" />
             </motion.div>

             {/* Stock Highlights */}
             <motion.div whileHover={{ scale: 1.02 }} style={{ background: "linear-gradient(135deg, rgba(19, 136, 8, 0.05), transparent)", padding: "25px", borderRadius: "20px", border: "1px solid var(--glass-border)", boxShadow: "0 10px 30px rgba(0,0,0,0.05)" }}>
               <div style={{ display: "flex", alignItems: "center", gap: "10px", color: "var(--green)", marginBottom: "15px" }}><TrendingUp size={20} /> <span style={{ fontWeight: "bold" }}>Market Watch</span></div>
               <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "10px", paddingBottom: "10px", borderBottom: "1px solid var(--glass-border)" }}>
                 <span style={{ color: "var(--text-secondary)", fontWeight: "500" }}>SENSEX</span>
                 <span style={{ color: "var(--green)", fontWeight: "bold" }}>+ 1.2% (75,000)</span>
               </div>
               <div style={{ display: "flex", justifyContent: "space-between" }}>
                 <span style={{ color: "var(--text-secondary)", fontWeight: "500" }}>NIFTY 50</span>
                 <span style={{ color: "var(--green)", fontWeight: "bold" }}>+ 0.9% (22,800)</span>
               </div>
             </motion.div>
          </div>

          {/* FEATURED SECTION */}
          <div style={{ display: "flex", flexDirection: "column" }}>
            <h3 style={{ fontSize: "1.8rem", fontWeight: "bold", color: "var(--text-primary)", marginBottom: "30px" }}>Featured Discoveries</h3>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px", height: "100%" }}>
               {[
                 { title: "Top Destinations", img: "/Taj2.jpg", colSpan: "span 2", height: "250px" },
                 { title: "Nature Trails", img: "/N3.jpg", colSpan: "span 1", height: "200px" },
                 { title: "Cultural Riches", img: "/C2.jpg", colSpan: "span 1", height: "200px" },
               ].map((feature, i) => (
                 <motion.div key={i} whileHover={{ scale: 1.02 }} style={{ position: "relative", gridColumn: feature.colSpan, height: feature.height, borderRadius: "20px", overflow: "hidden", cursor: "pointer", boxShadow: "0 10px 30px rgba(0,0,0,0.1)" }}>
                   <img src={feature.img} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                   <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(0,0,0,0.8), transparent)", display: "flex", alignItems: "flex-end", padding: "20px" }}>
                     <span style={{ color: "#fff", fontWeight: "bold", fontSize: "1.2rem" }}>{feature.title}</span>
                   </div>
                 </motion.div>
               ))}
            </div>
          </div>

        </div>
      </div>

      {/* MINIMAL FOOTER */}
      <footer style={{ textAlign: "center", padding: "80px 20px 20px 20px", color: "var(--text-secondary)", fontSize: "0.95rem" }}>
        © {new Date().getFullYear()} India Hub Platform. All rights reserved. Let's build together.
      </footer>
    </div>
  );
}