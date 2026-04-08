"use client";

import { motion } from "framer-motion";
import { Music, Utensils, Heart, Sunrise, Map, Camera, Info } from "lucide-react";

const CATEGORIES = [
  { id: 'arts', title: 'Musical & Performing Arts', img: '/C1.jpg', desc: 'From Classical Kathak to Indie Fusion.' },
  { id: 'culinary', title: 'Culinary Heritage', img: '/C4.jpg', desc: 'A rich palette of spices and traditions.' },
  { id: 'spiritual', title: 'Spiritual Journeys', img: '/C7.jpg', desc: 'Finding peace in the ancient ghats.' },
  { id: 'festivals', title: 'Grand Festivals', img: '/Ayodhya.jpg', desc: 'Celebrating the vibrant rhythm of life.' },
];

const REGIONS = [
  { name: 'North India', themes: ['Himalayas', 'Mughal History', 'Spices'], img: '/H1.jpg' },
  { name: 'South India', themes: ['Temples', 'Backwaters', 'Classical Dance'], img: '/N8.jpg' },
  { name: 'East India', themes: ['Tea Gardens', 'Art & Literature', 'Wildlife'], img: '/N1.jpg' },
  { name: 'West India', themes: ['Deserts', 'Maratha Forts', 'Commerce'], img: '/H2.jpg' },
];

export default function CulturePage() {
  return (
    <div style={{ width: '100vw', minHeight: '100vh', background: 'var(--bg-color)', paddingTop: '100px', paddingBottom: '50px' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
        
        {/* Hero Section */}
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} style={{ textAlign: 'center', marginBottom: '80px' }}>
          <h1 style={{ fontSize: '4rem', fontWeight: '900', color: 'var(--text-primary)', marginBottom: '20px' }}>Colours of India 🇮🇳</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.4rem', maxWidth: '800px', margin: '0 auto' }}>
            A deep-dive into the timeless traditions, vibrant arts, and diverse people that make India truly incredible.
          </p>
        </motion.div>

        {/* Thematic Categories Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '30px', marginBottom: '100px' }}>
          {CATEGORIES.map((cat, i) => (
            <motion.div 
              key={cat.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -10 }}
              style={{ position: 'relative', height: '400px', borderRadius: '30px', overflow: 'hidden', boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }}
            >
              <img src={cat.img} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.9), transparent)', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', padding: '30px' }}>
                <h3 style={{ color: '#fff', fontSize: '1.8rem', fontWeight: 'bold', marginBottom: '10px' }}>{cat.title}</h3>
                <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '1rem', marginBottom: '20px' }}>{cat.desc}</p>
                <button style={{ alignSelf: 'flex-start', padding: '10px 20px', borderRadius: '50px', border: '1px solid rgba(255,255,255,0.3)', background: 'rgba(255,255,255,0.1)', color: '#fff', fontWeight: 'bold', backdropFilter: 'blur(10px)', cursor: 'pointer' }}>
                  Learn More
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Regional Showcases */}
        <section>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '50px' }}>
            <div>
              <h2 style={{ fontSize: '3rem', fontWeight: '900', color: 'var(--text-primary)' }}>Regional Identities</h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem' }}>Explore the unique soul of every corner of the nation.</p>
            </div>
            <button style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--saffron)', fontWeight: 'bold', border: 'none', background: 'none', fontSize: '1.1rem', cursor: 'pointer' }}>
              View Interactive Map <Map size={20} />
            </button>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(500px, 1fr))', gap: '30px' }}>
            {REGIONS.map((region, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                style={{ 
                  display: 'flex', 
                  background: 'var(--glass-bg)', 
                  borderRadius: '30px', 
                  overflow: 'hidden', 
                  border: '1px solid var(--glass-border)',
                  height: '300px'
                }}
              >
                <div style={{ width: '40%', height: '100%' }}>
                  <img src={region.img} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                <div style={{ flex: 1, padding: '30px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                  <h3 style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--text-primary)', marginBottom: '15px' }}>{region.name}</h3>
                  <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '20px' }}>
                    {region.themes.map((theme, j) => (
                      <span key={j} style={{ padding: '6px 15px', borderRadius: '50px', background: 'rgba(255, 153, 51, 0.1)', color: 'var(--saffron)', fontSize: '0.85rem', fontWeight: 'bold' }}>
                        {theme}
                      </span>
                    ))}
                  </div>
                  <button style={{ alignSelf: 'flex-start', color: 'var(--blue)', fontWeight: 'bold', border: 'none', background: 'none', fontSize: '1rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px' }}>
                    Explore Destinations <Camera size={18} />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Culture Hub CTA */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          style={{ 
            marginTop: '100px', 
            padding: '80px 40px', 
            borderRadius: '40px', 
            background: 'var(--bg-darker)', 
            textAlign: 'center',
            border: '1px solid var(--glass-border)',
            position: 'relative',
            overflow: 'hidden'
          }}
        >
          <div style={{ position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)', width: '80%', height: '100%', background: 'radial-gradient(circle, rgba(255, 153, 51, 0.1) 0%, transparent 70%)', zIndex: 0 }} />
          <div style={{ position: 'relative', zIndex: 1 }}>
            <Heart size={50} color="var(--saffron)" style={{ marginBottom: '20px' }} />
            <h2 style={{ fontSize: '3rem', fontWeight: '900', color: 'var(--text-primary)', marginBottom: '20px' }}>Contribute to the Hub</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto 40px auto' }}>
              Have a story or cultural insight to share? Join our community of explorers and help us document the soul of India.
            </p>
            <button style={{ padding: '18px 50px', borderRadius: '50px', background: 'var(--saffron)', color: '#fff', fontSize: '1.2rem', fontWeight: 'bold', border: 'none', cursor: 'pointer', boxShadow: '0 10px 30px rgba(255, 153, 51, 0.4)' }}>
              Submit Your Story
            </button>
          </div>
        </motion.div>

      </div>
    </div>
  );
}
