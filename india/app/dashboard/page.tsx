"use client";
import { motion } from 'framer-motion';
import { Map, Heart, Plane, Calendar } from 'lucide-react';
import Link from 'next/link';

export default function Dashboard() {
  const stats = [
    { label: "Places Saved", value: "12", icon: <Heart size={24} color="var(--saffron)" /> },
    { label: "Trips Planned", value: "2", icon: <Plane size={24} color="var(--green)" /> },
    { label: "Upcoming Events", value: "4", icon: <Calendar size={24} color="var(--blue)" /> },
    { label: "States Visited", value: "5", icon: <Map size={24} color="#f5428d" /> },
  ];

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '10px', color: 'var(--text-primary)' }}>Welcome, Explorer! 👋</h1>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '40px', fontSize: '1.1rem' }}>Here is an overview of your Incredible India journey.</p>
      </motion.div>

      {/* Stats Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginBottom: '40px' }}>
        {stats.map((stat, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            className="glass-panel"
            style={{ padding: '25px', borderRadius: '20px' }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
              <div style={{ background: 'var(--bg-darker)', padding: '10px', borderRadius: '12px' }}>{stat.icon}</div>
              <h2 style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--text-primary)' }}>{stat.value}</h2>
            </div>
            <p style={{ color: 'var(--text-secondary)', fontWeight: '500' }}>{stat.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Recent Activity & Recommendations Row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '30px' }}>
        {/* Recommended Places */}
        <div className="glass-panel" style={{ padding: '30px', borderRadius: '24px' }}>
          <h3 style={{ fontSize: '1.5rem', marginBottom: '20px', color: 'var(--text-primary)' }}>Our Top Picks For You</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            {['Jaipur, Rajasthan', 'Munnar, Kerala', 'Rishikesh, Uttarakhand'].map((place, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '15px', background: 'var(--glass-bg)', borderRadius: '12px', border: '1px solid var(--glass-border)' }}>
                <span style={{ fontWeight: '500', color: 'var(--text-primary)' }}>{place}</span>
                <button style={{ fontSize: '0.9rem', color: 'var(--saffron)', fontWeight: '600' }}>Quick View</button>
              </div>
            ))}
          </div>
        </div>

        {/* Start Planning */}
        <div className="glass-panel" style={{ padding: '30px', borderRadius: '24px', background: 'linear-gradient(45deg, var(--saffron), #e68a2e)', color: '#fff' }}>
          <h3 style={{ fontSize: '1.5rem', marginBottom: '20px' }}>Ready for your next trip?</h3>
          <p style={{ marginBottom: '30px', opacity: 0.9 }}>Use our intelligent Trip Planner to organize your itinerary step by step.</p>
          <Link href="/tourism/planner">
            <button style={{ background: '#fff', color: '#1a1a1a', padding: '12px 25px', borderRadius: '50px', fontWeight: '600', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Map size={18} /> Open Planner
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}