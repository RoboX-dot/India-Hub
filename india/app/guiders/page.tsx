"use client";

import { motion } from "framer-motion";
import { UserCheck, Star, Languages, MapPin, Search, Filter, ShieldCheck, MessageCircle } from "lucide-react";
import Link from "next/link";

const GUIDES = [
  { id: 1, name: "Arjun Sharma", region: "Rajasthan", languages: ["English", "Hindi", "German"], rating: 4.9, reviews: 124, price: "₹800/hr", img: "/C1.jpg", speciality: "Heritage & Forts" },
  { id: 2, name: "Priya Lakshmi", region: "Kerala", languages: ["English", "Hindi", "Malayalam"], rating: 5.0, reviews: 89, price: "₹1200/hr", img: "/C2.jpg", speciality: "Backwaters & Culinary" },
  { id: 3, name: "Vikram Singh", region: "Delhi/Agra", languages: ["English", "Hindi", "French"], rating: 4.8, reviews: 312, price: "₹1000/hr", img: "/C5.jpg", speciality: "Mughal Architecture" },
  { id: 4, name: "Deepa Roy", region: "Varanasi", languages: ["English", "Hindi", "Bengali"], rating: 4.9, reviews: 56, price: "₹700/hr", img: "/C7.jpg", speciality: "Spiritual & Ghats" },
];

export default function GuidersPage() {
  return (
    <div style={{ width: '100vw', minHeight: '100vh', background: 'var(--bg-color)', paddingTop: '100px', paddingBottom: '50px' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
        
        {/* Hero Section */}
        <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h1 style={{ fontSize: '3.5rem', fontWeight: '900', color: 'var(--text-primary)', marginBottom: '15px' }}>Verified Local Guiders</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem', maxWidth: '700px', margin: '0 auto' }}>
            Connect with certified local experts who dive deep into the soul of India.
          </p>
        </motion.div>

        {/* Filter Bar */}
        <div style={{ 
          display: 'flex', 
          gap: '20px', 
          marginBottom: '50px',
          padding: '20px',
          background: 'var(--glass-bg)',
          borderRadius: '24px',
          border: '1px solid var(--glass-border)',
          alignItems: 'center',
          flexWrap: 'wrap'
        }}>
          <div style={{ flex: 1, position: 'relative', minWidth: '250px' }}>
            <Search size={18} style={{ position: 'absolute', left: '15px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
            <input 
              type="text" 
              placeholder="Search by city or speciality..." 
              style={{ width: '100%', padding: '12px 12px 12px 45px', borderRadius: '15px', border: '1px solid var(--glass-border)', background: 'var(--bg-darker)', color: 'var(--text-primary)', outline: 'none' }} 
            />
          </div>
          <button style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '12px 25px', borderRadius: '15px', border: '1px solid var(--glass-border)', background: 'var(--bg-darker)', color: 'var(--text-primary)', fontWeight: '600', cursor: 'pointer' }}>
            <Filter size={18} /> Filters
          </button>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--green)', fontWeight: 'bold' }}>
            <ShieldCheck size={20} /> ASI Verified Only
          </div>
        </div>

        {/* Guiders Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '30px' }}>
          {GUIDES.map((guide, i) => (
            <motion.div 
              key={guide.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -10 }}
              style={{ 
                background: 'var(--glass-bg)', 
                borderRadius: '30px', 
                overflow: 'hidden', 
                border: '1px solid var(--glass-border)',
                boxShadow: '0 10px 30px rgba(0,0,0,0.05)'
              }}
            >
              <div style={{ height: '220px', position: 'relative' }}>
                <img src={guide.img} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                <div style={{ position: 'absolute', top: '15px', right: '15px', background: 'var(--saffron)', color: '#fff', padding: '5px 12px', borderRadius: '50px', fontSize: '0.8rem', fontWeight: 'bold' }}>
                  {guide.price}
                </div>
              </div>

              <div style={{ padding: '25px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '10px' }}>
                  <div>
                    <h3 style={{ fontSize: '1.4rem', fontWeight: 'bold', color: 'var(--text-primary)' }}>{guide.name}</h3>
                    <p style={{ color: 'var(--saffron)', fontWeight: '600', fontSize: '0.9rem' }}>{guide.speciality}</p>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px', background: 'rgba(255, 153, 51, 0.1)', padding: '4px 8px', borderRadius: '8px', color: 'var(--saffron)' }}>
                    <Star size={14} fill="currentColor" /> <span style={{ fontWeight: 'bold' }}>{guide.rating}</span>
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '25px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                    <MapPin size={16} color="var(--blue)" /> {guide.region}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                    <Languages size={16} color="var(--green)" /> {guide.languages.join(', ')}
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 50px', gap: '10px' }}>
                  <button style={{ padding: '12px', borderRadius: '15px', border: 'none', background: 'var(--text-primary)', color: 'var(--bg-color)', fontWeight: 'bold', cursor: 'pointer' }}>
                    View Profile
                  </button>
                  <button style={{ borderRadius: '15px', border: '1px solid var(--glass-border)', background: 'var(--glass-bg)', color: 'var(--saffron)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                    <MessageCircle size={20} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Banner */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          style={{ 
            marginTop: '80px', 
            padding: '40px', 
            borderRadius: '30px', 
            background: 'linear-gradient(to right, rgba(19, 136, 8, 0.1), rgba(255, 153, 51, 0.1))',
            border: '1px solid var(--glass-border)',
            textAlign: 'center'
          }}
        >
          <UserCheck size={40} color="var(--green)" style={{ marginBottom: '20px' }} />
          <h2 style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--text-primary)', marginBottom: '10px' }}>Become a Local Expert</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '30px' }}>Are you a certified guide? Join our network and help travelers discover the true India.</p>
          <button style={{ padding: '15px 40px', borderRadius: '50px', background: 'var(--saffron)', color: '#fff', fontWeight: 'bold', border: 'none', cursor: 'pointer' }}>
            Apply to Join
          </button>
        </motion.div>

      </div>
    </div>
  );
}
