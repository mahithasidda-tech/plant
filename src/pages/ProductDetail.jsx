import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star, Sun, Droplet, ShieldAlert, Award, ChevronRight, CornerDownRight, Heart } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const ProductDetail = () => {
  const { id } = useParams();
  const { t } = useLanguage();
  const { addToCart } = useCart();
  const { products } = useAuth();
  
  const [product, setProduct] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [newReview, setNewReview] = useState({ name: '', rating: 5, comment: '' });
  const [reviewMsg, setReviewMsg] = useState('');

  // Find product by URL params
  useEffect(() => {
    if (products && products.length > 0) {
      const found = products.find(p => p.id === id);
      if (found) {
        setProduct(found);
        // Initialize mock reviews
        const storedReviews = localStorage.getItem(`reviews_${id}`);
        if (storedReviews) {
          setReviews(JSON.parse(storedReviews));
        } else {
          const mockReviews = [
            { name: 'Alice Smith', rating: 5, comment: 'Absolutely gorgeous plant. It has been 3 weeks and it is already growing new leaves!' },
            { name: 'Bob Johnson', rating: 4, comment: 'Packaging was amazing. The plant was a bit smaller than expected, but extremely healthy.' }
          ];
          localStorage.setItem(`reviews_${id}`, JSON.stringify(mockReviews));
          setReviews(mockReviews);
        }
      }
    }
  }, [id, products]);

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (!newReview.name || !newReview.comment) {
      alert('Please fill out all fields.');
      return;
    }

    const updated = [newReview, ...reviews];
    setReviews(updated);
    localStorage.setItem(`reviews_${id}`, JSON.stringify(updated));
    setNewReview({ name: '', rating: 5, comment: '' });
    setReviewMsg('Thank you! Your review has been added.');
    setTimeout(() => setReviewMsg(''), 4000);
  };

  if (!product) {
    return (
      <div style={{ textAlign: 'center', padding: '6rem 2rem' }}>
        <h2>Product Not Found</h2>
        <p style={{ margin: '1rem 0' }}>The product you are looking for might have been pruned from our catalog.</p>
        <Link to="/shop" className="btn btn-primary">Back to Shop</Link>
      </div>
    );
  }

  // Get similar products in the same category
  const similarProducts = (products || [])
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 3);

  return (
    <div className="fade-in" style={{ padding: '0 2rem', maxWidth: '1200px', margin: '0 auto' }}>
      {/* Breadcrumb */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '2rem' }}>
        <Link to="/">{t('home')}</Link>
        <ChevronRight size={14} />
        <Link to="/shop">{t('shop')}</Link>
        <ChevronRight size={14} />
        <span style={{ color: 'var(--primary)', fontWeight: 600 }}>{product.name}</span>
      </div>

      {/* Main product display */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4rem', marginBottom: '5rem' }}>
        {/* Gallery */}
        <div style={{ flex: '1 1 450px' }}>
          <img
            src={product.image}
            alt={product.name}
            style={{
              width: '100%',
              maxHeight: '500px',
              objectFit: 'cover',
              borderRadius: 'var(--radius-lg)',
              boxShadow: 'var(--shadow-lg)',
              border: '1px solid rgba(10, 77, 51, 0.05)'
            }}
          />
        </div>

        {/* Product Details Section */}
        <div style={{ flex: '1 1 450px', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <span style={{
            fontSize: '0.75rem',
            textTransform: 'uppercase',
            fontWeight: 700,
            color: 'var(--accent-dark)',
            letterSpacing: '1px'
          }}>
            {product.category.replace('plants-', '')}
          </span>
          <h1 style={{ fontSize: '2.5rem', fontFamily: 'var(--font-display)', color: 'var(--primary)' }}>{product.name}</h1>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: '#fbbf24' }}>
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={18} fill={i < Math.floor(product.rating) ? '#fbbf24' : 'none'} stroke={i < Math.floor(product.rating) ? 'none' : '#fbbf24'} />
              ))}
            </div>
            <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>({reviews.length} Customer Reviews)</span>
          </div>

          <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--primary-light)' }}>
            ${product.price.toFixed(2)}
          </div>

          <p style={{ color: 'var(--text-muted)', lineHeight: '1.6', fontSize: '1rem' }}>
            {product.description}
          </p>

          {/* Action Row */}
          <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
            <button
              onClick={() => addToCart(product)}
              className="btn btn-primary"
              style={{ flexGrow: 1, padding: '1rem' }}
            >
              {t('addToCart')}
            </button>
            <button className="btn-icon" style={{ width: '54px', height: '54px', border: '1px solid rgba(10, 77, 51, 0.15)' }}>
              <Heart size={20} />
            </button>
          </div>

          {/* Plant Care Scorecard */}
          {product.category.startsWith('plants') && (
            <div className="glass" style={{
              marginTop: '1.5rem',
              padding: '1.5rem',
              borderRadius: 'var(--radius-md)',
              border: '1px solid rgba(10, 77, 51, 0.1)',
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '1rem',
              textAlign: 'center'
            }}>
              <div>
                <Sun size={20} style={{ color: '#ea580c', marginBottom: '0.25rem' }} />
                <h5 style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-muted)' }}>{t('sunlight')}</h5>
                <p style={{ fontSize: '0.9rem', fontWeight: 600 }}>{product.sunlight}</p>
              </div>
              <div>
                <Droplet size={20} style={{ color: '#0284c7', marginBottom: '0.25rem' }} />
                <h5 style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-muted)' }}>{t('water')}</h5>
                <p style={{ fontSize: '0.9rem', fontWeight: 600 }}>{product.water}</p>
              </div>
              <div>
                <Award size={20} style={{ color: 'var(--primary)', marginBottom: '0.25rem' }} />
                <h5 style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-muted)' }}>{t('difficulty')}</h5>
                <p style={{ fontSize: '0.9rem', fontWeight: 600 }}>{product.difficulty}</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Reviews and Write Review */}
      <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '4rem', padding: '4rem 0', borderTop: '1px solid rgba(10, 77, 51, 0.1)' }}>
        {/* Reviews List */}
        <div>
          <h2 style={{ fontSize: '1.75rem', fontFamily: 'var(--font-display)', marginBottom: '2rem' }}>Customer Reviews</h2>
          {reviews.length === 0 ? (
            <p style={{ color: 'var(--text-muted)' }}>No reviews yet. Be the first to share your experience!</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {reviews.map((rev, idx) => (
                <div key={idx} style={{ borderBottom: '1px solid rgba(10, 77, 51, 0.05)', paddingBottom: '1rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                    <h4 style={{ fontSize: '1rem' }}>{rev.name}</h4>
                    <div style={{ display: 'flex', color: '#fbbf24', gap: '0.1rem' }}>
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={14} fill={i < rev.rating ? '#fbbf24' : 'none'} stroke="none" />
                      ))}
                    </div>
                  </div>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: '1.5' }}>{rev.comment}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Add Review Form */}
        <div className="glass" style={{ padding: '2rem', borderRadius: 'var(--radius-lg)', border: '1px solid rgba(10, 77, 51, 0.08)' }}>
          <h3 style={{ fontSize: '1.5rem', fontFamily: 'var(--font-display)', marginBottom: '1.5rem' }}>Write a Review</h3>
          {reviewMsg && (
            <div style={{ backgroundColor: 'rgba(34, 197, 94, 0.1)', color: 'var(--primary)', padding: '0.75rem', borderRadius: 'var(--radius-sm)', marginBottom: '1rem', fontSize: '0.85rem', fontWeight: 600 }}>
              {reviewMsg}
            </div>
          )}
          <form onSubmit={handleReviewSubmit}>
            <div className="form-group">
              <label>Your Name</label>
              <input
                type="text"
                required
                value={newReview.name}
                onChange={(e) => setNewReview({ ...newReview, name: e.target.value })}
                className="form-input"
              />
            </div>
            
            <div className="form-group">
              <label>Rating</label>
              <select
                value={newReview.rating}
                onChange={(e) => setNewReview({ ...newReview, rating: Number(e.target.value) })}
                className="form-input"
              >
                <option value="5">5 Stars (Excellent)</option>
                <option value="4">4 Stars (Good)</option>
                <option value="3">3 Stars (Average)</option>
                <option value="2">2 Stars (Poor)</option>
                <option value="1">1 Star (Terrible)</option>
              </select>
            </div>

            <div className="form-group">
              <label>Comments</label>
              <textarea
                required
                rows="4"
                value={newReview.comment}
                onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
                className="form-input"
                style={{ resize: 'none' }}
              />
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '0.75rem' }}>
              Submit Review
            </button>
          </form>
        </div>
      </section>

      {/* Related Products */}
      {similarProducts.length > 0 && (
        <section style={{ padding: '4rem 0', borderTop: '1px solid rgba(10, 77, 51, 0.1)' }}>
          <h2 style={{ fontSize: '1.75rem', fontFamily: 'var(--font-display)', marginBottom: '2rem' }}>{t('similarProducts')}</h2>
          <div className="plant-grid">
            {similarProducts.map(prod => (
              <div key={prod.id} className="plant-card" style={{ display: 'flex', flexDirection: 'column' }}>
                <Link to={`/product/${prod.id}`}>
                  <img src={prod.image} alt={prod.name} style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
                </Link>
                <div style={{ padding: '1rem', flexGrow: 1, display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                  <Link to={`/product/${prod.id}`}>
                    <h3 style={{ fontSize: '1rem', color: 'var(--text-primary)' }}>{prod.name}</h3>
                  </Link>
                  <span style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--primary)', marginTop: '0.5rem' }}>${prod.price.toFixed(2)}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default ProductDetail;
