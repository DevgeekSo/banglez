import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingBag, Heart, User, Menu, X, Search } from 'lucide-react';
import { useApp } from '../context/AppContext';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchActive, setIsSearchActive] = useState(false);
  const { cart, wishlist, products, currentUser } = useApp();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled glass' : ''}`}>
      <div className="container flex justify-between align-center">
        <Link to="/" className="logo">Banglez</Link>
        
        <div className={`nav-links flex align-center ${isMenuOpen ? 'open' : ''}`}>
          <Link to="/" className={location.pathname === '/' ? 'active' : ''}>Home</Link>
          <Link to="/shop" className={location.pathname === '/shop' ? 'active' : ''}>Collections</Link>
          <Link to="/about" className={location.pathname === '/about' ? 'active' : ''}>About</Link>
          <Link to="/contact" className={location.pathname === '/contact' ? 'active' : ''}>Contact</Link>
        </div>

        <div className="nav-actions flex align-center">
          <div className="search-container relative">
            <div 
              className={`inline-search flex align-center ${isSearchActive ? 'active' : ''}`}
              onClick={() => setIsSearchActive(true)}
            >
              <Search size={18} color="var(--text-muted)" />
              <input 
                type="text" 
                placeholder="Search..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setIsSearchOpen(true)}
                onBlur={() => {
                  setTimeout(() => {
                    setIsSearchOpen(false);
                    setIsSearchActive(false);
                  }, 300);
                }}
              />
            </div>
            {isSearchOpen && searchQuery && (
              <div className="search-dropdown glass">
                <div className="search-results">
                  {products.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase())).slice(0, 5).map(product => (
                    <Link key={product.id} to={`/product/${product.id}`} className="search-result-item flex align-center" onClick={() => { setIsSearchOpen(false); setSearchQuery(''); }}>
                      <img src={product.image} alt={product.name} />
                      <div>
                        <h4>{product.name}</h4>
                        <p>₹{product.price.toLocaleString()}</p>
                      </div>
                    </Link>
                  ))}
                  {products.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase())).length === 0 && (
                    <p style={{ padding: '10px', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.9rem' }}>No products found</p>
                  )}
                </div>
              </div>
            )}
          </div>
          <Link to={currentUser ? "/profile" : "/auth"} className="icon-btn relative">
            <User size={20} />
          </Link>
          <Link to="/wishlist" className="icon-btn relative">
            <Heart size={20} />
            {wishlist.length > 0 && <span className="badge">{wishlist.length}</span>}
          </Link>
          <Link to="/cart" className="icon-btn relative">
            <ShoppingBag size={20} />
            {cart.length > 0 && <span className="badge">{cart.length}</span>}
          </Link>
          <button className="mobile-toggle icon-btn" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      <style>{`
        .navbar {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          z-index: 1000;
          padding: 20px 0;
          transition: all 0.4s ease;
        }
        .navbar.scrolled {
          padding: 12px 0;
          box-shadow: var(--shadow-md);
        }
        .logo {
          font-family: var(--font-serif);
          font-size: 1.8rem;
          font-weight: 700;
          color: var(--primary);
          letter-spacing: 1px;
        }
        .nav-links {
          gap: 30px;
        }
        .nav-links a {
          font-weight: 500;
          font-size: 0.95rem;
          color: var(--text-dark);
          text-transform: uppercase;
          letter-spacing: 1px;
        }
        .nav-links a.active {
          color: var(--secondary);
        }
        .nav-actions {
          gap: 15px;
        }
        .icon-btn {
          background: transparent;
          color: var(--primary);
          padding: 5px;
        }
        .relative { position: relative; }
        .badge {
          position: absolute;
          top: -5px;
          right: -5px;
          background: var(--secondary);
          color: white;
          font-size: 0.7rem;
          padding: 2px 6px;
          border-radius: 10px;
          font-weight: 700;
        }
        .mobile-toggle { display: none; }
        
        @keyframes searchPop {
          0% { opacity: 0; transform: translateY(-10px) scale(0.95); }
          100% { opacity: 1; transform: translateY(0) scale(1); }
        }

        .search-dropdown {
          position: absolute;
          top: 100%;
          right: 0;
          width: 280px;
          background: white;
          border-radius: var(--radius-md);
          padding: 10px;
          box-shadow: var(--shadow-lg);
          margin-top: 15px;
          animation: searchPop 0.2s ease-out forwards;
          transform-origin: top;
        }
        .inline-search {
          background: rgba(0, 0, 0, 0.05);
          border-radius: 20px;
          padding: 8px 15px;
          width: 180px;
          transition: all 0.3s ease;
          border: 1px solid transparent;
        }
        .inline-search:focus-within {
          background: white;
          width: 250px;
          border-color: var(--secondary);
          box-shadow: 0 0 0 3px rgba(197, 160, 89, 0.1);
        }
        .inline-search input {
          border: none;
          background: transparent;
          outline: none;
          margin-left: 8px;
          width: 100%;
          font-family: var(--font-sans);
          font-size: 0.9rem;
          color: var(--text-dark);
        }
        .search-results {
          max-height: 300px;
          overflow-y: auto;
        }
        .search-result-item {
          gap: 15px;
          padding: 12px;
          border-bottom: 1px solid var(--border-color);
          transition: all 0.2s ease;
          cursor: pointer;
          color: inherit;
          text-decoration: none;
        }
        .search-result-item:last-child { border-bottom: none; }
        .search-result-item:hover { 
          background: rgba(0,0,0,0.03);
          padding-left: 18px;
        }
        .search-result-item img {
          width: 50px;
          height: 50px;
          object-fit: cover;
          border-radius: var(--radius-sm);
        }
        .search-result-item h4 { font-size: 0.95rem; margin-bottom: 2px; color: var(--primary); }
        .search-result-item p { font-size: 0.85rem; color: var(--secondary); font-weight: 700; }

        @media (max-width: 768px) {
          .nav-links {
            position: absolute;
            top: 100%;
            left: 0;
            width: 100%;
            background: white;
            flex-direction: column;
            padding: 20px;
            display: none;
          }
          .mobile-toggle { display: block; }
          .inline-search { width: 36px; padding: 8px; overflow: hidden; }
          .inline-search input { display: none; }
          .inline-search.active { width: 180px; }
          .inline-search.active input { display: block; }
          .search-dropdown { width: calc(100vw - 40px); right: -100px; max-width: 350px; }
          .nav-actions { gap: 8px; }
        }
      `}</style>
    </nav>
  );
};

export default Navbar;
