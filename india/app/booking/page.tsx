"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Train, Plane, Bus, Landmark, Search, Calendar, MapPin, Users, ArrowRightLeft } from "lucide-react";

type BookingType = 'trains' | 'flights' | 'buses' | 'monuments';

export default function BookingPage() {
  const [activeTab, setActiveTab] = useState<BookingType>('trains');
  
  const tabs = [
    { id: 'trains', label: 'Trains', icon: <Train /> },
    { id: 'flights', label: 'Flights', icon: <Plane /> },
    { id: 'buses', label: 'Buses', icon: <Bus /> },
    { id: 'monuments', label: 'Monuments', icon: <Landmark /> },
  ];

  return (
    <div style={{ width: '100vw', minHeight: '100vh', background: 'var(--bg-color)', paddingTop: '100px', paddingBottom: '50px' }}>
      <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '0 20px' }}>
        
        {/* Header Section */}
        <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} style={{ textAlign: 'center', marginBottom: '40px' }}>
          <h1 style={{ fontSize: '3rem', fontWeight: '900', color: 'var(--text-primary)', marginBottom: '15px' }}>Universal Booking Hub</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem' }}>Book your entire journey across India in one place.</p>
        </motion.div>

        {/* Tab Switcher */}
        <div style={{ 
          display: 'flex', 
          justifyContent: 'center', 
          gap: '15px', 
          marginBottom: '30px',
          flexWrap: 'wrap'
        }}>
          {tabs.map((tab) => (
            <motion.button
              key={tab.id}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveTab(tab.id as BookingType)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                padding: '12px 25px',
                borderRadius: '50px',
                border: '1px solid var(--glass-border)',
                background: activeTab === tab.id ? 'var(--saffron)' : 'var(--glass-bg)',
                color: activeTab === tab.id ? '#fff' : 'var(--text-primary)',
                fontWeight: 'bold',
                cursor: 'pointer',
                transition: 'all 0.3s'
              }}
            >
              {tab.icon} {tab.label}
            </motion.button>
          ))}
        </div>

        {/* Search Engine Card */}
        <motion.div 
          layout
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          style={{
            background: 'var(--glass-bg)',
            backdropFilter: 'blur(30px)',
            borderRadius: '30px',
            border: '1px solid var(--glass-border)',
            padding: '40px',
            boxShadow: '0 20px 60px rgba(0,0,0,0.1)'
          }}
        >
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', alignItems: 'flex-end' }}>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <label style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', fontWeight: 'bold' }}>From</label>
              <div style={{ position: 'relative' }}>
                <MapPin size={18} style={{ position: 'absolute', left: '15px', top: '50%', transform: 'translateY(-50%)', color: 'var(--saffron)' }} />
                <input 
                  type="text" 
                  placeholder="Starting city" 
                  style={{ width: '100%', padding: '15px 15px 15px 45px', borderRadius: '15px', border: '1px solid var(--glass-border)', background: 'var(--bg-darker)', color: 'var(--text-primary)', outline: 'none' }} 
                />
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <button style={{ background: 'var(--glass-bg)', border: '1px solid var(--glass-border)', borderRadius: '50%', width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-secondary)' }}>
                <ArrowRightLeft size={18} />
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <label style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', fontWeight: 'bold' }}>To</label>
              <div style={{ position: 'relative' }}>
                <MapPin size={18} style={{ position: 'absolute', left: '15px', top: '50%', transform: 'translateY(-50%)', color: 'var(--green)' }} />
                <input 
                  type="text" 
                  placeholder="Destination" 
                  style={{ width: '100%', padding: '15px 15px 15px 45px', borderRadius: '15px', border: '1px solid var(--glass-border)', background: 'var(--bg-darker)', color: 'var(--text-primary)', outline: 'none' }} 
                />
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <label style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', fontWeight: 'bold' }}>Date</label>
              <div style={{ position: 'relative' }}>
                <Calendar size={18} style={{ position: 'absolute', left: '15px', top: '50%', transform: 'translateY(-50%)', color: 'var(--blue)' }} />
                <input 
                  type="date" 
                  style={{ width: '100%', padding: '15px 15px 15px 45px', borderRadius: '15px', border: '1px solid var(--glass-border)', background: 'var(--bg-darker)', color: 'var(--text-primary)', outline: 'none' }} 
                />
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <label style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', fontWeight: 'bold' }}>Travelers</label>
              <div style={{ position: 'relative' }}>
                <Users size={18} style={{ position: 'absolute', left: '15px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-primary)' }} />
                <select style={{ width: '100%', padding: '15px 15px 15px 45px', borderRadius: '15px', border: '1px solid var(--glass-border)', background: 'var(--bg-darker)', color: 'var(--text-primary)', outline: 'none', appearance: 'none' }}>
                  <option>1 Adult</option>
                  <option>2 Adults</option>
                  <option>Family</option>
                </select>
              </div>
            </div>

            <motion.button 
              whileHover={{ scale: 1.02, boxShadow: '0 10px 30px rgba(255, 153, 51, 0.4)' }}
              whileTap={{ scale: 0.98 }}
              style={{ width: '100%', padding: '15px', borderRadius: '15px', border: 'none', background: 'var(--saffron)', color: '#fff', fontWeight: 'bold', fontSize: '1.1rem', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
              <Search size={20} /> Search {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}
            </motion.button>

          </div>
        </motion.div>

        {/* Feature Highlights */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px', marginTop: '40px' }}>
           <div style={{ padding: '30px', background: 'var(--bg-darker)', borderRadius: '24px', border: '1px solid var(--glass-border)', display: 'flex', alignItems: 'center', gap: '20px' }}>
              <div style={{ padding: '15px', background: 'rgba(255, 153, 51, 0.1)', borderRadius: '15px', color: 'var(--saffron)' }}><Train size={30} /></div>
              <div>
                <h4 style={{ color: 'var(--text-primary)', fontWeight: 'bold', marginBottom: '5px' }}>IRCTC Direct Partner</h4>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Official bookings with instant confirmation lines.</p>
              </div>
           </div>
           <div style={{ padding: '30px', background: 'var(--bg-darker)', borderRadius: '24px', border: '1px solid var(--glass-border)', display: 'flex', alignItems: 'center', gap: '20px' }}>
              <div style={{ padding: '15px', background: 'rgba(19, 136, 8, 0.1)', borderRadius: '15px', color: 'var(--green)' }}><Landmark size={30} /></div>
              <div>
                <h4 style={{ color: 'var(--text-primary)', fontWeight: 'bold', marginBottom: '5px' }}>ASI Smart Passes</h4>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Skip the queues with QR-based digital entry.</p>
              </div>
           </div>
        </div>

      </div>
    </div>
  );
}
