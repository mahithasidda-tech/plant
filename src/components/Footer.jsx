import React from 'react';
import { Leaf } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const Footer = () => {
  const { t } = useLanguage();
  return (
    <footer style={{
      backgroundColor: 'var(--primary-dark)',
      color: '#fff',
      padding: '4rem 2rem 2rem 2rem',
      marginTop: '6rem',
      borderTop: '4px solid var(--accent)'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '3rem'
      }}>
        {/* Info Column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 800, fontSize: '1.5rem', fontFamily: 'var(--font-display)' }}>
            <Leaf size={24} style={{ color: 'var(--accent)' }} />
            <span>Plant<span style={{ color: 'var(--accent)' }}>Haven</span></span>
          </div>
          <p style={{ color: '#94aba0', fontSize: '0.9rem', lineHeight: '1.6' }}>
            We cultivate healthy connections between people and nature. Delivering hand-grown indoor/outdoor plants, rich seeds, and organic garden tools.
          </p>
        </div>

        {/* Links Column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <h4 style={{ color: '#fff', fontSize: '1.1rem', fontFamily: 'var(--font-display)' }}>Green Shop</h4>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.9rem', color: '#94aba0' }}>
            <li>{t('indoorPlants')}</li>
            <li>{t('outdoorPlants')}</li>
            <li>{t('seeds')}</li>
            <li>{t('nurseryCare')}</li>
          </ul>
        </div>

        {/* Contact Column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <h4 style={{ color: '#fff', fontSize: '1.1rem', fontFamily: 'var(--font-display)' }}>Contact Care</h4>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.9rem', color: '#94aba0' }}>
            <li>📧 support@planthaven.com</li>
            <li>📞 +1 (800) 555-GROW</li>
            <li>📍 101 Leafy Way, Botanical Valley</li>
          </ul>
        </div>

        {/* Newsletter Column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <h4 style={{ color: '#fff', fontSize: '1.1rem', fontFamily: 'var(--font-display)' }}>Join the Nest</h4>
          <p style={{ color: '#94aba0', fontSize: '0.9rem' }}>Subscribe for watering schedules, fertilizing notifications, and 10% off your first buy.</p>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <input type="email" placeholder="plantparent@mail.com" className="form-input" style={{ padding: '0.5rem', borderRadius: 'var(--radius-sm)', border: 'none', fontSize: '0.85rem' }} />
            <button className="btn btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.85rem', whiteSpace: 'nowrap' }}>Subscribe</button>
          </div>
        </div>
      </div>

      <div style={{
        textAlign: 'center',
        borderTop: '1px solid rgba(255, 255, 255, 0.1)',
        paddingTop: '2rem',
        marginTop: '3rem',
        fontSize: '0.85rem',
        color: '#5b6e64'
      }}>
        <p>&copy; {new Date().getFullYear()} PlantHaven. Cultivated with Love & React. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
