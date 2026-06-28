import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, Heart, Activity, Sun, Droplet } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const Home = () => {
  const { t } = useLanguage();
  const { addToCart } = useCart();
  const { products } = useAuth();
  
  // Pick featured items (let's say Monstera, Fiddle Fig, Lavender, and Pruner)
  const featured = (products || []).slice(0, 4);

  return (
    <div className="fade-in" style={{ padding: '0 2rem', maxWidth: '1200px', margin: '0 auto' }}>
      {/* Hero Section */}
      <section style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '3rem',
        alignItems: 'center',
        padding: '3rem 0',
        minHeight: '60vh'
      }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <span style={{
            color: 'var(--accent-dark)',
            textTransform: 'uppercase',
            fontWeight: 700,
            fontSize: '0.85rem',
            letterSpacing: '2px',
            backgroundColor: 'rgba(34, 197, 94, 0.1)',
            padding: '4px 12px',
            borderRadius: '12px',
            alignSelf: 'flex-start'
          }}>
            🌿 Welcome to PlantHaven
          </span>
          <h1 style={{ fontSize: '3.5rem', fontWeight: 800, fontFamily: 'var(--font-display)', color: 'var(--primary)' }}>
            {t('heroTitle')}
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', lineHeight: '1.7' }}>
            {t('heroSubtitle')}
          </p>
          <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
            <Link to="/shop" className="btn btn-primary" style={{ padding: '1rem 2rem' }}>
              <span>{t('shopNow')}</span>
              <ArrowRight size={18} />
            </Link>
            <Link to="/about" className="btn btn-secondary" style={{ padding: '1rem 2rem' }}>
              <span>{t('learnMore')}</span>
            </Link>
          </div>
        </div>

        {/* Feature Visual card */}
        <div style={{ position: 'relative', display: 'flex', justifyContent: 'center' }}>
          <div style={{
            position: 'absolute',
            width: '100%',
            height: '100%',
            backgroundColor: 'var(--accent-light)',
            opacity: 0.15,
            filter: 'blur(80px)',
            borderRadius: '50%',
            zIndex: -1
          }} />
          <img
            src="https://images.unsplash.com/photo-1545241047-6083a3684587?auto=format&fit=crop&q=80&w=600"
            alt="Beautiful monstera leaf"
            className="animate-float"
            style={{
              width: '90%',
              maxWidth: '450px',
              borderRadius: 'var(--radius-xl)',
              boxShadow: 'var(--shadow-lg)',
              border: '8px solid var(--bg-card)'
            }}
          />
        </div>
      </section>

      {/* Categories Section */}
      <section style={{ padding: '5rem 0' }}>
        <h2 style={{ textAlign: 'center', marginBottom: '3rem', fontSize: '2.2rem', fontFamily: 'var(--font-display)' }}>
          {t('categories')}
        </h2>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '2rem'
        }}>
          {/* Indoor Card */}
          <Link to="/shop?category=plants-indoor" className="plant-card" style={{ padding: '2rem', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
            <div style={{ width: '60px', height: '60px', borderRadius: '50%', backgroundColor: 'rgba(10, 77, 51, 0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)' }}>
              🏡
            </div>
            <h3 style={{ fontSize: '1.25rem' }}>{t('indoorPlants')}</h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Purify your air and style your space.</p>
          </Link>

          {/* Outdoor Card */}
          <Link to="/shop?category=plants-outdoor" className="plant-card" style={{ padding: '2rem', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
            <div style={{ width: '60px', height: '60px', borderRadius: '50%', backgroundColor: 'rgba(10, 77, 51, 0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)' }}>
              🌳
            </div>
            <h3 style={{ fontSize: '1.25rem' }}>{t('outdoorPlants')}</h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Add gorgeous blooms and shrubs.</p>
          </Link>

          {/* Seeds Card */}
          <Link to="/shop?category=seeds" className="plant-card" style={{ padding: '2rem', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
            <div style={{ width: '60px', height: '60px', borderRadius: '50%', backgroundColor: 'rgba(10, 77, 51, 0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)' }}>
              🌱
            </div>
            <h3 style={{ fontSize: '1.25rem' }}>{t('seeds')}</h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Grow fresh organics from scratch.</p>
          </Link>

          {/* Care Card */}
          <Link to="/shop?category=nursery" className="plant-card" style={{ padding: '2rem', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
            <div style={{ width: '60px', height: '60px', borderRadius: '50%', backgroundColor: 'rgba(10, 77, 51, 0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)' }}>
              🛠️
            </div>
            <h3 style={{ fontSize: '1.25rem' }}>{t('nurseryCare')}</h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Top soil mixtures and pruning shears.</p>
          </Link>
        </div>
      </section>

      {/* Featured Products Grid */}
      <section style={{ padding: '3rem 0' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
          <h2 style={{ fontSize: '2.2rem', fontFamily: 'var(--font-display)' }}>{t('featuredProducts')}</h2>
          <Link to="/shop" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 600, color: 'var(--accent-dark)' }}>
            <span>View All Products</span>
            <ArrowRight size={16} />
          </Link>
        </div>
        
        <div className="plant-grid">
          {featured.map(prod => (
            <div key={prod.id} className="plant-card" style={{ position: 'relative', display: 'flex', flexDirection: 'column' }}>
              <Link to={`/product/${prod.id}`} style={{ overflow: 'hidden' }}>
                <img
                  src={prod.image}
                  alt={prod.name}
                  style={{
                    width: '100%',
                    height: '240px',
                    objectFit: 'cover',
                    transition: 'transform var(--transition-normal)'
                  }}
                  onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                  onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
                />
              </Link>
              
              <div style={{ padding: '1.5rem', flexGrow: 1, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-muted)', letterSpacing: '0.5px' }}>
                  {prod.category.replace('plants-', '')}
                </span>
                <Link to={`/product/${prod.id}`}>
                  <h3 style={{ fontSize: '1.15rem', color: 'var(--text-primary)', margin: '0.25rem 0' }}>{prod.name}</h3>
                </Link>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: '#fbbf24' }}>
                  <Star size={16} fill="#fbbf24" />
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-primary)', fontWeight: 600 }}>{prod.rating}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '1rem' }}>
                  <span style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--primary-light)' }}>${prod.price.toFixed(2)}</span>
                  <button
                    onClick={() => addToCart(prod)}
                    className="btn btn-primary"
                    style={{ padding: '0.5rem 1rem', borderRadius: 'var(--radius-sm)', fontSize: '0.85rem' }}
                  >
                    {t('addToCart')}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Educational Promo / Call to Action */}
      <section className="glass" style={{
        borderRadius: 'var(--radius-lg)',
        padding: '3.5rem',
        margin: '5rem 0',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: '3rem',
        alignItems: 'center',
        background: 'linear-gradient(135deg, rgba(10, 77, 51, 0.05), rgba(34, 197, 94, 0.05))',
        border: '1px solid rgba(10, 77, 51, 0.1)'
      }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <h2 style={{ fontSize: '2rem', fontFamily: 'var(--font-display)' }}>Struggling with Watering?</h2>
          <p style={{ color: 'var(--text-muted)', lineHeight: '1.6' }}>
            We don't just ship boxes. Every PlantHaven botanical purchase contains custom care worksheets, direct watering push triggers, and soil health trackers to make sure your plant parent journey is effortless.
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginTop: '0.5rem' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', color: 'var(--primary)' }}>
              <Sun size={18} style={{ color: 'var(--accent)' }} /> Bright indirect sunlight directions
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', color: 'var(--primary)' }}>
              <Droplet size={18} style={{ color: 'var(--accent)' }} /> Humidity requirements custom to your zone
            </span>
          </div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <img
            src="https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&q=80&w=500"
            alt="Sprinkling water on leaves"
            style={{ width: '100%', maxWidth: '380px', borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow-md)' }}
          />
        </div>
      </section>

      {/* Testimonials */}
      <section style={{ padding: '3rem 0', textAlign: 'center' }}>
        <h2 style={{ fontSize: '2.2rem', fontFamily: 'var(--font-display)', marginBottom: '3rem' }}>{t('testimonials')}</h2>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '2rem'
        }}>
          {[
            { name: 'Clara Oswald', text: 'My Monstera arrived in pristine condition! The soil was perfectly moist and the packaging was fully biodegradable. Highly recommended.', rating: 5 },
            { name: 'Peter Parker', text: 'The tomato seed packets had almost 95% germination. Already seeing little plant shoots in my small balcony gardener.', rating: 5 },
            { name: 'Diana Prince', text: 'Superb customer support. They answered my watering queries within an hour. The pruner is also extremely robust and comfortable.', rating: 5 }
          ].map((t, idx) => (
            <div key={idx} className="glass" style={{ padding: '2rem', borderRadius: 'var(--radius-md)', display: 'flex', flexDirection: 'column', gap: '1rem', border: '1px solid rgba(10, 77, 51, 0.05)' }}>
              <div style={{ display: 'flex', justifyContent: 'center', color: '#fbbf24', gap: '0.25rem' }}>
                {[...Array(t.rating)].map((_, i) => <Star key={i} size={16} fill="#fbbf24" stroke="none" />)}
              </div>
              <p style={{ fontStyle: 'italic', fontSize: '0.95rem', color: 'var(--text-muted)', lineHeight: '1.6' }}>"{t.text}"</p>
              <h4 style={{ fontSize: '1rem', color: 'var(--primary)', fontWeight: 600 }}>- {t.name}</h4>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
