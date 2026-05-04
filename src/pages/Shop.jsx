import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ShoppingBag, Heart, Star, Filter, LayoutGrid, List } from 'lucide-react';
import { Link } from 'react-router-dom';

const Shop = () => {
  const { products, addToCart, toggleWishlist, wishlist, categories } = useApp();
  const [filter, setFilter] = useState('All');
  const [mobileGrid, setMobileGrid] = useState('grid');

  const filteredProducts = filter === 'All' 
    ? products 
    : products.filter(p => p.category === filter);

  const isInWishlist = (id) => wishlist.some(item => item.id === id);

  return (
    <div className="shop-page container section-padding" style={{ marginTop: '80px' }}>
      <div className="shop-header flex justify-between align-center">
        <div style={{ width: '100%' }}>
          <h1 className="section-title" style={{ textAlign: 'left', marginBottom: '10px' }}>Our Collections</h1>
          <div className="flex justify-between align-center">
            <p style={{ margin: 0 }}>Showing {filteredProducts.length} items</p>
            <button 
              className="mobile-grid-toggle hidden-desktop flex align-center justify-center" 
              onClick={() => setMobileGrid(prev => prev === 'grid' ? 'list' : 'grid')}
            >
              {mobileGrid === 'grid' ? <List size={22} color="var(--primary)" /> : <LayoutGrid size={22} color="var(--primary)" />}
            </button>
          </div>
        </div>
        <div className="filter-tabs flex">
          {['All', ...categories].map(cat => (
            <button 
              key={cat} 
              className={`filter-btn ${filter === cat ? 'active' : ''}`}
              onClick={() => setFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className={`product-grid ${mobileGrid === 'list' ? 'mobile-list-view' : ''}`}>
        {filteredProducts.map(product => (
          <div key={product.id} className="product-card">
            <div className="product-image-container">
              <Link to={`/product/${product.id}`}>
                <img src={product.image} alt={product.name} />
              </Link>
              <button 
                className={`wishlist-toggle ${isInWishlist(product.id) ? 'active' : ''}`}
                onClick={() => toggleWishlist(product)}
              >
                <Heart size={18} fill={isInWishlist(product.id) ? "currentColor" : "none"} />
              </button>
            </div>
            <div className="product-info">
              <div className="flex justify-between align-center">
                <span className="category-tag">{product.category}</span>
                <div className="rating flex align-center">
                  <Star size={14} fill="var(--secondary)" color="var(--secondary)" />
                  <span>{product.rating}</span>
                </div>
              </div>
              <h3>{product.name}</h3>
              <div className="flex justify-between align-center" style={{ marginTop: '15px' }}>
                <p className="price" style={{ marginBottom: 0 }}>₹{product.price.toLocaleString()}</p>
                <button className="btn btn-primary add-to-cart flex align-center justify-center" style={{ width: 'auto', padding: '8px 16px' }} onClick={() => addToCart(product)}>
                  <ShoppingBag size={18} style={{ marginRight: '8px' }} /> Add to Cart
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <style>{`
        .shop-header { margin-bottom: 50px; }
        .filter-tabs { gap: 10px; }
        .filter-btn {
          padding: 8px 16px;
          background: white;
          border: 1px solid var(--border-color);
          border-radius: 20px;
          font-weight: 500;
        }
        .filter-btn.active { background: var(--primary); color: white; border-color: var(--primary); }
        
        .product-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 30px;
        }
        .product-card {
          background: white;
          border-radius: var(--radius-md);
          overflow: hidden;
          box-shadow: var(--shadow-sm);
          transition: all 0.3s ease;
        }
        .product-card:hover { transform: translateY(-5px); box-shadow: var(--shadow-md); }
        
        .product-image-container { position: relative; height: 350px; }
        .product-image-container img { width: 100%; height: 100%; object-fit: cover; }
        
        .wishlist-toggle {
          position: absolute;
          top: 15px;
          right: 15px;
          background: white;
          width: 36px;
          height: 36px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #999;
          box-shadow: var(--shadow-sm);
        }
        .wishlist-toggle.active { color: #ff4757; }
        
        .product-info { padding: 20px; }
        .category-tag { font-size: 0.75rem; text-transform: uppercase; color: var(--secondary); font-weight: 600; }
        .rating { gap: 5px; font-size: 0.9rem; font-weight: 500; }
        .product-info h3 { margin: 10px 0; font-size: 1.25rem; }
        .price { color: var(--primary); font-weight: 700; font-size: 1.1rem; margin-bottom: 15px; }
        .add-to-cart { width: 100%; }

        .mobile-grid-toggle { display: none; background: none; border: none; cursor: pointer; padding: 5px; border-radius: 4px; }

        @media (max-width: 768px) {
          .shop-page { margin-top: 60px !important; padding: 20px !important; }
          .shop-header {
            flex-direction: column;
            align-items: flex-start;
            gap: 20px;
            margin-bottom: 30px;
            width: 100%;
          }
          .mobile-grid-toggle.hidden-desktop { display: flex; background: #f5f5f5; }
          .filter-tabs {
            width: 100%;
            overflow-x: auto;
            padding-bottom: 5px;
            -webkit-overflow-scrolling: touch;
            display: flex;
          }
          .filter-tabs::-webkit-scrollbar { display: none; }
          .filter-btn { white-space: nowrap; font-size: 0.85rem; padding: 6px 14px; }
          
          .product-grid {
            grid-template-columns: 1fr 1fr !important;
            gap: 15px;
          }
          .product-grid.mobile-list-view {
            grid-template-columns: 1fr !important;
          }
          .product-image-container { height: 200px; }
          .product-info { padding: 12px 10px; }
          .product-info h3 { font-size: 0.95rem; margin: 8px 0; }
          .price { font-size: 0.95rem; margin-bottom: 10px; }
          .add-to-cart { padding: 6px 10px !important; font-size: 0.8rem; }
          .add-to-cart svg { width: 14px; height: 14px; margin-right: 4px !important; }
          .category-tag { font-size: 0.65rem; }
          .rating { font-size: 0.8rem; }
        }
      `}</style>
    </div>
  );
};

export default Shop;
