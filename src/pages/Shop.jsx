import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Filter, Star, Search, HelpCircle, Check, RotateCcw } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import VoiceSearch from '../components/VoiceSearch';

const Shop = () => {
  const { t } = useLanguage();
  const { addToCart } = useCart();
  const { products } = useAuth();
  const [searchParams, setSearchParams] = useSearchParams();

  // Filter states
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [maxPrice, setMaxPrice] = useState(100);
  const [selectedDifficulty, setSelectedDifficulty] = useState('all');
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [voiceNotice, setVoiceNotice] = useState('');

  // Handle query parameters (category & search query)
  useEffect(() => {
    const categoryParam = searchParams.get('category');
    if (categoryParam) {
      setSelectedCategory(categoryParam);
    }
    const qParam = searchParams.get('q');
    if (qParam) {
      setSearchQuery(qParam);
    }
  }, [searchParams]);

  // Apply filters on state change
  useEffect(() => {
    let result = products || [];

    // Search query filter
    if (searchQuery) {
      result = result.filter(prod =>
        prod.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        prod.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Category filter
    if (selectedCategory !== 'all') {
      result = result.filter(prod => prod.category === selectedCategory);
    }

    // Price filter
    result = result.filter(prod => prod.price <= maxPrice);

    // Difficulty filter
    if (selectedDifficulty !== 'all') {
      result = result.filter(prod => prod.difficulty === selectedDifficulty);
    }

    setFilteredProducts(result);
  }, [products, searchQuery, selectedCategory, maxPrice, selectedDifficulty]);

  // Voice command processor callback
  const handleVoiceSearchResult = (transcript) => {
    setVoiceNotice(`Voice search caught: "${transcript}"`);
    setTimeout(() => setVoiceNotice(''), 4000);

    const query = transcript.toLowerCase();

    // Check category matches
    if (query.includes('indoor') || query.includes('interior') || query.includes('dedans')) {
      setSelectedCategory('plants-indoor');
      setSearchQuery('');
    } else if (query.includes('outdoor') || query.includes('exterior') || query.includes('dehors')) {
      setSelectedCategory('plants-outdoor');
      setSearchQuery('');
    } else if (query.includes('seed') || query.includes('semilla') || query.includes('graine')) {
      setSelectedCategory('seeds');
      setSearchQuery('');
    } else if (query.includes('nursery') || query.includes('tool') || query.includes('vivero') || query.includes('outil')) {
      setSelectedCategory('nursery');
      setSearchQuery('');
    } else if (query.includes('all') || query.includes('todo') || query.includes('tout') || query.includes('reset')) {
      handleResetFilters();
    } else {
      // Treat as text search
      setSearchQuery(transcript);
    }
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setMaxPrice(100);
    setSelectedDifficulty('all');
    setSearchParams({});
  };

  return (
    <div className="fade-in" style={{ padding: '0 2rem', maxWidth: '1200px', margin: '0 auto', minHeight: '80vh' }}>
      {/* Header and Voice Search Banner */}
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: '1.5rem',
        borderBottom: '1px solid rgba(10, 77, 51, 0.1)',
        paddingBottom: '1.5rem',
        marginBottom: '2rem'
      }}>
        <div>
          <h1 style={{ fontSize: '2.5rem', fontFamily: 'var(--font-display)' }}>{t('shop')}</h1>
          <p style={{ color: 'var(--text-muted)' }}>Explore our catalog or click the microphone to search by voice.</p>
        </div>

        {/* Voice Search Widget */}
        <div className="glass" style={{
          display: 'flex',
          alignItems: 'center',
          gap: '1rem',
          padding: '0.75rem 1.5rem',
          borderRadius: 'var(--radius-lg)',
          border: '1px solid rgba(34, 197, 94, 0.2)'
        }}>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--primary)' }}>Voice Search / Command</span>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Say "indoor", "seeds", "pruner", or "clear"</span>
          </div>
          <VoiceSearch
            onSearchResult={handleVoiceSearchResult}
            onClearResult={handleResetFilters}
          />
        </div>
      </div>

      {voiceNotice && (
        <div style={{
          backgroundColor: 'rgba(34, 197, 94, 0.1)',
          color: 'var(--primary)',
          padding: '0.75rem 1rem',
          borderRadius: 'var(--radius-sm)',
          marginBottom: '1.5rem',
          fontWeight: 500,
          textAlign: 'center',
          borderLeft: '4px solid var(--accent)'
        }}>
          🎤 {voiceNotice}
        </div>
      )}

      {/* Main Grid: Filters + Cards */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '2.5rem', alignItems: 'flex-start' }}>
        {/* Filter Sidebar */}
        <aside className="glass" style={{
          flex: '1 1 260px',
          padding: '2rem',
          borderRadius: 'var(--radius-lg)',
          boxShadow: 'var(--shadow-sm)',
          position: 'sticky',
          top: '100px',
          border: '1px solid rgba(10, 77, 51, 0.05)'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <h3 style={{ fontSize: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Filter size={18} />
              {t('filterTitle')}
            </h3>
            <button
              onClick={handleResetFilters}
              style={{ border: 'none', background: 'transparent', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.25rem', color: 'var(--text-muted)', fontSize: '0.85rem' }}
            >
              <RotateCcw size={14} /> Reset
            </button>
          </div>

          {/* Text Search inside sidebar */}
          <div className="form-group" style={{ position: 'relative' }}>
            <label>{t('searchPlaceholder')}</label>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="form-input"
              style={{ paddingLeft: '2.25rem' }}
            />
            <Search size={16} style={{ position: 'absolute', left: '10px', top: '38px', color: 'var(--text-muted)' }} />
          </div>

          {/* Category Filter */}
          <div className="form-group">
            <label>{t('filterCategory')}</label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="form-input"
            >
              <option value="all">{t('all')}</option>
              <option value="plants-indoor">{t('indoorPlants')}</option>
              <option value="plants-outdoor">{t('outdoorPlants')}</option>
              <option value="seeds">{t('seeds')}</option>
              <option value="nursery">{t('nurseryCare')}</option>
            </select>
          </div>

          {/* Price Range Filter */}
          <div className="form-group">
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
              <label>{t('filterPrice')}</label>
              <span style={{ fontWeight: 600, color: 'var(--primary)', fontSize: '0.9rem' }}>${maxPrice}</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              step="5"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              style={{ width: '100%', accentColor: 'var(--primary)' }}
            />
          </div>

          {/* Difficulty Filter */}
          <div className="form-group">
            <label>{t('difficulty')}</label>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {['all', 'Easy', 'Medium', 'Hard'].map((diff) => (
                <label key={diff} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', fontSize: '0.9rem' }}>
                  <input
                    type="radio"
                    name="difficulty"
                    value={diff}
                    checked={selectedDifficulty === diff}
                    onChange={(e) => setSelectedDifficulty(e.target.value)}
                    style={{ accentColor: 'var(--primary)' }}
                  />
                  {diff === 'all' ? 'All Levels' : diff}
                </label>
              ))}
            </div>
          </div>
        </aside>

        {/* Products Grid list */}
        <main style={{ flex: '3 1 600px' }}>
          {filteredProducts.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '4rem 2rem' }}>
              <HelpCircle size={48} style={{ color: 'var(--text-muted)', marginBottom: '1rem' }} />
              <h3>No products found.</h3>
              <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem' }}>Try clearing filters or speaking a different keyword.</p>
              <button className="btn btn-primary" onClick={handleResetFilters} style={{ marginTop: '1.5rem' }}>Clear Filters</button>
            </div>
          ) : (
            <div>
              <div style={{ marginBottom: '1.5rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                Showing <b>{filteredProducts.length}</b> products
              </div>
              <div className="plant-grid">
                {filteredProducts.map(prod => (
                  <div key={prod.id} className="plant-card" style={{ display: 'flex', flexDirection: 'column' }}>
                    <div style={{ overflow: 'hidden', position: 'relative' }}>
                      <img
                        src={prod.image}
                        alt={prod.name}
                        style={{ width: '100%', height: '220px', objectFit: 'cover' }}
                      />
                      {prod.difficulty !== 'N/A' && (
                        <span style={{
                          position: 'absolute',
                          top: '12px',
                          right: '12px',
                          backgroundColor: 'rgba(255, 255, 255, 0.9)',
                          color: prod.difficulty === 'Easy' ? '#15803d' : prod.difficulty === 'Medium' ? '#b45309' : '#b91c1c',
                          fontSize: '0.75rem',
                          fontWeight: 700,
                          padding: '4px 8px',
                          borderRadius: '8px',
                          boxShadow: 'var(--shadow-sm)'
                        }}>
                          {prod.difficulty}
                        </span>
                      )}
                    </div>

                    <div style={{ padding: '1.5rem', flexGrow: 1, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                      <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-muted)' }}>
                        {prod.category.replace('plants-', '')}
                      </span>
                      <a href={`/product/${prod.id}`}>
                        <h3 style={{ fontSize: '1.1rem', color: 'var(--text-primary)', minHeight: '2.5rem' }}>{prod.name}</h3>
                      </a>
                      
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: '#fbbf24' }}>
                        <Star size={14} fill="#fbbf24" stroke="none" />
                        <span style={{ fontSize: '0.8rem', color: 'var(--text-primary)', fontWeight: 600 }}>{prod.rating}</span>
                      </div>

                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '1rem' }}>
                        <span style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--primary)' }}>${prod.price.toFixed(2)}</span>
                        <button
                          onClick={() => addToCart(prod)}
                          className="btn btn-primary"
                          style={{ padding: '0.5rem 1rem', borderRadius: 'var(--radius-sm)', fontSize: '0.8rem' }}
                        >
                          {t('addToCart')}
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default Shop;
