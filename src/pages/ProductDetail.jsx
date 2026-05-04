import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Star, Heart, ShoppingBag, ShieldCheck, Truck, RotateCcw } from 'lucide-react';

const ProductDetail = () => {
  const { id } = useParams();
  const { products, addToCart, toggleWishlist, wishlist } = useApp();
  const product = products.find(p => p.id === Number(id));

  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description');

  if (!product) return <div className="container" style={{ marginTop: '150px' }}>Product not found</div>;

  const relatedProducts = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const mockReviews = [
    { id: 1, name: "Anjali Gupta", rating: 5, date: "2 Weeks Ago", comment: "Absolutely stunning! The craftsmanship is incredible and the gold has a beautiful luster. It looks even better in person.", verified: true },
    { id: 2, name: "Suresh Mehra", rating: 4, date: "1 Month Ago", comment: "Bought this for my wife's birthday. She loves it! The packaging was very premium too. Delivery was a bit slow though.", verified: true },
    { id: 3, name: "Meera Das", rating: 5, date: "2 Months Ago", comment: "Classic design that goes with everything. Highly recommend if you're looking for something timeless.", verified: true }
  ];

  const isInWishlist = wishlist.some(item => item.id === product.id);

  return (
    <div className="product-detail-page container section-padding" style={{ marginTop: '80px' }}>
      <div className="breadcrumb">
        <Link to="/">Home</Link> / <Link to="/shop">Shop</Link> / {product.name}
      </div>

      <div className="product-main grid">
        <div className="product-gallery">
          <img src={product.image} alt={product.name} className="main-image shadow-lg" />
        </div>

        <div className="product-details">
          <span className="category-tag">{product.category}</span>
          <h1>{product.name}</h1>
          <div className="rating-row flex align-center">
            <div className="stars flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={18} fill={i < Math.floor(product.rating) ? "var(--secondary)" : "none"} color="var(--secondary)" />
              ))}
            </div>
            <span>{product.rating} (120 Reviews)</span>
          </div>
          <p className="price-large">₹{product.price.toLocaleString()}</p>
          <p className="description-text">{product.description}</p>

          <div className="actions-row flex align-center">
            <div className="quantity-selector flex align-center">
              <button onClick={() => setQuantity(q => Math.max(1, q - 1))}>-</button>
              <span>{quantity}</span>
              <button onClick={() => setQuantity(q => q + 1)}>+</button>
            </div>
            <button className="btn btn-primary flex-1" onClick={() => addToCart({...product, quantity})}>
              Add to Cart
            </button>
            <button className={`btn-icon-lg ${isInWishlist ? 'active' : ''}`} onClick={() => toggleWishlist(product)}>
              <Heart fill={isInWishlist ? "currentColor" : "none"} />
            </button>
          </div>

          <div className="trust-badges grid">
            <div className="badge-item flex align-center"><ShieldCheck size={20} /> 1 Year Warranty</div>
            <div className="badge-item flex align-center"><Truck size={20} /> Fast Delivery</div>
            <div className="badge-item flex align-center"><RotateCcw size={20} /> 7 Days Return</div>
          </div>
        </div>
      </div>

      {/* Product Information Tabs */}
      <div className="product-info-tabs" style={{ marginTop: '80px' }}>
        <div className="tabs-header flex justify-center" style={{ borderBottom: '1px solid var(--border-color)', marginBottom: '40px' }}>
          {['description', 'specifications', 'shipping'].map(tab => (
            <button 
              key={tab} 
              className={`tab-btn ${activeTab === tab ? 'active' : ''}`}
              onClick={() => setActiveTab(tab)}
              style={{ padding: '15px 30px', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: '600', background: 'none', border: 'none', cursor: 'pointer', color: activeTab === tab ? 'var(--secondary)' : 'var(--text-muted)', borderBottom: activeTab === tab ? '2px solid var(--secondary)' : 'none' }}
            >
              {tab}
            </button>
          ))}
        </div>
        <div className="tab-content" style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center', lineHeight: '1.8' }}>
          {activeTab === 'description' && <p>{product.description} Our master artisans spend over 48 hours crafting each individual piece, ensuring that every curve and detail meets our highest standards of excellence.</p>}
          {activeTab === 'specifications' && (
            <ul style={{ listStyle: 'none', padding: 0 }}>
              <li style={{ marginBottom: '10px' }}><strong>Material:</strong> 22K BIS Hallmarked Gold</li>
              <li style={{ marginBottom: '10px' }}><strong>Weight:</strong> Approx 45.5 grams</li>
              <li style={{ marginBottom: '10px' }}><strong>Stone Type:</strong> Hand-selected gemstones</li>
              <li><strong>Size:</strong> Available in 2.4, 2.6, 2.8</li>
            </ul>
          )}
          {activeTab === 'shipping' && <p>Free insured shipping across India. Your jewelry will be delivered in our signature premium packaging within 5-7 business days.</p>}
        </div>
      </div>

      {/* Customer Reviews Section */}
      <div className="reviews-section" style={{ marginTop: '100px' }}>
        <div className="flex justify-between align-center" style={{ marginBottom: '40px' }}>
          <h2>Customer Reviews</h2>
          <button className="btn btn-outline">Write a Review</button>
        </div>
        
        <div className="reviews-grid grid" style={{ gridTemplateColumns: '300px 1fr', gap: '60px' }}>
          <div className="rating-summary glass" style={{ padding: '30px', borderRadius: '16px', height: 'fit-content' }}>
            <div className="text-center" style={{ marginBottom: '20px' }}>
              <h3 style={{ fontSize: '3rem', color: 'var(--primary)', marginBottom: '5px' }}>{product.rating}</h3>
              <div className="flex justify-center" style={{ marginBottom: '10px' }}>
                {[...Array(5)].map((_, i) => <Star key={i} size={20} fill={i < Math.floor(product.rating) ? "var(--secondary)" : "none"} color="var(--secondary)" />)}
              </div>
              <p style={{ color: 'var(--text-muted)' }}>Based on 120 reviews</p>
            </div>
            {/* Simple Rating Bars */}
            {[5, 4, 3, 2, 1].map(star => (
              <div key={star} className="flex align-center" style={{ gap: '10px', marginBottom: '8px' }}>
                <span style={{ minWidth: '15px' }}>{star}</span>
                <div style={{ flex: 1, height: '8px', background: '#eee', borderRadius: '4px', overflow: 'hidden' }}>
                  <div style={{ width: star >= 4 ? '80%' : star === 3 ? '15%' : '5%', height: '100%', background: 'var(--secondary)' }}></div>
                </div>
              </div>
            ))}
          </div>

          <div className="reviews-list">
            {mockReviews.map(review => (
              <div key={review.id} className="review-item" style={{ paddingBottom: '30px', borderBottom: '1px solid #eee', marginBottom: '30px' }}>
                <div className="flex justify-between align-center" style={{ marginBottom: '15px' }}>
                  <div className="flex align-center" style={{ gap: '15px' }}>
                    <div className="stars flex">
                      {[...Array(5)].map((_, i) => <Star key={i} size={16} fill={i < review.rating ? "var(--secondary)" : "none"} color="var(--secondary)" />)}
                    </div>
                    <h4 style={{ margin: 0 }}>{review.name}</h4>
                    {review.verified && <span style={{ fontSize: '0.7rem', background: '#e3f2fd', color: '#1976d2', padding: '2px 8px', borderRadius: '10px', fontWeight: '600' }}>Verified Buyer</span>}
                  </div>
                  <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>{review.date}</span>
                </div>
                <p style={{ color: 'var(--text-dark)', lineHeight: '1.6' }}>{review.comment}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recommended Products */}
      {relatedProducts.length > 0 && (
        <div className="recommended-section" style={{ marginTop: '100px' }}>
          <h2 style={{ marginBottom: '40px' }}>You May Also Like</h2>
          <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '30px' }}>
            {relatedProducts.map(item => (
              <div key={item.id} className="product-card glass" style={{ padding: '15px', borderRadius: '16px' }}>
                <Link to={`/product/${item.id}`} onClick={() => window.scrollTo(0, 0)}>
                  <img src={item.image} alt={item.name} style={{ width: '100%', height: '250px', objectFit: 'cover', borderRadius: '12px', marginBottom: '15px' }} />
                  <h4 style={{ marginBottom: '5px' }}>{item.name}</h4>
                  <p style={{ fontWeight: '700', color: 'var(--primary)' }}>₹{item.price.toLocaleString()}</p>
                </Link>
              </div>
            ))}
          </div>
        </div>
      )}

      <style>{`
        .breadcrumb { margin-bottom: 30px; font-size: 0.9rem; color: var(--text-muted); }
        .breadcrumb a { color: var(--text-muted); }
        
        .product-main { grid-template-columns: 1fr 1fr; gap: 60px; }
        .main-image { width: 100%; border-radius: var(--radius-lg); height: 600px; object-fit: cover; }
        
        .product-details h1 { font-size: 3rem; margin: 10px 0 20px; }
        .rating-row { gap: 15px; margin-bottom: 25px; }
        .price-large { font-size: 2rem; font-weight: 700; color: var(--primary); margin-bottom: 25px; }
        .description-text { font-size: 1.1rem; opacity: 0.8; margin-bottom: 40px; }
        
        .actions-row { gap: 20px; margin-bottom: 40px; }
        .quantity-selector { border: 1px solid var(--border-color); border-radius: 8px; overflow: hidden; }
        .quantity-selector button { padding: 12px 20px; background: white; font-size: 1.2rem; }
        .quantity-selector span { padding: 0 20px; font-weight: 700; }
        .flex-1 { flex: 1; }
        .btn-icon-lg {
          width: 50px; height: 50px;
          border: 1px solid var(--border-color);
          border-radius: 8px;
          display: flex; align-items: center; justify-content: center;
          color: var(--text-muted);
          background: white;
        }
        .btn-icon-lg.active { color: #ff4757; border-color: #ff4757; }
        
        .trust-badges { grid-template-columns: repeat(3, 1fr); gap: 15px; border-top: 1px solid var(--border-color); padding-top: 30px; }
        .badge-item { gap: 10px; font-size: 0.85rem; font-weight: 600; color: var(--text-muted); }

        @media (max-width: 992px) {
          .product-main { grid-template-columns: 1fr; }
          .main-image { height: 400px; }
          .reviews-grid { grid-template-columns: 1fr; gap: 40px; }
          .rating-summary { width: 100%; }
          .product-info-tabs .tabs-header { overflow-x: auto; justify-content: flex-start; padding-bottom: 5px; }
          .product-info-tabs .tab-btn { padding: 10px 15px; font-size: 0.8rem; }
        }
      `}</style>
    </div>
  );
};

export default ProductDetail;
