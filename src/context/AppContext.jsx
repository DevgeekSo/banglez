import React, { createContext, useContext, useState, useMemo } from 'react';
import { products as initialProducts, users as initialUsers, orders as initialOrders, coupons as initialCoupons } from '../data/mockData';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [products, setProducts] = useState(initialProducts);
  const [users, setUsers] = useState(initialUsers);
  const [orders, setOrders] = useState(initialOrders);
  const [coupons, setCoupons] = useState(initialCoupons);
  const [categories, setCategories] = useState(['Gold', 'Silver', 'Diamond', 'Bridal', 'Brass']);
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem('banglez_user');
    return saved ? JSON.parse(saved) : null;
  });

  // Auth Actions
  const login = (email, password) => {
    // Mock login
    const user = users.find(u => u.email === email && u.password === password);
    if (user) {
      setCurrentUser(user);
      localStorage.setItem('banglez_user', JSON.stringify(user));
      return { success: true };
    }
    return { success: false, error: 'Invalid email or password' };
  };

  const signup = (name, email, password) => {
    if (users.find(u => u.email === email)) {
      return { success: false, error: 'User already exists with this email' };
    }
    const newUser = { id: users.length + 1, name, email, password, role: 'customer' };
    setUsers(prev => [...prev, newUser]);
    setCurrentUser(newUser);
    localStorage.setItem('banglez_user', JSON.stringify(newUser));
    return { success: true };
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem('banglez_user');
  };

  // Cart/Wishlist Actions
  const addToCart = (product) => {
    setCart(prev => {
      const exists = prev.find(item => item.id === product.id);
      if (exists) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId) => {
    setCart(prev => prev.filter(item => item.id !== productId));
  };

  const toggleWishlist = (product) => {
    setWishlist(prev => {
      const exists = prev.find(item => item.id === product.id);
      if (exists) return prev.filter(item => item.id !== product.id);
      return [...prev, product];
    });
  };

  const updateOrderStatus = (orderId, status) => {
    setOrders(prev => prev.map(order => order.id === orderId ? { ...order, status } : order));
  };

  const addProduct = (product) => {
    setProducts(prev => [...prev, { ...product, id: prev.length + 1 }]);
  };

  const addCoupon = (coupon) => {
    setCoupons(prev => [...prev, { ...coupon, id: prev.length + 1 }]);
  };

  const addCategory = (category) => {
    if (category && !categories.includes(category)) {
      setCategories(prev => [...prev, category]);
      return { success: true };
    }
    return { success: false, error: 'Category already exists or is empty' };
  };

  const value = useMemo(() => ({
    products, users, orders, coupons, categories, cart, wishlist, currentUser,
    addToCart, removeFromCart, toggleWishlist, updateOrderStatus, addProduct, addCoupon, addCategory,
    login, signup, logout
  }), [products, users, orders, coupons, categories, cart, wishlist, currentUser]);

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
