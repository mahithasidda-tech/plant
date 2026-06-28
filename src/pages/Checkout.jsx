import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ShieldCheck, Truck, CreditCard, ChevronRight, CheckCircle2, ArrowRight, ArrowLeft } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';

const Checkout = () => {
  const { cartItems, getSubtotal, clearCart } = useCart();
  const { placeOrder } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();

  // Stepped checkout states
  const [step, setStep] = useState(1); // 1: Shipping, 2: Payment, 3: Success
  const [shippingDetails, setShippingDetails] = useState({
    fullName: '',
    email: '',
    address: '',
    city: '',
    postalCode: ''
  });
  const [paymentDetails, setPaymentDetails] = useState({
    cardNumber: '',
    expiryDate: '',
    cvv: ''
  });
  const [placedOrderId, setPlacedOrderId] = useState('');

  const subtotal = getSubtotal();
  const shipping = subtotal > 50 ? 0 : 5.99;
  const total = subtotal + shipping;

  const handleShippingSubmit = (e) => {
    e.preventDefault();
    setStep(2);
  };

  const handlePaymentSubmit = (e) => {
    e.preventDefault();
    
    // Finalize order placing
    const orderData = {
      fullName: shippingDetails.fullName,
      email: shippingDetails.email,
      items: cartItems.map(item => ({ name: item.name, quantity: item.quantity, price: item.price })),
      total: total
    };
    
    const generatedId = placeOrder(orderData);
    setPlacedOrderId(generatedId);
    clearCart();
    setStep(3);
  };

  // If cart is empty and we are not in success step, redirect to shop
  if (cartItems.length === 0 && step !== 3) {
    return (
      <div style={{ textAlign: 'center', padding: '6rem 2rem' }}>
        <h2>No items in checkout.</h2>
        <Link to="/shop" className="btn btn-primary" style={{ marginTop: '1rem' }}>Back to Shop</Link>
      </div>
    );
  }

  return (
    <div className="fade-in" style={{ padding: '0 2rem', maxWidth: '800px', margin: '0 auto', minHeight: '80vh' }}>
      {/* Checkout Steps Header */}
      {step !== 3 && (
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '1rem',
          marginBottom: '3rem',
          fontSize: '0.95rem'
        }}>
          <span style={{ fontWeight: step === 1 ? '700' : '500', color: step === 1 ? 'var(--primary)' : 'var(--text-muted)' }}>
            1. {t('shippingAddress')}
          </span>
          <ChevronRight size={16} style={{ color: 'var(--text-muted)' }} />
          <span style={{ fontWeight: step === 2 ? '700' : '500', color: step === 2 ? 'var(--primary)' : 'var(--text-muted)' }}>
            2. {t('paymentInfo')}
          </span>
        </div>
      )}

      {/* Step 1: Shipping Address Form */}
      {step === 1 && (
        <div className="glass" style={{ padding: '2.5rem', borderRadius: 'var(--radius-lg)', border: '1px solid rgba(10, 77, 51, 0.08)' }}>
          <h2 style={{ fontSize: '1.75rem', fontFamily: 'var(--font-display)', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Truck size={24} style={{ color: 'var(--accent)' }} />
            {t('shippingAddress')}
          </h2>

          <form onSubmit={handleShippingSubmit}>
            <div className="form-group">
              <label>{t('fullName')}</label>
              <input
                type="text"
                required
                className="form-input"
                value={shippingDetails.fullName}
                onChange={(e) => setShippingDetails({ ...shippingDetails, fullName: e.target.value })}
              />
            </div>
            
            <div className="form-group">
              <label>{t('email')}</label>
              <input
                type="email"
                required
                className="form-input"
                value={shippingDetails.email}
                onChange={(e) => setShippingDetails({ ...shippingDetails, email: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label>{t('address')}</label>
              <input
                type="text"
                required
                className="form-input"
                value={shippingDetails.address}
                onChange={(e) => setShippingDetails({ ...shippingDetails, address: e.target.value })}
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
              <div className="form-group">
                <label>{t('city')}</label>
                <input
                  type="text"
                  required
                  className="form-input"
                  value={shippingDetails.city}
                  onChange={(e) => setShippingDetails({ ...shippingDetails, city: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label>{t('postalCode')}</label>
                <input
                  type="text"
                  required
                  className="form-input"
                  value={shippingDetails.postalCode}
                  onChange={(e) => setShippingDetails({ ...shippingDetails, postalCode: e.target.value })}
                />
              </div>
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '1rem', marginTop: '1rem' }}>
              <span>Continue to Payment</span>
              <ArrowRight size={18} />
            </button>
          </form>
        </div>
      )}

      {/* Step 2: Payment Mockup Form */}
      {step === 2 && (
        <div className="glass" style={{ padding: '2.5rem', borderRadius: 'var(--radius-lg)', border: '1px solid rgba(10, 77, 51, 0.08)' }}>
          <h2 style={{ fontSize: '1.75rem', fontFamily: 'var(--font-display)', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <CreditCard size={24} style={{ color: 'var(--accent)' }} />
            {t('paymentInfo')}
          </h2>

          <div style={{
            backgroundColor: 'rgba(10, 77, 51, 0.04)',
            border: '1px solid rgba(10, 77, 51, 0.1)',
            padding: '1rem',
            borderRadius: 'var(--radius-sm)',
            marginBottom: '2rem',
            fontSize: '0.85rem',
            color: 'var(--primary)',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem'
          }}>
            <ShieldCheck size={18} />
            <span>This is a secure mock demo sandbox payment. No actual funds are charged.</span>
          </div>

          <form onSubmit={handlePaymentSubmit}>
            <div className="form-group">
              <label>{t('cardNumber')}</label>
              <input
                type="text"
                required
                pattern="\d{16}"
                placeholder="4111 2222 3333 4444"
                maxLength="16"
                className="form-input"
                value={paymentDetails.cardNumber}
                onChange={(e) => setPaymentDetails({ ...paymentDetails, cardNumber: e.target.value.replace(/\D/g, '') })}
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
              <div className="form-group">
                <label>{t('expiryDate')}</label>
                <input
                  type="text"
                  required
                  placeholder="MM/YY"
                  maxLength="5"
                  className="form-input"
                  value={paymentDetails.expiryDate}
                  onChange={(e) => setPaymentDetails({ ...paymentDetails, expiryDate: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label>{t('cvv')}</label>
                <input
                  type="password"
                  required
                  pattern="\d{3}"
                  placeholder="***"
                  maxLength="3"
                  className="form-input"
                  value={paymentDetails.cvv}
                  onChange={(e) => setPaymentDetails({ ...paymentDetails, cvv: e.target.value.replace(/\D/g, '') })}
                />
              </div>
            </div>

            {/* Price review */}
            <div style={{ borderTop: '1px solid rgba(10, 77, 51, 0.1)', paddingTop: '1.25rem', margin: '1.5rem 0', display: 'flex', justifyContent: 'space-between', fontWeight: 'bold' }}>
              <span>Total Payment Amount:</span>
              <span style={{ color: 'var(--primary)' }}>${total.toFixed(2)}</span>
            </div>

            <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
              <button type="button" onClick={() => setStep(1)} className="btn btn-secondary" style={{ padding: '1rem' }}>
                <ArrowLeft size={18} />
                <span>Back</span>
              </button>
              
              <button type="submit" className="btn btn-primary" style={{ flexGrow: 1, padding: '1rem' }}>
                <span>Place Order (${total.toFixed(2)})</span>
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Step 3: Success Confirmation Screen */}
      {step === 3 && (
        <div className="glass fade-in" style={{
          padding: '4rem 2rem',
          borderRadius: 'var(--radius-lg)',
          border: '1px solid rgba(34, 197, 94, 0.2)',
          textAlign: 'center',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '1.5rem'
        }}>
          <CheckCircle2 size={72} style={{ color: 'var(--accent)', filter: 'drop-shadow(0 4px 10px rgba(34, 197, 94, 0.2))' }} />
          <h1 style={{ fontSize: '2.25rem', fontFamily: 'var(--font-display)', color: 'var(--primary)' }}>{t('orderSuccess')}</h1>
          
          <p style={{ color: 'var(--text-muted)', maxWidth: '500px', lineHeight: '1.6', fontSize: '1.05rem' }}>
            {t('orderSuccessMsg')}
            <b style={{ color: 'var(--primary)', display: 'block', fontSize: '1.25rem', margin: '0.5rem 0' }}>{placedOrderId}</b>
            We have also sent a mock confirmation summary to your email.
          </p>

          <div style={{
            margin: '1.5rem 0',
            backgroundColor: 'var(--bg-cream)',
            padding: '1.5rem 2rem',
            borderRadius: 'var(--radius-md)',
            textAlign: 'left',
            width: '100%',
            maxWidth: '450px'
          }}>
            <h4 style={{ marginBottom: '1rem', borderBottom: '1px solid rgba(10, 77, 51, 0.1)', paddingBottom: '0.5rem' }}>Delivery Details</h4>
            <div style={{ display: 'grid', gridTemplateRows: 'repeat(3, auto)', gap: '0.5rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
              <div>👤 <b>Recipient:</b> {shippingDetails.fullName}</div>
              <div>📍 <b>Address:</b> {shippingDetails.address}, {shippingDetails.city}, {shippingDetails.postalCode}</div>
              <div>🚚 <b>Shipping Class:</b> Botanical Express (3-5 days)</div>
            </div>
          </div>

          <Link to="/shop">
            <button className="btn btn-primary" style={{ padding: '0.85rem 2rem' }}>
              <span>Back to Shop</span>
              <ArrowRight size={16} />
            </button>
          </Link>
        </div>
      )}
    </div>
  );
};

export default Checkout;
