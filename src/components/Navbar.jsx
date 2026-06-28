import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Leaf, ShoppingCart, User, Globe, LogOut, Grid, Info, Home as HomeIcon } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const Navbar = ({ onSearchQuery }) => {
  const { lang, setLang, t } = useLanguage();
  const { user, logout } = useAuth();
  const { getCartCount } = useCart();
  const navigate = useNavigate();
  
  const [searchInput, setSearchInput] = useState('');
  const [showLanguageDropdown, setShowLanguageDropdown] = useState(false);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchInput.trim()) {
      navigate(`/shop?q=${encodeURIComponent(searchInput.trim())}`);
    } else {
      navigate('/shop');
    }
  };

  const handleLangChange = (selectedLang) => {
    setLang(selectedLang);
    setShowLanguageDropdown(false);
  };

  return (
    <nav className="glass" style={{
      position: 'sticky',
      top: 0,
      zIndex: 100,
      padding: '1rem 2rem',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      boxShadow: 'var(--shadow-sm)',
      margin: '0 0 1.5rem 0'
    }}>
      {/* Brand Logo */}
      <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 800, fontSize: '1.5rem', color: 'var(--primary)', fontFamily: 'var(--font-display)' }}>
        <Leaf size={28} className="animate-float" style={{ color: 'var(--accent)' }} />
        <span>Plant<span style={{ color: 'var(--accent)' }}>Haven</span></span>
      </Link>

      {/* Nav Links */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', fontWeight: 600, fontSize: '0.95rem', color: 'var(--text-primary)' }}>
          <HomeIcon size={16} />
          {t('home')}
        </Link>
        <Link to="/shop" style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', fontWeight: 600, fontSize: '0.95rem', color: 'var(--text-primary)' }}>
          <Grid size={16} />
          {t('shop')}
        </Link>
        <Link to="/about" style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', fontWeight: 600, fontSize: '0.95rem', color: 'var(--text-primary)' }}>
          <Info size={16} />
          {t('about')}
        </Link>
        {user?.role === 'admin' && (
          <Link to="/admin" style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', fontWeight: 700, fontSize: '0.95rem', color: 'var(--accent-dark)' }}>
            🛡️ {t('dashboard')}
          </Link>
        )}
      </div>

      {/* Search and User Actions */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
        {/* Search Bar */}
        <form onSubmit={handleSearchSubmit} style={{ display: 'flex', alignItems: 'center', position: 'relative' }}>
          <input
            type="text"
            placeholder={t('searchPlaceholder')}
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            className="form-input"
            style={{
              padding: '0.5rem 2.5rem 0.5rem 1rem',
              borderRadius: 'var(--radius-xl)',
              fontSize: '0.875rem',
              width: '240px',
              border: '1px solid rgba(10, 77, 51, 0.2)'
            }}
          />
          <button type="submit" style={{ display: 'none' }} />
        </form>

        {/* Language Selector */}
        <div style={{ position: 'relative' }}>
          <button
            onClick={() => setShowLanguageDropdown(!showLanguageDropdown)}
            className="btn-icon"
            style={{ width: '38px', height: '38px' }}
            title="Switch Language"
          >
            <Globe size={18} />
          </button>
          
          {showLanguageDropdown && (
            <div className="glass" style={{
              position: 'absolute',
              top: '120%',
              right: 0,
              borderRadius: 'var(--radius-sm)',
              boxShadow: 'var(--shadow-md)',
              padding: '0.5rem 0',
              minWidth: '120px',
              display: 'flex',
              flexDirection: 'column'
            }}>
              <button onClick={() => handleLangChange('en')} style={{ padding: '0.5rem 1rem', border: 'none', background: 'transparent', textAlign: 'left', cursor: 'pointer', fontWeight: lang === 'en' ? 'bold' : 'normal', color: 'var(--text-primary)' }}>English</button>
              <button onClick={() => handleLangChange('es')} style={{ padding: '0.5rem 1rem', border: 'none', background: 'transparent', textAlign: 'left', cursor: 'pointer', fontWeight: lang === 'es' ? 'bold' : 'normal', color: 'var(--text-primary)' }}>Español</button>
              <button onClick={() => handleLangChange('fr')} style={{ padding: '0.5rem 1rem', border: 'none', background: 'transparent', textAlign: 'left', cursor: 'pointer', fontWeight: lang === 'fr' ? 'bold' : 'normal', color: 'var(--text-primary)' }}>Français</button>
            </div>
          )}
        </div>

        {/* Cart Link */}
        <Link to="/cart" style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
          <button className="btn-icon" style={{ width: '38px', height: '38px' }}>
            <ShoppingCart size={18} />
          </button>
          {getCartCount() > 0 && (
            <span style={{
              position: 'absolute',
              top: '-4px',
              right: '-4px',
              backgroundColor: 'var(--accent)',
              color: '#fff',
              fontSize: '0.75rem',
              fontWeight: 'bold',
              borderRadius: '50%',
              padding: '2px 6px',
              border: '2px solid var(--bg-card)'
            }}>
              {getCartCount()}
            </span>
          )}
        </Link>

        {/* Auth status / Controls */}
        {user ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
              <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-primary)' }}>{user.name}</span>
              <span style={{ fontSize: '0.7rem', color: 'var(--accent-dark)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>{user.role}</span>
            </div>
            <button
              onClick={() => { logout(); navigate('/'); }}
              className="btn-icon"
              style={{ width: '38px', height: '38px', backgroundColor: 'rgba(239, 68, 68, 0.1)', color: '#ef4444' }}
              title="Logout"
            >
              <LogOut size={18} />
            </button>
          </div>
        ) : (
          <Link to="/auth">
            <button className="btn btn-primary" style={{ padding: '0.5rem 1.25rem', borderRadius: 'var(--radius-xl)' }}>
              <User size={16} />
              <span>{t('login')}</span>
            </button>
          </Link>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
