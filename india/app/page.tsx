"use client";

import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence, useScroll, useTransform, useSpring } from "framer-motion";
import { ArrowRight, Compass, Leaf, Newspaper, Users, Clock, Languages, MapPin, Map, Shield, TrendingUp, CloudSun } from "lucide-react";
import Link from "next/link";
import styles from "../components/landing.module.css";

const heroImages = [
  "/H1.jpg",
  "/Ayodhya.jpg",
  "/Taj2.jpg",
  "/N6.jpg",
  "/C1.jpg",
  "/A5.jpg",
  "/G5.jpg",
  "/W4.jpg",
  "/T2.jpg"
];

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });
  return (
    <motion.div 
      style={{ scaleX, position: "fixed", top: 0, left: 0, right: 0, height: "4px", background: "var(--saffron)", transformOrigin: "0%", zIndex: 9999 }} 
    />
  );
}

function HeroSection() {
  const [currentImg, setCurrentImg] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setCurrentImg((prev) => (prev + 1) % heroImages.length), 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section style={{ position: "relative", height: "100vh", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
      <AnimatePresence mode="popLayout">
        <motion.img
          key={currentImg} src={heroImages[currentImg]} alt="India Hub Background"
          initial={{ opacity: 0, scale: 1.1 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
          transition={{ duration: 2, ease: "easeOut" }}
          style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover", zIndex: 0 }}
        />
      </AnimatePresence>
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, rgba(15, 17, 21, 0.4), rgba(255, 153, 51, 0.3), var(--bg-color))", zIndex: 1 }} />

      <div style={{ position: "relative", zIndex: 2, textAlign: "center", padding: "0 20px", maxWidth: "1000px" }}>
        <motion.h1 
          initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.3, duration: 0.8 }}
          style={{ fontSize: "5rem", fontWeight: "900", color: "#fff", textShadow: "0 10px 30px rgba(0,0,0,0.5)", marginBottom: "20px", lineHeight: "1.1" }}
        >
          Experience India <br/><span style={{ color: "var(--saffron)" }}>Like Never Before 🇮🇳</span>
        </motion.h1>
        <motion.p 
          initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.5, duration: 0.8 }}
          style={{ fontSize: "1.5rem", color: "rgba(255,255,255,0.9)", fontWeight: "500", marginBottom: "50px", textShadow: "0 4px 10px rgba(0,0,0,0.3)" }}
        >
          From ancient heritage to modern innovation — everything in one place.
        </motion.p>
        
        <motion.div initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.7, duration: 0.8 }} style={{ display: "flex", gap: "20px", justifyContent: "center", flexWrap: "wrap" }}>
          <Link href="/explore">
            <button style={{ background: "var(--saffron)", color: "#fff", padding: "18px 40px", borderRadius: "50px", fontSize: "1.2rem", fontWeight: "bold", border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: "10px", boxShadow: "0 10px 30px rgba(255, 153, 51, 0.4)" }}>
              Explore India <ArrowRight size={20} />
            </button>
          </Link>
          <Link href="/tourism/planner">
            <button style={{ background: "rgba(255,255,255,0.1)", backdropFilter: "blur(10px)", color: "#fff", padding: "18px 40px", borderRadius: "50px", fontSize: "1.2rem", fontWeight: "bold", border: "1px solid rgba(255,255,255,0.3)", cursor: "pointer", transition: "all 0.3s" }}>
              Plan Your Journey
            </button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

function SectionWhatIs() {
  return (
    <section style={{ padding: "120px 20px", background: "var(--bg-color)" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto", textAlign: "center" }}>
        <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} style={{ fontSize: "3rem", fontWeight: "800", color: "var(--text-primary)", marginBottom: "20px" }}>🌍 What is India Hub?</motion.h2>
        <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }} style={{ fontSize: "1.3rem", color: "var(--text-secondary)", maxWidth: "800px", margin: "0 auto 60px auto" }}>
          A platform that connects you with India's beauty, culture, and real-time updates.
        </motion.p>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "30px" }}>
          {[
            { icon: <Compass size={40} />, title: "Tourism", desc: "Discover iconic landmarks." },
            { icon: <Leaf size={40} />, title: "Wildlife", desc: "Explore biodiversity." },
            { icon: <Newspaper size={40} />, title: "Live News", desc: "Stay up-to-date locally." },
            { icon: <Users size={40} />, title: "Citizen Services", desc: "Tools for daily life." },
          ].map((item, i) => (
            <motion.div key={i} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.15 }} whileHover={{ y: -10 }} style={{ padding: "40px", borderRadius: "24px", background: "var(--glass-bg)", border: "1px solid var(--glass-border)", boxShadow: "0 10px 40px rgba(0,0,0,0.02)" }}>
              <div style={{ color: "var(--saffron)", marginBottom: "20px" }}>{item.icon}</div>
              <h3 style={{ fontSize: "1.5rem", fontWeight: "bold", color: "var(--text-primary)", marginBottom: "10px" }}>{item.title}</h3>
              <p style={{ color: "var(--text-secondary)" }}>{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function SectionUnique() {
  return (
    <section style={{ padding: "100px 20px", background: "linear-gradient(to bottom, var(--bg-color), var(--glass-bg))" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: "80px" }}>
          <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} style={{ fontSize: "3rem", fontWeight: "800", color: "var(--text-primary)" }}>🏆 Why India is Unique</motion.h2>
          <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }} style={{ fontSize: "1.2rem", color: "var(--text-secondary)", marginTop: "20px" }}>A perfect blend of Diversity, Culture, and Innovation.</motion.p>
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", gap: "50px", justifyContent: "center" }}>
          {[
            { metric: "5000+", label: "Years of History", icon: <Clock /> },
            { metric: "1000+", label: "Languages Spoken", icon: <Languages /> },
            { metric: "100+", label: "Major Destinations", icon: <MapPin /> }
          ].map((stat, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.2, type: "spring" as any }} style={{ textAlign: "center", width: "300px" }}>
               <div style={{ display: "inline-flex", padding: "15px", borderRadius: "50%", background: "var(--bg-darker)", color: "var(--green)", marginBottom: "20px" }}>{stat.icon}</div>
               <h3 style={{ fontSize: "4rem", fontWeight: "900", color: "var(--text-primary)", background: "linear-gradient(90deg, var(--saffron), #e68a2e)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                 {stat.metric}
               </h3>
               <p style={{ fontSize: "1.2rem", color: "var(--text-secondary)", fontWeight: "600" }}>{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function SectionAction() {
  return (
    <section style={{ padding: "100px 20px" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
         <h2 style={{ fontSize: "3rem", fontWeight: "800", color: "var(--text-primary)", marginBottom: "50px" }}>🧭 What You Can Do Here</h2>
         <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "30px" }}>
           {[
             { title: "Explore Places", img: "/E1.jpg", link: "/explore" },
             { title: "Plan Trips", img: "/T1.jpg", link: "/tourism/planner" },
             { title: "Get Live News", img: "/N1.jpg", link: "/news" },
             { title: "Learn About India", img: "/C2.jpg", link: "/about" },
           ].map((action, i) => (
             <Link href={action.link} key={i}>
               <motion.div whileHover={{ scale: 1.03 }} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} style={{ position: "relative", height: "300px", borderRadius: "24px", overflow: "hidden", boxShadow: "0 10px 40px rgba(0,0,0,0.1)" }}>
                 <img src={action.img} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                 <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(0,0,0,0.8), transparent)", display: "flex", alignItems: "flex-end", padding: "30px" }}>
                   <h3 style={{ color: "#fff", fontSize: "1.5rem", fontWeight: "bold" }}>{action.title} &rarr;</h3>
                 </div>
               </motion.div>
             </Link>
           ))}
         </div>
      </div>
    </section>
  );
}

function SectionNation() {
  const parallaxRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: parallaxRef, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [-80, 80]);

  return (
    <section ref={parallaxRef} style={{ position: "relative", overflow: "hidden", minHeight: "80vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <motion.div style={{ y, position: "absolute", width: "100%", height: "120%", background: "url('/G1.jpg') center/cover", opacity: 0.4, zIndex: 0 }} />
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to right, var(--bg-color), transparent)", zIndex: 1 }} />
      
      <div style={{ position: "relative", zIndex: 2, maxWidth: "1200px", width: "100%", display: "flex", alignItems: "center", padding: "0 40px" }}>
        <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
          <h2 style={{ fontSize: "4rem", fontWeight: "900", color: "var(--text-primary)", letterSpacing: "1px", marginBottom: "20px" }}>🪖 Nation & Pride</h2>
          <div style={{ width: "100px", height: "6px", background: "linear-gradient(to right, #FF9933, #FFFFFF, #138808)", borderRadius: "3px", marginBottom: "40px" }} />
          <p style={{ fontSize: "1.4rem", color: "var(--text-primary)", maxWidth: "600px", lineHeight: "1.6", marginBottom: "30px", fontWeight: "500" }}>
            Honoring the steadfast Armed Forces and the continuous monumental achievements of our great nation. 
          </p>
          <div style={{ display: "inline-flex", background: "var(--glass-bg)", padding: "15px 30px", borderRadius: "16px", alignItems: "center", gap: "15px", border: "1px solid var(--glass-border)" }}>
             <Shield color="var(--saffron)" size={30} />
             <span style={{ fontSize: "1.2rem", fontWeight: "bold", color: "var(--text-primary)" }}>Saluting the Brave Hearts of India</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function SectionLive() {
  return (
    <section style={{ padding: "80px 20px 40px 20px" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <h2 style={{ fontSize: "3rem", fontWeight: "800", color: "var(--text-primary)", marginBottom: "50px", textAlign: "center" }}>📊 Live India</h2>
        
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "30px" }}>
          
          <motion.div whileHover={{ y: -5 }} className="glass-panel" style={{ padding: "40px", borderRadius: "24px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "20px", color: "var(--blue)" }}><Newspaper /> <h3 style={{ fontSize: "1.5rem", fontWeight: "bold" }}>Headlines</h3></div>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, color: "var(--text-primary)", display: "flex", flexDirection: "column", gap: "15px" }}>
              <li style={{ paddingBottom: "15px", borderBottom: "1px solid var(--glass-border)" }}>Stock market scales new heights...</li>
              <li style={{ paddingBottom: "15px", borderBottom: "1px solid var(--glass-border)" }}>Monsoon preparations begin across states...</li>
              <li>ISRO announces next Launch Window...</li>
            </ul>
          </motion.div>

          <motion.div whileHover={{ y: -5 }} className="glass-panel" style={{ padding: "40px", borderRadius: "24px", background: "linear-gradient(135deg, rgba(19, 136, 8, 0.1), transparent)" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "20px", color: "var(--green)" }}><TrendingUp /> <h3 style={{ fontSize: "1.5rem", fontWeight: "bold" }}>Market Pulse</h3></div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
              <span style={{ color: "var(--text-secondary)" }}>SENSEX</span>
              <span style={{ fontSize: "1.5rem", fontWeight: "bold", color: "var(--text-primary)" }}>75,000 ▲</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ color: "var(--text-secondary)" }}>NIFTY 50</span>
              <span style={{ fontSize: "1.5rem", fontWeight: "bold", color: "var(--text-primary)" }}>22,800 ▲</span>
            </div>
          </motion.div>

          <motion.div whileHover={{ y: -5 }} className="glass-panel" style={{ padding: "40px", borderRadius: "24px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "20px", color: "var(--saffron)" }}><CloudSun /> <h3 style={{ fontSize: "1.5rem", fontWeight: "bold" }}>Weather</h3></div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
              <span style={{ color: "var(--text-primary)", fontWeight: "500" }}>New Delhi</span>
              <span style={{ fontSize: "1.2rem", color: "var(--text-secondary)" }}>32°C / Sunny</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
              <span style={{ color: "var(--text-primary)", fontWeight: "500" }}>Mumbai</span>
              <span style={{ fontSize: "1.2rem", color: "var(--text-secondary)" }}>30°C / Humid</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ color: "var(--text-primary)", fontWeight: "500" }}>Bengaluru</span>
              <span style={{ fontSize: "1.2rem", color: "var(--text-secondary)" }}>24°C / Light Rain</span>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section style={{ padding: "60px 20px 80px 20px", textAlign: "center", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: 0, left: '50%', transform: 'translateX(-50%)', width: "60vw", height: "60vw", background: "radial-gradient(circle, rgba(19, 136, 8, 0.15) 0%, transparent 70%)", filter: "blur(100px)", zIndex: 0 }} />
      <div style={{ maxWidth: "800px", margin: "0 auto", position: "relative", zIndex: 1 }}>
        <motion.h2 initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} style={{ fontSize: "4rem", fontWeight: "900", color: "var(--text-primary)", marginBottom: "40px", lineHeight: "1.1" }}>
          Start Your Journey Across India Today
        </motion.h2>
        <Link href="/register">
          <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} style={{ background: "var(--saffron)", color: "#fff", padding: "20px 50px", borderRadius: "50px", fontSize: "1.4rem", fontWeight: "bold", border: "none", cursor: "pointer", boxShadow: "0 10px 40px rgba(255, 153, 51, 0.4)" }}>
            Create Free Account
          </motion.button>
        </Link>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer style={{ background: "var(--bg-darker)", padding: "40px 40px", borderTop: "1px solid var(--glass-border)", marginTop: "0px" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "40px" }}>
        <div>
          <h2 style={{ fontSize: "2rem", fontWeight: "bold", color: "var(--text-primary)", marginBottom: "10px" }}>India Hub 🇮🇳</h2>
          <p style={{ color: "var(--text-secondary)", lineHeight: "1.6" }}>Experience the beauty, history, and innovation of India natively through our unified digital landscape.</p>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
          <h3 style={{ fontSize: "1.2rem", fontWeight: "bold", color: "var(--text-primary)" }}>Explore</h3>
          <Link href="/tourism" style={{ color: "var(--text-secondary)" }}>Tourism & Landmarks</Link>
          <Link href="/wildlife" style={{ color: "var(--text-secondary)" }}>Wildlife & Nature</Link>
          <Link href="/culture" style={{ color: "var(--text-secondary)" }}>Culture & People</Link>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
          <h3 style={{ fontSize: "1.2rem", fontWeight: "bold", color: "var(--text-primary)" }}>Resources</h3>
          <Link href="/news" style={{ color: "var(--text-secondary)" }}>Local & Global News</Link>
          <Link href="/stocks" style={{ color: "var(--text-secondary)" }}>Market Updates</Link>
          <Link href="/tourist" style={{ color: "var(--text-secondary)" }}>Visa & Guides</Link>
        </div>
      </div>
      <div style={{ textAlign: "center", marginTop: "60px", color: "var(--text-secondary)", borderTop: "1px solid var(--glass-border)", paddingTop: "20px", fontSize: "0.95rem" }}>
        © {new Date().getFullYear()} Incredible India Hub. All rights reserved.
      </div>
    </footer>
  );
}

function SectionGallery() {
  const imagesRow1 = [
    "/A1.jpg", "/A3.jpg", "/C2.jpg", "/C7.jpg", "/E2.jpg", "/G2.jpg", "/G4.jpg", "/H1.jpg", "/H3.jpg", "/N1.jpg", "/N3.jpg", "/N5.jpg", "/N7.jpg", "/P1.jpg", "/T1.jpg", "/W1.jpg", "/W3.jpg"
  ];
  const imagesRow2 = [
    "/A2.jpg", "/A4.jpg", "/C6.jpg", "/E1.jpg", "/G3.jpg", "/H2.jpg", "/H4.jpg", "/N2.jpg", "/N4.jpg", "/N8.jpg", "/P2.jpg", "/T2.jpg", "/W2.jpg", "/W4.jpg", "/Taj.jpg", "/deepak-rastogi-Pkq6SCGqrdA-unsplash.jpg"
  ];

  return (
    <section style={{ padding: "100px 0", background: "var(--bg-darker)", overflow: "hidden" }}>
      <div style={{ textAlign: "center", marginBottom: "60px", padding: "0 20px" }}>
        <h2 style={{ fontSize: "3.5rem", fontWeight: "900", color: "var(--text-primary)" }}>Colors of India 🇮🇳</h2>
        <p style={{ fontSize: "1.2rem", color: "var(--text-secondary)", maxWidth: "600px", margin: "0 auto" }}>A visual journey through our diverse landscapes, architecture, culture, and wildlife.</p>
      </div>

      <div style={{ position: "relative", width: "100%", display: "flex", flexDirection: "column", gap: "20px" }}>
        <motion.div
           animate={{ x: [0, -3000] }}
           transition={{ ease: "linear", duration: 40, repeat: Infinity }}
           style={{ display: "flex", gap: "20px", width: "max-content" }}
        >
           {[...imagesRow1, ...imagesRow1].map((src, i) => (
             <div key={i} style={{ width: "380px", height: "260px", borderRadius: "20px", overflow: "hidden", flexShrink: 0, boxShadow: "0 10px 20px rgba(0,0,0,0.3)" }}>
               <img src={src} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
             </div>
           ))}
        </motion.div>

        <motion.div
           animate={{ x: [-3000, 0] }}
           transition={{ ease: "linear", duration: 45, repeat: Infinity }}
           style={{ display: "flex", gap: "20px", width: "max-content" }}
        >
           {[...imagesRow2, ...imagesRow2].map((src, i) => (
             <div key={i} style={{ width: "420px", height: "300px", borderRadius: "20px", overflow: "hidden", flexShrink: 0, boxShadow: "0 10px 20px rgba(0,0,0,0.3)" }}>
               <img src={src} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
             </div>
           ))}
        </motion.div>
      </div>
    </section>
  )
}

export default function LandingPage() {
  return (
    <div style={{ width: '100vw', overflowX: "hidden", background: "var(--bg-color)" }}>
      <ScrollProgress />
      <HeroSection />
      <SectionWhatIs />
      <SectionUnique />
      <SectionAction />
      <SectionNation />
      <SectionGallery />
      <SectionLive />
      <FinalCTA />
      <Footer />
    </div>
  );
}
