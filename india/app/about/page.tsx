"use client";

import { motion } from "framer-motion";
import { Map, Flag, Heart, Users, Compass, Shield } from "lucide-react";
import Link from "next/link";
import styles from "../../components/landing.module.css";

const staggerContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.2 },
  },
};

const fadeUp = {
  hidden: { y: 40, opacity: 0 },
  show: { y: 0, opacity: 1, transition: { type: "spring" as const, stiffness: 100 } },
};

export default function AboutPage() {
  return (
    <div style={{ background: "var(--bg-color)", minHeight: "100vh", paddingBottom: "100px" }}>
      
      {/* Hero Intro */}
      <section style={{ position: "relative", height: "60vh", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
        <motion.img
          initial={{ scale: 1.2 }} animate={{ scale: 1 }} transition={{ duration: 2, ease: "easeOut" }}
          src="/redfort.jpg"
          alt="Incredible India Heritage"
          style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover", zIndex: 0 }}
        />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, rgba(0,0,0,0.4), var(--bg-color))", zIndex: 1 }} />
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.8 }}
          style={{ position: "relative", zIndex: 2, textAlign: "center", padding: "0 20px" }}
        >
          <h1 style={{ fontSize: "4rem", fontWeight: "900", color: "#fff", textShadow: "0 5px 20px rgba(0,0,0,0.5)" }}>Our Mission</h1>
          <p style={{ fontSize: "1.5rem", color: "var(--saffron)", fontWeight: "600", marginTop: "10px" }}>Discover. Preserve. Celebrate.</p>
        </motion.div>
      </section>

      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "40px 20px" }}>
        
        {/* Story Section */}
        <motion.section 
          variants={staggerContainer} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-100px" }}
          style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "50px", alignItems: "center", margin: "50px 0" }}
        >
          <motion.div variants={fadeUp}>
            <div style={{ display: "inline-block", background: "rgba(19, 136, 8, 0.1)", color: "var(--green)", padding: "15px", borderRadius: "20px", marginBottom: "20px" }}>
              <Flag size={32} />
            </div>
            <h2 style={{ fontSize: "2.5rem", fontWeight: "bold", color: "var(--text-primary)", marginBottom: "20px" }}>Connecting the World to India</h2>
            <p style={{ fontSize: "1.1rem", color: "var(--text-secondary)", lineHeight: "1.8", marginBottom: "20px" }}>
              Incredible India Hub was born out of a profound love for the diverse cultures, landscapes, and histories that shape the Indian subcontinent. We are a digital sanctuary for travelers, historians, and locals alike.
            </p>
            <p style={{ fontSize: "1.1rem", color: "var(--text-secondary)", lineHeight: "1.8" }}>
              From the snowy peaks of Ladakh to the tranquil backwaters of Kerala, our goal is to put all of India’s grandeur right at your fingertips.
            </p>
          </motion.div>
          <motion.div variants={fadeUp} style={{ position: "relative", height: "400px", borderRadius: "30px", overflow: "hidden", boxShadow: "0 20px 40px rgba(0,0,0,0.1)" }}>
             <img src="/keralabackwater.jpg" alt="Kerala" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </motion.div>
        </motion.section>

        {/* Value Cards */}
        <h2 style={{ fontSize: "2.5rem", fontWeight: "bold", textAlign: "center", margin: "100px 0 50px 0", color: "var(--text-primary)" }}>Why We Built This</h2>
        <motion.div 
          variants={staggerContainer} initial="hidden" whileInView="show" viewport={{ once: true }}
          style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "30px" }}
        >
          {[
            { icon: <Compass />, title: "Exploration", desc: "Equipping tourists with cutting-edge tools to chart paths less traveled." },
            { icon: <Heart />, title: "Conservation", desc: "Promoting wildlife sanctuaries and ecological awareness." },
            { icon: <Users />, title: "Community", desc: "A place for citizens and foreign tourists to share local insights." },
            { icon: <Shield />, title: "Authenticity", desc: "Providing vetted, genuine news and data about national growth." },
          ].map((val, i) => (
            <motion.div 
              key={i} variants={fadeUp} whileHover={{ y: -10, scale: 1.02 }}
              className="glass-panel" style={{ padding: "40px", borderRadius: "24px", textAlign: "center", borderTop: "4px solid var(--saffron)" }}
            >
              <div style={{ color: "var(--saffron)", marginBottom: "20px", display: "flex", justifyContent: "center" }}>
                 <div style={{ background: "rgba(255, 153, 51, 0.1)", padding: "20px", borderRadius: "50%" }}>{val.icon}</div>
              </div>
              <h3 style={{ fontSize: "1.5rem", fontWeight: "700", color: "var(--text-primary)", marginBottom: "15px" }}>{val.title}</h3>
              <p style={{ color: "var(--text-secondary)", lineHeight: "1.6" }}>{val.desc}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.2, duration: 0.5 }}
          style={{ marginTop: "100px", padding: "60px 20px", borderRadius: "40px", background: "linear-gradient(135deg, var(--bg-darker), var(--glass-bg))", border: "1px solid var(--glass-border)", textAlign: "center" }}
        >
           <h2 style={{ fontSize: "2.5rem", color: "var(--text-primary)", marginBottom: "20px", fontWeight: "bold" }}>Join the Journey</h2>
           <p style={{ color: "var(--text-secondary)", fontSize: "1.2rem", marginBottom: "40px", maxWidth: "600px", margin: "0 auto 40px auto" }}>
             Whether you're a local or preparing for your first monumental trip to India, our community is open to you.
           </p>
           <Link href="/register">
             <motion.button 
               whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
               style={{ background: "var(--saffron)", color: "#fff", padding: "18px 40px", borderRadius: "50px", fontSize: "1.2rem", fontWeight: "bold", border: "none", cursor: "pointer", boxShadow: "0 10px 30px rgba(255, 153, 51, 0.3)" }}
             >
               Create Your Hub Account
             </motion.button>
           </Link>
        </motion.div>

      </div>
    </div>
  );
}