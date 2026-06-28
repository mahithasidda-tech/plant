import React from 'react';
import { Link } from 'react-router-dom';
import { Trash2, Plus, Minus, ArrowLeft, CreditCard } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useLanguage } from '../context/LanguageContext';

const Cart = () => {
  const { cartItems, updateQuantity, removeFromCart, getSubtotal } = useCart();
  const { t } = useLanguage();

  const subtotal = getSubtotal();
  const shipping = subtotal > 50 || subtotal === 0 ? 0 : 5.99;
  const total = subtotal + shipping;

  if (cartItems.length === 0) {
    return (
      <div className="fade-in" style={{ textAlign: 'center', padding: '6rem 2rem', minHeight: '60vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: '1.5rem' }}>
        <div style={{ fontSize: '4rem' }}>🧺</div>
        <h2 style={{ fontSize: '2rem', fontFamily: 'var(--font-display)' }}>{t('cartEmpty')}</h2>
        <Link to="/shop" className="btn btn-primary" style={{ padding: '0.85rem 2rem' }}>
          <ArrowLeft size={16} />
          <span>{t('shopNow')}</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="fade-in" style={{ padding: '0 2rem', maxWidth: '1200px', margin: '0 auto', minHeight: '80vh' }}>
      <h1 style={{ fontSize: '2.5rem', fontFamily: 'var(--font-display)', marginBottom: '2rem' }}>{t('cartTitle')}</h1>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '3rem', alignItems: 'flex-start' }}>
        {/* Cart items list */}
        <div style={{ flex: '2 1 600px', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {cartItems.map((item) => (
            <div
              key={item.id}
              className="glass"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '1.5rem',
                padding: '1.5rem',
                borderRadius: 'var(--radius-md)',
                boxShadow: 'var(--shadow-sm)',
                border: '1px solid rgba(10, 77, 51, 0.05)',
                position: 'relative',
                flexWrap: 'wrap'
              }}
            >
              <img
                src={item.image}
                alt={item.name}
                style={{ width: '80px', height: '80px', objectFit: 'cover', borderRadius: 'var(--radius-sm)' }}
              />

              <div style={{ flexGrow: 1, minWidth: '150px' }}>
                <h3 style={{ fontSize: '1.1rem', color: 'var(--primary)', marginBottom: '0.25rem' }}>{item.name}</h3>
                <span style={{ fontSize: '0.8rem', textTransform: 'uppercase', color: 'var(--text-muted)' }}>
                  {item.category.replace('plants-', '')}
                </span>
              </div>

              {/* Quantity selectors */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', backgroundColor: 'var(--bg-cream)', padding: '0.25rem 0.75rem', borderRadius: 'var(--radius-md)' }}>
                <button
                  onClick={() => updateQuantity(item.id, -1)}
                  style={{ border: 'none', background: 'transparent', cursor: 'pointer', display: 'flex', alignItems: 'center', padding: '0.25rem' }}
                >
                  <Minus size={14} />
                </button>
                <span style={{ fontWeight: 600, fontSize: '0.95rem', minWidth: '20px', textAlign: 'center' }}>{item.quantity}</span>
                <button
                  onClick={() => updateQuantity(item.id, 1)}
                  style={{ border: 'none', background: 'transparent', cursor: 'pointer', display: 'flex', alignItems: 'center', padding: '0.25rem' }}
                >
                  <Plus size={14} />
                </button>
              </div>

              {/* Price calculations */}
              <div style={{ minWidth: '90px', textAlign: 'right' }}>
                <div style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                  ${(item.price * item.quantity).toFixed(2)}
                </div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                  ${item.price.toFixed(2)} each
                </div>
              </div>

              {/* Delete button */}
              <button
                onClick={() => removeFromCart(item.id)}
                style={{
                  border: 'none',
                  background: 'transparent',
                  cursor: 'pointer',
                  color: '#ef4444',
                  padding: '0.5rem',
                  display: 'flex',
                  alignItems: 'center'
                }}
                title="Remove item"
              >
                <Trash2 size={18} />
              </button>
            </div>
          ))}

          {/* Back to Shop Link */}
          <Link to="/shop" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', fontWeight: 600, color: 'var(--primary)', alignSelf: 'flex-start', marginTop: '1rem' }}>
            <ArrowLeft size={16} />
            <span>Continue Shopping</span>
          </Link>
        </div>

        {/* Order Summary sidebar */}
        <div className="glass" style={{
          flex: '1 1 320px',
          padding: '2.5rem 2rem',
          borderRadius: 'var(--radius-lg)',
          boxShadow: 'var(--shadow-sm)',
          border: '1px solid rgba(10, 77, 51, 0.05)',
          display: 'flex',
          flexDirection: 'column',
          gap: '1.5rem',
          position: 'sticky',
          top: '100px'
        }}>
          <h3 style={{ fontSize: '1.4rem', fontFamily: 'var(--font-display)', borderBottom: '1px solid rgba(10, 77, 51, 0.1)', paddingBottom: '0.75rem' }}>Order Summary</h3>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.95rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)' }}>
              <span>{t('subtotal')}</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)' }}>
              <span>Shipping</span>
              <span>{shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span>
            </div>
            {shipping > 0 && (
              <span style={{ fontSize: '0.75rem', color: 'var(--accent-dark)', fontStyle: 'italic' }}>
                🎉 Add ${(50 - subtotal).toFixed(2)} more for FREE shipping!
              </span>
            )}
            <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '1.2rem', color: 'var(--primary)', borderTop: '1px solid rgba(10, 77, 51, 0.1)', paddingTop: '1rem', marginTop: '0.5rem' }}>
              <span>{t('total')}</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>

          <Link to="/checkout" style={{ width: '100%' }}>
            <button className="btn btn-primary" style={{ width: '100%', padding: '1rem', display: 'flex', justifyContent: 'center', gap: '0.5rem' }}>
              <CreditCard size={18} />
              <span>{t('checkout')}</span>
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Cart;
