import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { Trash2, PlusCircle, LayoutDashboard, ClipboardList, PackagePlus, DollarSign, Package } from 'lucide-react';

const AdminDashboard = () => {
  const { user, orders, products, updateOrderStatus, addProduct, deleteProduct } = useAuth();
  const { t } = useLanguage();

  const [activeTab, setActiveTab] = useState('orders'); // orders, products, add
  const [newProduct, setNewProduct] = useState({
    name: '',
    price: '',
    category: 'plants-indoor',
    image: '',
    description: '',
    difficulty: 'Easy',
    sunlight: 'Bright indirect',
    water: 'Weekly',
    size: 'Medium'
  });
  const [successMsg, setSuccessMsg] = useState('');

  // Safeguard if guest or user tries to visit
  if (!user || user.role !== 'admin') {
    return (
      <div style={{ textAlign: 'center', padding: '6rem 2rem' }}>
        <h2 style={{ color: '#ef4444' }}>Unauthorized Access</h2>
        <p style={{ margin: '1rem 0' }}>You do not have administrative privileges to access this area.</p>
        <a href="/" className="btn btn-primary">Return Home</a>
      </div>
    );
  }

  // Analytics
  const totalRevenue = orders.reduce((acc, o) => acc + o.total, 0);
  const totalOrdersCount = orders.length;
  const activeInventoryCount = products.length;

  const handleAddSubmit = (e) => {
    e.preventDefault();
    if (!newProduct.name || !newProduct.price || !newProduct.image || !newProduct.description) {
      alert('Please fill out all fields.');
      return;
    }

    const priceNum = parseFloat(newProduct.price);
    if (isNaN(priceNum) || priceNum <= 0) {
      alert('Please enter a valid price.');
      return;
    }

    addProduct({
      ...newProduct,
      price: priceNum
    });

    setSuccessMsg('Product added successfully!');
    setNewProduct({
      name: '',
      price: '',
      category: 'plants-indoor',
      image: '',
      description: '',
      difficulty: 'Easy',
      sunlight: 'Bright indirect',
      water: 'Weekly',
      size: 'Medium'
    });

    setTimeout(() => {
      setSuccessMsg('');
      setActiveTab('products');
    }, 1500);
  };

  return (
    <div className="fade-in" style={{ padding: '0 2rem', maxWidth: '1200px', margin: '0 auto', minHeight: '80vh' }}>
      <h1 style={{ fontSize: '2.5rem', fontFamily: 'var(--font-display)', marginBottom: '2rem' }}>🛡️ {t('adminPanel')}</h1>

      {/* Analytics Dashboard Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
        gap: '1.5rem',
        marginBottom: '3rem'
      }}>
        {/* Revenue */}
        <div className="glass" style={{ padding: '1.5rem 2rem', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', gap: '1.5rem', border: '1px solid rgba(10, 77, 51, 0.05)' }}>
          <div style={{ padding: '0.75rem', backgroundColor: 'rgba(34, 197, 94, 0.1)', color: 'var(--accent-dark)', borderRadius: '50%' }}>
            <DollarSign size={24} />
          </div>
          <div>
            <h5 style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>{t('revenue')}</h5>
            <span style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--primary)' }}>${totalRevenue.toFixed(2)}</span>
          </div>
        </div>

        {/* Orders */}
        <div className="glass" style={{ padding: '1.5rem 2rem', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', gap: '1.5rem', border: '1px solid rgba(10, 77, 51, 0.05)' }}>
          <div style={{ padding: '0.75rem', backgroundColor: 'rgba(10, 77, 51, 0.08)', color: 'var(--primary)', borderRadius: '50%' }}>
            <ClipboardList size={24} />
          </div>
          <div>
            <h5 style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>{t('totalOrders')}</h5>
            <span style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--primary)' }}>{totalOrdersCount}</span>
          </div>
        </div>

        {/* Inventory */}
        <div className="glass" style={{ padding: '1.5rem 2rem', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', gap: '1.5rem', border: '1px solid rgba(10, 77, 51, 0.05)' }}>
          <div style={{ padding: '0.75rem', backgroundColor: 'rgba(34, 197, 94, 0.1)', color: 'var(--accent-dark)', borderRadius: '50%' }}>
            <Package size={24} />
          </div>
          <div>
            <h5 style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>{t('activeInventory')}</h5>
            <span style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--primary)' }}>{activeInventoryCount}</span>
          </div>
        </div>
      </div>

      {/* Tabs Layout */}
      <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
        {/* Sidebar Tabs selectors */}
        <aside style={{ flex: '1 1 200px', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <button
            onClick={() => setActiveTab('orders')}
            className="btn"
            style={{
              justifyContent: 'flex-start',
              backgroundColor: activeTab === 'orders' ? 'var(--primary)' : 'transparent',
              color: activeTab === 'orders' ? '#fff' : 'var(--text-primary)',
              border: activeTab === 'orders' ? 'none' : '1px solid rgba(10, 77, 51, 0.1)'
            }}
          >
            <ClipboardList size={18} />
            <span>Manage Orders</span>
          </button>
          
          <button
            onClick={() => setActiveTab('products')}
            className="btn"
            style={{
              justifyContent: 'flex-start',
              backgroundColor: activeTab === 'products' ? 'var(--primary)' : 'transparent',
              color: activeTab === 'products' ? '#fff' : 'var(--text-primary)',
              border: activeTab === 'products' ? 'none' : '1px solid rgba(10, 77, 51, 0.1)'
            }}
          >
            <Package size={18} />
            <span>Catalog Manager</span>
          </button>

          <button
            onClick={() => setActiveTab('add')}
            className="btn"
            style={{
              justifyContent: 'flex-start',
              backgroundColor: activeTab === 'add' ? 'var(--primary)' : 'transparent',
              color: activeTab === 'add' ? '#fff' : 'var(--text-primary)',
              border: activeTab === 'add' ? 'none' : '1px solid rgba(10, 77, 51, 0.1)'
            }}
          >
            <PlusCircle size={18} />
            <span>{t('addProduct')}</span>
          </button>
        </aside>

        {/* Content Panels */}
        <main style={{ flex: '4 1 600px' }} className="glass" style={{ padding: '2.5rem', borderRadius: 'var(--radius-lg)', border: '1px solid rgba(10, 77, 51, 0.08)', flex: 3 }}>
          
          {/* TAB 1: ORDERS LIST */}
          {activeTab === 'orders' && (
            <div>
              <h2 style={{ fontSize: '1.5rem', fontFamily: 'var(--font-display)', marginBottom: '1.5rem' }}>{t('recentOrders')}</h2>
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem', textAlign: 'left' }}>
                  <thead>
                    <tr style={{ borderBottom: '2px solid rgba(10, 77, 51, 0.1)', color: 'var(--text-muted)', fontWeight: 600 }}>
                      <th style={{ padding: '0.75rem' }}>{t('orderId')}</th>
                      <th style={{ padding: '0.75rem' }}>{t('customer')}</th>
                      <th style={{ padding: '0.75rem' }}>{t('items')}</th>
                      <th style={{ padding: '0.75rem' }}>{t('total')}</th>
                      <th style={{ padding: '0.75rem' }}>{t('status')}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map((o) => (
                      <tr key={o.id} style={{ borderBottom: '1px solid rgba(10, 77, 51, 0.05)' }}>
                        <td style={{ padding: '1rem 0.75rem', fontWeight: 'bold' }}>{o.id}</td>
                        <td style={{ padding: '1rem 0.75rem' }}>
                          <div>{o.customer}</div>
                          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{o.email}</div>
                        </td>
                        <td style={{ padding: '1rem 0.75rem' }}>
                          {o.items.map((it, idx) => (
                            <div key={idx}>{it.name} (x{it.quantity})</div>
                          ))}
                        </td>
                        <td style={{ padding: '1rem 0.75rem', fontWeight: 600 }}>${o.total.toFixed(2)}</td>
                        <td style={{ padding: '1rem 0.75rem' }}>
                          <select
                            value={o.status}
                            onChange={(e) => updateOrderStatus(o.id, e.target.value)}
                            style={{
                              padding: '4px 8px',
                              borderRadius: '4px',
                              fontSize: '0.8rem',
                              fontWeight: 600,
                              backgroundColor: o.status === 'Shipped' ? '#dcfce7' : o.status === 'Processing' ? '#fef3c7' : '#fee2e2',
                              color: o.status === 'Shipped' ? '#15803d' : o.status === 'Processing' ? '#b45309' : '#b91c1c',
                              border: 'none',
                              cursor: 'pointer'
                            }}
                          >
                            <option value="Pending">{t('pending')}</option>
                            <option value="Processing">{t('processing')}</option>
                            <option value="Shipped">{t('shipped')}</option>
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 2: CATALOG LIST */}
          {activeTab === 'products' && (
            <div>
              <h2 style={{ fontSize: '1.5rem', fontFamily: 'var(--font-display)', marginBottom: '1.5rem' }}>Product Catalog</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {products.map((prod) => (
                  <div key={prod.id} style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', borderBottom: '1px solid rgba(10, 77, 51, 0.05)', paddingBottom: '1rem' }}>
                    <img src={prod.image} alt={prod.name} style={{ width: '50px', height: '50px', objectFit: 'cover', borderRadius: '4px' }} />
                    <div style={{ flexGrow: 1 }}>
                      <h4 style={{ fontSize: '0.95rem' }}>{prod.name}</h4>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{prod.category.replace('plants-', '')}</span>
                    </div>
                    <span style={{ fontWeight: 'bold' }}>${prod.price.toFixed(2)}</span>
                    <button
                      onClick={() => deleteProduct(prod.id)}
                      style={{ border: 'none', background: 'transparent', color: '#ef4444', cursor: 'pointer', padding: '0.5rem' }}
                      title="Delete Product"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: ADD PRODUCT FORM */}
          {activeTab === 'add' && (
            <div>
              <h2 style={{ fontSize: '1.5rem', fontFamily: 'var(--font-display)', marginBottom: '1.5rem' }}>{t('addProduct')}</h2>
              {successMsg && (
                <div style={{ backgroundColor: 'rgba(34, 197, 94, 0.1)', color: 'var(--primary)', padding: '0.75rem', borderRadius: 'var(--radius-sm)', marginBottom: '1rem', fontWeight: 600 }}>
                  {successMsg}
                </div>
              )}
              <form onSubmit={handleAddSubmit}>
                <div className="form-group">
                  <label>{t('productName')}</label>
                  <input
                    type="text"
                    required
                    className="form-input"
                    value={newProduct.name}
                    onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                  />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                  <div className="form-group">
                    <label>{t('price')}</label>
                    <input
                      type="number"
                      required
                      step="0.01"
                      className="form-input"
                      value={newProduct.price}
                      onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label>{t('category')}</label>
                    <select
                      className="form-input"
                      value={newProduct.category}
                      onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })}
                    >
                      <option value="plants-indoor">{t('indoorPlants')}</option>
                      <option value="plants-outdoor">{t('outdoorPlants')}</option>
                      <option value="seeds">{t('seeds')}</option>
                      <option value="nursery">{t('nurseryCare')}</option>
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label>{t('image')}</label>
                  <input
                    type="url"
                    required
                    placeholder="https://example.com/plant.jpg"
                    className="form-input"
                    value={newProduct.image}
                    onChange={(e) => setNewProduct({ ...newProduct, image: e.target.value })}
                  />
                </div>

                <div className="form-group">
                  <label>{t('description')}</label>
                  <textarea
                    required
                    rows="3"
                    className="form-input"
                    value={newProduct.description}
                    onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
                    style={{ resize: 'none' }}
                  />
                </div>

                {newProduct.category.startsWith('plants') && (
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem', marginTop: '1rem', border: '1px dashed rgba(10, 77, 51, 0.15)', padding: '1rem', borderRadius: 'var(--radius-sm)' }}>
                    <div className="form-group" style={{ marginBottom: 0 }}>
                      <label>{t('difficulty')}</label>
                      <select value={newProduct.difficulty} onChange={(e) => setNewProduct({ ...newProduct, difficulty: e.target.value })} className="form-input" style={{ fontSize: '0.8rem', padding: '0.5rem' }}>
                        <option value="Easy">Easy</option>
                        <option value="Medium">Medium</option>
                        <option value="Hard">Hard</option>
                      </select>
                    </div>
                    <div className="form-group" style={{ marginBottom: 0 }}>
                      <label>{t('sunlight')}</label>
                      <input type="text" value={newProduct.sunlight} onChange={(e) => setNewProduct({ ...newProduct, sunlight: e.target.value })} className="form-input" style={{ fontSize: '0.8rem', padding: '0.5rem' }} />
                    </div>
                    <div className="form-group" style={{ marginBottom: 0 }}>
                      <label>{t('water')}</label>
                      <input type="text" value={newProduct.water} onChange={(e) => setNewProduct({ ...newProduct, water: e.target.value })} className="form-input" style={{ fontSize: '0.8rem', padding: '0.5rem' }} />
                    </div>
                  </div>
                )}

                <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '1rem', marginTop: '2rem' }}>
                  <span>{t('saveProduct')}</span>
                </button>
              </form>
            </div>
          )}

        </main>
      </div>
    </div>
  );
};

export default AdminDashboard;
