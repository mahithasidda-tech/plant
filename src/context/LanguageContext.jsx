import React, { createContext, useState, useContext } from 'react';

const LanguageContext = createContext();

const translations = {
  en: {
    // Nav
    home: 'Home',
    shop: 'Shop',
    about: 'About',
    dashboard: 'Dashboard',
    cart: 'Cart',
    login: 'Login',
    register: 'Register',
    signOut: 'Sign Out',
    adminPanel: 'Admin Panel',
    
    // Hero & Home
    heroTitle: 'Bring the Outdoors, Indoors.',
    heroSubtitle: 'Discover our premium curation of healthy plants, organic seeds, and expert nursery products delivered straight to your doorstep.',
    shopNow: 'Shop Now',
    learnMore: 'Learn More',
    categories: 'Explore Categories',
    indoorPlants: 'Indoor Plants',
    outdoorPlants: 'Outdoor Plants',
    seeds: 'Organic Seeds',
    nurseryCare: 'Nursery Care',
    featuredProducts: 'Featured Products',
    testimonials: 'What Our Plant Parents Say',
    
    // Shop & Product
    searchPlaceholder: 'Search plants, seeds, or tools...',
    voiceSearchActive: 'Listening... Say plant name or categories',
    voiceSearchError: 'Could not capture speech. Try again.',
    filterTitle: 'Filter Products',
    filterCategory: 'Category',
    filterPrice: 'Price Range',
    all: 'All',
    addToCart: 'Add to Cart',
    addedToCart: 'Added!',
    viewDetails: 'View Details',
    careGuide: 'Care Guide',
    sunlight: 'Sunlight',
    water: 'Water',
    difficulty: 'Difficulty',
    similarProducts: 'You May Also Like',
    
    // Cart & Checkout
    cartTitle: 'Your Green Cart',
    cartEmpty: 'Your cart is empty. Start planting!',
    checkout: 'Proceed to Checkout',
    subtotal: 'Subtotal',
    total: 'Total',
    shippingAddress: 'Shipping Address',
    fullName: 'Full Name',
    email: 'Email Address',
    address: 'Address',
    city: 'City',
    postalCode: 'Postal Code',
    paymentInfo: 'Payment Information',
    cardNumber: 'Card Number',
    expiryDate: 'Expiry Date',
    cvv: 'CVV',
    placeOrder: 'Place Order',
    orderSuccess: 'Order Placed Successfully!',
    orderSuccessMsg: 'Thank you for your order. We are preparing your plants with love and care. Your order number is: ',
    
    // Auth
    welcomeBack: 'Welcome Back!',
    welcomeBackMsg: 'To keep connected with us please login with your personal info',
    createAccount: 'Create Account',
    createAccountMsg: 'Enter your personal details and start your green journey with us',
    adminBadge: 'Admin Demo Credentials:',
    adminEmailLabel: 'Email: admin@planthaven.com',
    adminPassLabel: 'Password: admin123',
    
    // Admin Dashboard
    adminOverview: 'Store Overview',
    revenue: 'Mock Revenue',
    totalOrders: 'Total Orders',
    activeInventory: 'Active Inventory',
    recentOrders: 'Recent Customer Orders',
    orderId: 'Order ID',
    customer: 'Customer',
    items: 'Items',
    status: 'Status',
    action: 'Action',
    addProduct: 'Add New Product',
    productName: 'Product Name',
    price: 'Price ($)',
    category: 'Category',
    description: 'Description',
    image: 'Product Image URL',
    saveProduct: 'Save Product',
    pending: 'Pending',
    processing: 'Processing',
    shipped: 'Shipped'
  },
  es: {
    // Nav
    home: 'Inicio',
    shop: 'Tienda',
    about: 'Nosotros',
    dashboard: 'Tablero',
    cart: 'Carrito',
    login: 'Acceder',
    register: 'Registrarse',
    signOut: 'Cerrar Sesión',
    adminPanel: 'Panel Admin',
    
    // Hero & Home
    heroTitle: 'Lleva el Exterior al Interior.',
    heroSubtitle: 'Descubre nuestra selección premium de plantas sanas, semillas orgánicas y productos de vivero entregados en tu puerta.',
    shopNow: 'Comprar Ahora',
    learnMore: 'Saber Más',
    categories: 'Explorar Categorías',
    indoorPlants: 'Plantas de Interior',
    outdoorPlants: 'Plantas de Exterior',
    seeds: 'Semillas Orgánicas',
    nurseryCare: 'Cuidado de Vivero',
    featuredProducts: 'Productos Destacados',
    testimonials: 'Lo que Dicen Nuestros Clientes',
    
    // Shop & Product
    searchPlaceholder: 'Buscar plantas, semillas o herramientas...',
    voiceSearchActive: 'Escuchando... Di el nombre de una planta',
    voiceSearchError: 'No se pudo capturar la voz. Intenta de nuevo.',
    filterTitle: 'Filtrar Productos',
    filterCategory: 'Categoría',
    filterPrice: 'Rango de Precios',
    all: 'Todo',
    addToCart: 'Añadir al Carrito',
    addedToCart: '¡Añadido!',
    viewDetails: 'Ver Detalles',
    careGuide: 'Guía de Cuidados',
    sunlight: 'Luz Solar',
    water: 'Riego',
    difficulty: 'Dificultad',
    similarProducts: 'También Te Puede Gustar',
    
    // Cart & Checkout
    cartTitle: 'Tu Carrito Verde',
    cartEmpty: 'Tu carrito está vacío. ¡Empieza a plantar!',
    checkout: 'Proceder al Pago',
    subtotal: 'Subtotal',
    total: 'Total',
    shippingAddress: 'Dirección de Envío',
    fullName: 'Nombre Completo',
    email: 'Correo Electrónico',
    address: 'Dirección',
    city: 'Ciudad',
    postalCode: 'Código Postal',
    paymentInfo: 'Información de Pago',
    cardNumber: 'Número de Tarjeta',
    expiryDate: 'Fecha de Expiración',
    cvv: 'CVV',
    placeOrder: 'Realizar Pedido',
    orderSuccess: '¡Pedido Realizado con Éxito!',
    orderSuccessMsg: 'Gracias por tu compra. Preparamos tus plantas con mucho amor y cuidado. Tu número de pedido es: ',
    
    // Auth
    welcomeBack: '¡Bienvenido de Nuevo!',
    welcomeBackMsg: 'Para mantenerte conectado con nosotros, inicia sesión con tus datos',
    createAccount: 'Crear Cuenta',
    createAccountMsg: 'Ingresa tus datos personales y comienza tu viaje verde con nosotros',
    adminBadge: 'Credenciales de Administrador:',
    adminEmailLabel: 'Correo: admin@planthaven.com',
    adminPassLabel: 'Contraseña: admin123',
    
    // Admin Dashboard
    adminOverview: 'Resumen de Tienda',
    revenue: 'Ingresos Estimados',
    totalOrders: 'Total de Pedidos',
    activeInventory: 'Inventario Activo',
    recentOrders: 'Pedidos Recientes',
    orderId: 'ID Pedido',
    customer: 'Cliente',
    items: 'Artículos',
    status: 'Estado',
    action: 'Acción',
    addProduct: 'Agregar Nuevo Producto',
    productName: 'Nombre del Producto',
    price: 'Precio ($)',
    category: 'Categoría',
    description: 'Descripción',
    image: 'URL de Imagen',
    saveProduct: 'Guardar Producto',
    pending: 'Pendiente',
    processing: 'Procesando',
    shipped: 'Enviado'
  },
  fr: {
    // Nav
    home: 'Accueil',
    shop: 'Boutique',
    about: 'À Propos',
    dashboard: 'Tableau de bord',
    cart: 'Panier',
    login: 'Connexion',
    register: 'S\'inscrire',
    signOut: 'Déconnexion',
    adminPanel: 'Panel Admin',
    
    // Hero & Home
    heroTitle: 'Faites Entrer la Nature Chez Vous.',
    heroSubtitle: 'Découvrez notre sélection premium de plantes saines, semences biologiques et produits horticoles livrés directement à votre porte.',
    shopNow: 'Acheter Maintenant',
    learnMore: 'En Savoir Plus',
    categories: 'Explorer les Catégories',
    indoorPlants: 'Plantes d\'Intérieur',
    outdoorPlants: 'Plantes d\'Extérieur',
    seeds: 'Semences Bio',
    nurseryCare: 'Entretien & Soins',
    featuredProducts: 'Produits Phares',
    testimonials: 'Avis de nos Parents de Plantes',
    
    // Shop & Product
    searchPlaceholder: 'Rechercher des plantes, semences...',
    voiceSearchActive: 'Écoute en cours... Dites un nom de plante',
    voiceSearchError: 'Échec de la capture vocale. Réessayez.',
    filterTitle: 'Filtrer les Produits',
    filterCategory: 'Catégorie',
    filterPrice: 'Gamme de Prix',
    all: 'Tout',
    addToCart: 'Ajouter au Panier',
    addedToCart: 'Ajouté !',
    viewDetails: 'Détails',
    careGuide: 'Guide d\'Entretien',
    sunlight: 'Lumière',
    water: 'Arrosage',
    difficulty: 'Difficulté',
    similarProducts: 'Vous devriez aussi aimer',
    
    // Cart & Checkout
    cartTitle: 'Votre Panier Vert',
    cartEmpty: 'Votre panier est vide. Commencez à planter !',
    checkout: 'Passer la Commande',
    subtotal: 'Sous-total',
    total: 'Total',
    shippingAddress: 'Adresse de Livraison',
    fullName: 'Nom Complet',
    email: 'Adresse E-mail',
    address: 'Adresse',
    city: 'Ville',
    postalCode: 'Code Postal',
    paymentInfo: 'Informations de Paiement',
    cardNumber: 'Numéro de Carte',
    expiryDate: 'Date d\'Expiration',
    cvv: 'CVV',
    placeOrder: 'Passer la Commande',
    orderSuccess: 'Commande Validée !',
    orderSuccessMsg: 'Merci pour votre commande. Nous préparons vos plantes avec amour et soin. Votre numéro de commande est : ',
    
    // Auth
    welcomeBack: 'Bon retour !',
    welcomeBackMsg: 'Pour rester en contact avec nous, veuillez vous connecter',
    createAccount: 'Créer un Compte',
    createAccountMsg: 'Entrez vos coordonnées et commencez votre voyage vert avec nous',
    adminBadge: 'Identifiants Administrateur :',
    adminEmailLabel: 'E-mail : admin@planthaven.com',
    adminPassLabel: 'Mot de passe : admin123',
    
    // Admin Dashboard
    adminOverview: 'Aperçu du Magasin',
    revenue: 'Revenus Estimés',
    totalOrders: 'Total Commandes',
    activeInventory: 'Inventaire Actif',
    recentOrders: 'Commandes Récentes',
    orderId: 'ID Commande',
    customer: 'Client',
    items: 'Articles',
    status: 'Statut',
    action: 'Action',
    addProduct: 'Ajouter un Produit',
    productName: 'Nom du Produit',
    price: 'Prix ($)',
    category: 'Catégorie',
    description: 'Description',
    image: 'URL de l\'Image',
    saveProduct: 'Enregistrer',
    pending: 'En attente',
    processing: 'En traitement',
    shipped: 'Expédié'
  }
};

export const LanguageProvider = ({ children }) => {
  const [lang, setLang] = useState('en');

  const t = (key) => {
    return translations[lang][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
