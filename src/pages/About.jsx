import React from 'react';
import { Heart, ShieldCheck, Sprout, ShieldAlert, Award } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const About = () => {
  const { t } = useLanguage();

  return (
    <div className="fade-in" style={{ padding: '0 2rem', maxWidth: '1200px', margin: '0 auto', minHeight: '80vh' }}>
      {/* Banner */}
      <section style={{
        textAlign: 'center',
        padding: '4rem 0 2rem 0',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '1rem'
      }}>
        <h1 style={{ fontSize: '3rem', fontFamily: 'var(--font-display)', color: 'var(--primary)' }}>Growing Connections</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', maxWidth: '600px', lineHeight: '1.6' }}>
          At PlantHaven, we believe that bringing a plant into your home is more than just styling—it is starting a relationship with nature.
        </p>
      </section>

      {/* Story Grid */}
      <section style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '4rem',
        alignItems: 'center',
        padding: '3rem 0'
      }}>
        <div>
          <img
            src="https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&q=80&w=600"
            alt="Nursery greenhouse"
            style={{ width: '100%', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-md)' }}
          />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <h2 style={{ fontSize: '2rem', fontFamily: 'var(--font-display)' }}>Our Nursery Greenhouse</h2>
          <p style={{ color: 'var(--text-muted)', lineHeight: '1.6' }}>
            Rooted in sustainable farming practices, our botanical nursery in the valley is home to hundreds of healthy species. We cultivate organic seeds, avoid toxic pesticides, and package everything in 100% biodegradable soil pouches.
          </p>
          <p style={{ color: 'var(--text-muted)', lineHeight: '1.6' }}>
            We work with botanists and plant experts to monitor soil pH levels, humidity indices, and seasonal growth triggers. This ensures that every root system is strong enough to withstand transit and adapt perfectly to your living spaces.
          </p>
        </div>
      </section>

      {/* Core Values */}
      <section style={{ padding: '4rem 0', textAlign: 'center' }}>
        <h2 style={{ fontSize: '2rem', fontFamily: 'var(--font-display)', marginBottom: '3.5rem' }}>Our Garden Values</h2>
        
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '2.5rem'
        }}>
          {/* Sprout */}
          <div className="glass" style={{ padding: '2.5rem 2rem', borderRadius: 'var(--radius-md)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem', border: '1px solid rgba(10, 77, 51, 0.05)' }}>
            <div style={{ color: 'var(--accent-dark)', padding: '0.75rem', backgroundColor: 'rgba(34, 197, 94, 0.1)', borderRadius: '50%' }}>
              <Sprout size={28} />
            </div>
            <h3 style={{ fontSize: '1.25rem' }}>Quality Growth</h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: '1.5' }}>We raise our saplings with slow-release organic fertilizers and structural care templates for resilience.</p>
          </div>

          {/* Secure */}
          <div className="glass" style={{ padding: '2.5rem 2rem', borderRadius: 'var(--radius-md)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem', border: '1px solid rgba(10, 77, 51, 0.05)' }}>
            <div style={{ color: 'var(--accent-dark)', padding: '0.75rem', backgroundColor: 'rgba(34, 197, 94, 0.1)', borderRadius: '50%' }}>
              <ShieldCheck size={28} />
            </div>
            <h3 style={{ fontSize: '1.25rem' }}>Safe Shipment</h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: '1.5' }}>Custom engineered breathable carton boxes hold root structures securely, preventing branch fractures.</p>
          </div>

          {/* Love */}
          <div className="glass" style={{ padding: '2.5rem 2rem', borderRadius: 'var(--radius-md)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem', border: '1px solid rgba(10, 77, 51, 0.05)' }}>
            <div style={{ color: 'var(--accent-dark)', padding: '0.75rem', backgroundColor: 'rgba(34, 197, 94, 0.1)', borderRadius: '50%' }}>
              <Heart size={28} />
            </div>
            <h3 style={{ fontSize: '1.25rem' }}>Plant Support</h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: '1.5' }}>Our support doesn't end with delivery. Connect with a botanist for ongoing watering recommendations.</p>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section style={{ padding: '3rem 0', textAlign: 'center' }}>
        <h2 style={{ fontSize: '2rem', fontFamily: 'var(--font-display)', marginBottom: '3rem' }}>The Plant Breeders</h2>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '2.5rem'
        }}>
          {[
            { name: 'Dr. Evelyn Fern', role: 'Chief Botanist', img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400' },
            { name: 'Oliver Green', role: 'Nursery Operations Manager', img: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400' },
            { name: 'Ivy Meadow', role: 'Seed Selection Specialist', img: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=400' }
          ].map((m, idx) => (
            <div key={idx} className="plant-card" style={{ overflow: 'hidden' }}>
              <img src={m.img} alt={m.name} style={{ width: '100%', height: '240px', objectFit: 'cover' }} />
              <div style={{ padding: '1.5rem' }}>
                <h4 style={{ fontSize: '1.1rem', color: 'var(--primary)' }}>{m.name}</h4>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>{m.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default About;
