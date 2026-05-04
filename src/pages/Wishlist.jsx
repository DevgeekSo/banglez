import React from 'react';
import { useApp } from '../context/AppContext';
import { Heart, ShoppingBag, Trash2, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Wishlist = () => {
  const { wishlist, toggleWishlist, addToCart } = useApp();

  return (
    <div className="wishlist-page container section-padding" style={{ marginTop: '80px' }}>
      <div className="flex justify-between align-center" style={{ marginBottom: '40px' }}>
        <div>
          <p className="section-label" style={{ textAlign: 'left' }}>YOUR COLLECTION</p>
          <h1 className="section-title" style={{ textAlign: 'left', margin: 0 }}>Wishlist</h1>
        </div>
        {wishlist.length > 0 && (
          <p style={{ color: 'var(--text-muted)', fontWeight: '500' }}>{wishlist.length} {wishlist.length === 1 ? 'Item' : 'Items'}</p>
        )}
      </div>

      {wishlist.length === 0 ? (
        <div className="wishlist-empty glass flex flex-col align-center justify-center" style={{ padding: '80px 20px', borderRadius: '16px', textAlign: 'center', border: '1px solid rgba(197, 160, 89, 0.2)' }}>
          <div className="empty-icon-container" style={{ position: 'relative', marginBottom: '30px' }}>
            <Heart size={80} color="var(--accent)" strokeWidth={1} />
            <Heart size={30} color="var(--secondary)" fill="var(--secondary)" style={{ position: 'absolute', bottom: 0, right: -5 }} />
          </div>
          <h2 style={{ fontSize: '2rem', marginBottom: '15px', color: 'var(--primary)' }}>Your Wishlist is Empty</h2>
          <p style={{ color: 'var(--text-muted)', maxWidth: '450px', marginBottom: '30px', lineHeight: '1.7', fontSize: '1.1rem' }}>
            Save your favorite pieces here to keep track of what you love. Discover our latest handcrafted collections to find your next treasure.
          </p>
          <Link to="/shop" className="btn btn-primary flex align-center" style={{ gap: '10px', padding: '14px 30px' }}>
            Continue Shopping <ArrowRight size={18} />
          </Link>
        </div>
      ) : (
        <div className="product-grid">
          {wishlist.map(product => (
            <div key={product.id} className="product-card">
              <div className="product-image-container">
                <Link to={`/product/${product.id}`}>
                  <img src={product.image} alt={product.name} />
                </Link>
                <button 
                  className="wishlist-toggle active"
                  onClick={() => toggleWishlist(product)}
                  title="Remove from wishlist"
                >
                  <Trash2 size={18} />
                </button>
              </div>
              <div className="product-info">
                <div className="flex justify-between align-center" style={{ marginBottom: '8px' }}>
                  <span className="category-tag">{product.category}</span>
                </div>
                <h3>{product.name}</h3>
                <div className="flex justify-between align-center" style={{ marginTop: '20px' }}>
                  <p className="price" style={{ margin: 0 }}>₹{product.price.toLocaleString()}</p>
                  <button 
                    className="btn btn-primary add-to-cart flex align-center justify-center" 
                    onClick={() => addToCart(product)}
                    style={{ width: 'auto', padding: '8px 16px' }}
                  >
                    <ShoppingBag size={16} style={{ marginRight: '8px' }} /> Move to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <style>{`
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
          border: 1px solid #f0f0f0;
        }
        .product-card:hover { 
          transform: translateY(-8px); 
          box-shadow: var(--shadow-lg);
          border-color: var(--accent);
        }
        .product-image-container { position: relative; height: 350px; }
        .product-image-container img { width: 100%; height: 100%; object-fit: cover; }
        
        .wishlist-toggle {
          position: absolute;
          top: 15px;
          right: 15px;
          background: white;
          width: 38px;
          height: 38px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--text-muted);
          box-shadow: var(--shadow-sm);
          transition: all 0.2s ease;
          border: none;
        }
        .wishlist-toggle:hover { 
          color: #dc3545; 
          background: #fff5f5;
          transform: scale(1.1);
        }
        
        .product-info { padding: 25px 20px; }
        .category-tag { font-size: 0.7rem; text-transform: uppercase; color: var(--secondary); font-weight: 700; letter-spacing: 1px; }
        .product-info h3 { 
          margin: 10px 0; 
          font-size: 1.25rem; 
          line-height: 1.4; 
          height: 3.4rem; 
          overflow: hidden; 
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          color: var(--primary);
        }
        .price { color: var(--primary); font-weight: 700; font-size: 1.2rem; }
        
        @media (max-width: 768px) {
          .wishlist-page { padding: 20px !important; margin-top: 60px !important; }
          .section-title { font-size: 2rem !important; }
          .product-grid {
            grid-template-columns: 1fr 1fr !important;
            gap: 15px;
          }
          .product-image-container { height: 200px; }
          .product-info { padding: 15px 12px; }
          .product-info h3 { font-size: 1rem; height: 2.8rem; margin: 5px 0; }
          .price { font-size: 1rem; }
          .add-to-cart { padding: 6px 10px !important; font-size: 0.75rem; }
          .add-to-cart svg { width: 14px; height: 14px; margin-right: 4px !important; }
          .wishlist-empty { padding: 60px 20px !important; }
          .wishlist-empty h2 { font-size: 1.6rem !important; }
          .wishlist-empty p { font-size: 0.95rem !important; }
          .wishlist-toggle { width: 32px; height: 32px; top: 10px; right: 10px; }
          .wishlist-toggle svg { width: 16px; height: 16px; }
        }
      `}</style>
    </div>
  );
};

export default Wishlist;
