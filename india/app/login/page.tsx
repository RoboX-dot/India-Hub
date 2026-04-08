"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowRight, HelpCircle, Mail, ShieldCheck } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

function SupportFooter() {
  return (
    <footer style={{ 
      width: '100%', 
      padding: '40px 20px', 
      background: 'var(--bg-darker)', 
      borderTop: '1px solid var(--glass-border)',
      display: 'flex',
      flexWrap: 'wrap',
      justifyContent: 'center',
      gap: '40px',
      marginTop: 'auto'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--text-secondary)' }}>
        <HelpCircle size={20} color="var(--saffron)" />
        <Link href="/help" style={{ fontSize: '0.9rem' }}>Help Center</Link>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--text-secondary)' }}>
        <Mail size={20} color="var(--blue)" />
        <Link href="mailto:support@indiahub.com" style={{ fontSize: '0.9rem' }}>Contact Support</Link>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--text-secondary)' }}>
        <ShieldCheck size={20} color="var(--green)" />
        <Link href="/privacy" style={{ fontSize: '0.9rem' }}>Privacy & Terms</Link>
      </div>
    </footer>
  );
}

const images = [
  "/Taj.jpg",
  "/C6.jpg",
  "/varanasi2.jpg"
];

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [currentImg, setCurrentImg] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImg((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    window.location.href = "/dashboard";
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', background: 'var(--bg-color)', paddingTop: '70px' }}>
      <div style={{ flex: 1, display: 'flex', flexWrap: 'wrap' }}>
      
      {/* Animated Image Side */}
      <div style={{ flex: '1 1 500px', position: 'relative', overflow: 'hidden', minHeight: '400px' }}>
        <AnimatePresence mode="popLayout">
          <motion.img
            key={currentImg}
            src={images[currentImg]}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            style={{ width: '100%', height: '100%', objectFit: 'cover', position: 'absolute', top: 0, left: 0 }}
          />
        </AnimatePresence>
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, transparent, var(--bg-color))' }} />
        <div style={{ position: 'absolute', bottom: '10%', left: '10%', right: '10%', color: '#fff', textShadow: '0 2px 10px rgba(0,0,0,0.5)' }}>
           <motion.h2 
             key={`text-${currentImg}`} 
             initial={{ y: 20, opacity: 0 }} 
             animate={{ y: 0, opacity: 1 }} 
             style={{ fontSize: '2.5rem', fontWeight: 'bold' }}
           >
             Incredible Journeys
           </motion.h2>
           <p style={{ fontSize: '1.2rem', opacity: 0.9 }}>Login and continue picking up where you left off.</p>
        </div>
      </div>

      {/* Form Side */}
      <div style={{ flex: '1 1 400px', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 20px' }}>
        <div className="glass-panel" style={{ padding: '40px', width: '100%', maxWidth: '450px', borderRadius: '24px', boxShadow: '0 10px 40px rgba(0,0,0,0.05)' }}>
           <motion.div initial={{ y: -20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 }}>
             <h1 style={{ fontSize: '2.5rem', marginBottom: '10px', color: 'var(--text-primary)', fontWeight: '800' }}>Welcome Back</h1>
             <p style={{ color: 'var(--text-secondary)', marginBottom: '40px' }}>Sign in to continue to Incredible India Hub.</p>
           </motion.div>

           <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '25px' }}>
              <motion.input 
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
                type="email" 
                placeholder="Email Address" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={{ padding: '18px', borderRadius: '12px', border: '1px solid var(--glass-border)', background: 'var(--glass-bg)', color: 'var(--text-primary)', fontSize: '1rem', outline: 'none' }}
                required 
              />
              <motion.input 
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.4 }}
                type="password" 
                placeholder="Password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={{ padding: '18px', borderRadius: '12px', border: '1px solid var(--glass-border)', background: 'var(--glass-bg)', color: 'var(--text-primary)', fontSize: '1rem', outline: 'none' }}
                required 
              />
              <motion.button 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5 }}
                whileHover={{ scale: 1.02 }}
                type="submit" 
                style={{ padding: '18px', borderRadius: '12px', background: 'var(--saffron)', color: '#fff', fontSize: '1.1rem', fontWeight: 'bold', cursor: 'pointer', border: 'none', boxShadow: '0 4px 15px rgba(255, 153, 51, 0.3)' }}
              >
                Sign In <ArrowRight size={18} style={{ display: 'inline', verticalAlign: 'middle', marginLeft: '5px' }} />
              </motion.button>
           </form>

           <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} style={{ textAlign: 'center', marginTop: '30px' }}>
              <span style={{ color: 'var(--text-secondary)' }}>Don't have an account? </span>
              <Link href="/register" style={{ color: 'var(--saffron)', fontWeight: '600' }}>Register here</Link>
           </motion.div>
        </div>
      </div>

      </div>
      <SupportFooter />
    </div>
  )
}