import React, { createContext, useState, useContext, useEffect } from 'react';
import { initialProducts } from '../data/products';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([]);

  // Initialize from LocalStorage
  useEffect(() => {
    const storedUser = localStorage.getItem('ph_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }

    // Load Products
    const storedProducts = localStorage.getItem('ph_products');
    if (storedProducts) {
      setProducts(JSON.parse(storedProducts));
    } else {
      localStorage.setItem('ph_products', JSON.stringify(initialProducts));
      setProducts(initialProducts);
    }

    // Load Orders
    const storedOrders = localStorage.getItem('ph_orders');
    if (storedOrders) {
      setOrders(JSON.parse(storedOrders));
    } else {
      // Mock initial orders
      const mockOrders = [
        {
          id: 'PH-9821',
          customer: 'Sarah Connor',
          email: 'sarah@sky.net',
          items: [{ name: 'Swiss Cheese Plant (Monstera)', quantity: 2, price: 29.99 }],
          total: 59.98,
          status: 'Shipped',
          date: '2026-06-25'
        },
        {
          id: 'PH-3129',
          customer: 'Bruce Wayne',
          email: 'bruce@wayne.corp',
          items: [{ name: 'Organic Lavender Seeds', quantity: 5, price: 4.99 }, { name: 'Bonsai Starter Set', quantity: 1, price: 45.00 }],
          total: 69.95,
          status: 'Processing',
          date: '2026-06-27'
        }
      ];
      localStorage.setItem('ph_orders', JSON.stringify(mockOrders));
      setOrders(mockOrders);
    }
  }, []);

  const login = (email, password) => {
    // Check Admin credentials
    if (email === 'admin@planthaven.com' && password === 'admin123') {
      const adminUser = { email, name: 'Admin TreeLord', role: 'admin' };
      setUser(adminUser);
      localStorage.setItem('ph_user', JSON.stringify(adminUser));
      return { success: true, user: adminUser };
    }

    // Check custom registered users
    const registeredUsers = JSON.parse(localStorage.getItem('ph_registered_users') || '[]');
    const matchedUser = registeredUsers.find(u => u.email === email && u.password === password);
    
    if (matchedUser) {
      const regularUser = { email: matchedUser.email, name: matchedUser.name, role: 'user' };
      setUser(regularUser);
      localStorage.setItem('ph_user', JSON.stringify(regularUser));
      return { success: true, user: regularUser };
    }

    return { success: false, message: 'Invalid credentials. Use admin@planthaven.com / admin123' };
  };

  const register = (name, email, password) => {
    const registeredUsers = JSON.parse(localStorage.getItem('ph_registered_users') || '[]');
    
    if (registeredUsers.some(u => u.email === email) || email === 'admin@planthaven.com') {
      return { success: false, message: 'Email already registered.' };
    }

    const newUser = { name, email, password };
    registeredUsers.push(newUser);
    localStorage.setItem('ph_registered_users', JSON.stringify(registeredUsers));

    // Auto-login after registration
    const loggedUser = { email, name, role: 'user' };
    setUser(loggedUser);
    localStorage.setItem('ph_user', JSON.stringify(loggedUser));
    return { success: true, user: loggedUser };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('ph_user');
  };

  const placeOrder = (orderDetails) => {
    const newOrder = {
      id: `PH-${Math.floor(1000 + Math.random() * 9000)}`,
      customer: orderDetails.fullName,
      email: orderDetails.email,
      items: orderDetails.items,
      total: orderDetails.total,
      status: 'Pending',
      date: new Date().toISOString().split('T')[0]
    };

    const updatedOrders = [newOrder, ...orders];
    setOrders(updatedOrders);
    localStorage.setItem('ph_orders', JSON.stringify(updatedOrders));
    return newOrder.id;
  };

  const updateOrderStatus = (orderId, newStatus) => {
    const updatedOrders = orders.map(o => {
      if (o.id === orderId) {
        return { ...o, status: newStatus };
      }
      return o;
    });
    setOrders(updatedOrders);
    localStorage.setItem('ph_orders', JSON.stringify(updatedOrders));
  };

  const addProduct = (newProduct) => {
    const productItem = {
      ...newProduct,
      id: `p${Date.now()}`,
      rating: 5.0
    };
    const updatedProducts = [productItem, ...products];
    setProducts(updatedProducts);
    localStorage.setItem('ph_products', JSON.stringify(updatedProducts));
  };

  const deleteProduct = (prodId) => {
    const updatedProducts = products.filter(p => p.id !== prodId);
    setProducts(updatedProducts);
    localStorage.setItem('ph_products', JSON.stringify(updatedProducts));
  };

  return (
    <AuthContext.Provider value={{
      user,
      orders,
      products,
      login,
      register,
      logout,
      placeOrder,
      updateOrderStatus,
      addProduct,
      deleteProduct
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);

