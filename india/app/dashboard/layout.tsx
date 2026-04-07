"use client";
import Link from 'next/link';
import { Home, Compass, MapPin, User, Settings } from 'lucide-react';
import { motion } from 'framer-motion';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ display: 'flex', minHeight: '100vh', paddingTop: '70px', overflowX: 'hidden' }}>
      {/* Sidebar */}
      <motion.aside 
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        style={{
          width: '250px',
          background: 'var(--bg-darker)',
          borderRight: '1px solid var(--glass-border)',
          padding: '30px 20px',
          display: 'flex',
          flexDirection: 'column',
          gap: '20px'
        }}>
        <div style={{ marginBottom: '20px', paddingLeft: '10px' }}>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', fontWeight: '600', textTransform: 'uppercase' }}>User Panel</p>
        </div>
        <nav style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <Link href="/dashboard" style={{ display: 'flex', alignItems: 'center', gap: '15px', padding: '12px 15px', borderRadius: '12px', background: 'var(--glass-bg)', color: 'var(--text-primary)', fontWeight: '500', transition: 'transform 0.2s' }} onMouseOver={e=>e.currentTarget.style.transform='translateX(5px)'} onMouseOut={e=>e.currentTarget.style.transform='translateX(0px)'}>
            <Home size={20} /> Overview
          </Link>
          <Link href="/tourism/planner" style={{ display: 'flex', alignItems: 'center', gap: '15px', padding: '12px 15px', borderRadius: '12px', color: 'var(--text-secondary)', transition: 'all 0.2s', fontWeight: '500' }} onMouseOver={e=>{e.currentTarget.style.color='var(--text-primary)'; e.currentTarget.style.transform='translateX(5px)';}} onMouseOut={e=>{e.currentTarget.style.color='var(--text-secondary)'; e.currentTarget.style.transform='translateX(0)';}}>
            <MapPin size={20} /> Trip Planner
          </Link>
          <Link href="/explore" style={{ display: 'flex', alignItems: 'center', gap: '15px', padding: '12px 15px', borderRadius: '12px', color: 'var(--text-secondary)', transition: 'all 0.2s', fontWeight: '500' }} onMouseOver={e=>{e.currentTarget.style.color='var(--text-primary)'; e.currentTarget.style.transform='translateX(5px)';}} onMouseOut={e=>{e.currentTarget.style.color='var(--text-secondary)'; e.currentTarget.style.transform='translateX(0)';}}>
            <Compass size={20} /> Discover
          </Link>
          <Link href="/dashboard/profile" style={{ display: 'flex', alignItems: 'center', gap: '15px', padding: '12px 15px', borderRadius: '12px', color: 'var(--text-secondary)', transition: 'all 0.2s', fontWeight: '500' }} onMouseOver={e=>{e.currentTarget.style.color='var(--text-primary)'; e.currentTarget.style.transform='translateX(5px)';}} onMouseOut={e=>{e.currentTarget.style.color='var(--text-secondary)'; e.currentTarget.style.transform='translateX(0)';}}>
            <User size={20} /> Profile
          </Link>
          <Link href="/dashboard/settings" style={{ display: 'flex', alignItems: 'center', gap: '15px', padding: '12px 15px', borderRadius: '12px', color: 'var(--text-secondary)', transition: 'all 0.2s', fontWeight: '500' }} onMouseOver={e=>{e.currentTarget.style.color='var(--text-primary)'; e.currentTarget.style.transform='translateX(5px)';}} onMouseOut={e=>{e.currentTarget.style.color='var(--text-secondary)'; e.currentTarget.style.transform='translateX(0)';}}>
            <Settings size={20} /> Settings
          </Link>
        </nav>
      </motion.aside>

      {/* Main Content */}
      <motion.main 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        style={{ flex: 1, padding: '40px', background: 'var(--bg-color)' }}
      >
        {children}
      </motion.main>
    </div>
  );
}
