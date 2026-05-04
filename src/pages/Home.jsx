import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { ArrowRight, Star, ShieldCheck, Truck, RotateCcw, ChevronDown, ChevronUp, Search, Info } from 'lucide-react';

const Home = () => {
  const { products, categories } = useApp();
  const featured = products.slice(0, 4);
  const [expandedFaq, setExpandedFaq] = useState(null);
  const [activeTab, setActiveTab] = useState('orders');

  const faqData = {
    orders: [
      { q: "How can I track my order?", a: "Once your order is shipped, you will receive an email with a tracking number and a link to the carrier's website." },
      { q: "Can I change my order after it has been placed?", a: "We can only change orders if they haven't been processed yet. Contact us via phone or email as soon as possible." },
      { q: "What should I do if my order is damaged?", a: "In the rare event of damage, please contact our support team immediately with photos of the damaged piece within 24 hours of delivery." }
    ],
    gold: [
      { q: "Is your gold BIS HALLMARKED?", a: "Yes, 100% of our gold jewelry is BIS Hallmarked, ensuring the purity and quality of the metal." },
      { q: "What is the purity of the gold used?", a: "We primarily use 22K (91.6% purity) and 18K gold for our Bangles, depending on the design and stone settings." },
      { q: "Do you offer certification for diamonds?", a: "All diamond jewelry comes with internationally recognized certification from IGI or GIA." }
    ],
    shipping: [
      { q: "What are your shipping charges?", a: "We offer free shipping on all orders above ₹5,000. For orders below that, a flat fee of ₹250 applies." },
      { q: "How long does delivery take?", a: "Typically, orders are delivered within 5-7 business days across major cities in India." },
      { q: "Do you ship internationally?", a: "Currently, we operate only within India. International shipping is planned for the near future." }
    ]
  };

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero">
        <img src="/unnamed (2).jpeg" alt="Banglez hero" className="hero-bg" />
        <div className="hero-overlay"></div>
        <div className="flex align-center" style={{ width: '100%', paddingLeft: '5%', position: 'relative', zIndex: 2 }}>
          <div className="hero-content">
            <p className="subtitle">HANDCRAFTED ELEGANCE</p>
            <h1>Timeless Bangles</h1>
            <p className="description">
              Discover our curated collection of exquisite bangles, crafted with precision and passion.
            </p>
            <Link to="/shop" className="btn btn-secondary flex align-center" style={{ gap: '10px', width: 'fit-content' }}>
              Explore Collection <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="features container">
        <div className="feature-item flex align-center">
          <Truck className="feature-icon" color="var(--secondary)" />
          <div>
            <h4>Free Shipping</h4>
            <p>On orders above ₹5000</p>
          </div>
        </div>
        <div className="feature-item flex align-center">
          <ShieldCheck className="feature-icon" color="var(--secondary)" />
          <div>
            <h4>BIS Certified</h4>
            <p>100% Pure gold & jewelry</p>
          </div>
        </div>
        <div className="feature-item flex align-center">
          <RotateCcw className="feature-icon" color="var(--secondary)" />
          <div>
            <h4>Easy Returns</h4>
            <p>7-day return policy</p>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="categories section-padding container" style={{
        maxWidth: '100%', paddingLeft: '5%', paddingRight: '5%', margin: '0', marginTop: '30px'
      }}>
        <p className="section-label">CURATED COLLECTIONS</p>
        <div className="flex align-center justify-between" style={{ marginBottom: '40px' }}>
          <h2 className="section-title" style={{ margin: 0 }}>Shop by Category</h2>
          <Link to="/shop" className="btn btn-primary">View All</Link>
        </div>
        <div className="category-grid">
          {categories.slice(0, 3).map(cat => (
            <Link to={`/shop?category=${cat}`} key={cat} className="category-card glass">
              <div className="cat-icon-placeholder">
                {cat === 'Gold' && <div className="gold-circle"></div>}
                {cat === 'Silver' && <div className="silver-circle"></div>}
                {cat === 'Diamond' && <div className="diamond-circle"></div>}
              </div>
              <h3>{cat}</h3>
              <p>View Collection</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Pieces */}
      <section className="featured-pieces section-padding container" style={{ maxWidth: '100%', paddingLeft: '5%', paddingRight: '5%', margin: '0' }}>
        <p className="section-label">EXCLUSIVE SELECTION</p>
        <div className="flex align-center justify-between" style={{ marginBottom: '40px' }}>
          <h2 className="section-title" style={{ margin: 0 }}>Featured Pieces</h2>
          <Link to="/shop" className="btn btn-primary">View All Collections</Link>
        </div>
        <div className="product-grid">
          {featured.map(product => (
            <div key={product.id} className="product-card">
              <div className="product-image-container">
                <Link to={`/product/${product.id}`}>
                  <img src={product.image} alt={product.name} />
                </Link>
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
                  <Link to={`/product/${product.id}`} className="btn btn-outline" style={{ padding: '8px 16px' }}>View Details</Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Parallax Banner */}
      <section className="bridal-banner flex align-center">
        <img src="/bridal-banner.png" alt="Bridal bangles collection" className="bridal-bg" />
        <div className="bridal-overlay"></div>
        <div className="banner-content text-left" style={{ paddingLeft: '5%', position: 'relative', zIndex: 2 }}>
          <p style={{ color: 'var(--secondary)', letterSpacing: '3px', fontWeight: '600', marginBottom: '12px', fontSize: '0.85rem' }}>BRIDAL COLLECTION</p>
          <h2>The Bridal Collection</h2>
          <p>Celebrate your eternal bond with our handcrafted bridal bangles.</p>
          <Link to="/shop?category=Bridal" className="btn btn-secondary">Shop Now</Link>
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials section-padding" style={{ paddingLeft: '5%', paddingRight: '5%' }}>
        <div className="container" style={{ maxWidth: '100%', padding: '0', margin: '0' }}>
          <p className="section-label">LOVE LETTERS</p>
          <h2 className="section-title">What Our Customers Say</h2>
          <div className="testimonial-grid">
            {[1, 2].map(i => (
              <div key={i} className="test-card glass">
                <div className="rating flex" style={{ marginBottom: '15px' }}>
                  {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="var(--secondary)" color="var(--secondary)" />)}
                </div>
                <p className="test-text">"The Royal Gold Kalla exceeded my expectations. It's a statement piece that I've received so many compliments on. Truly timeless!"</p>
                <div className="test-author flex align-center" style={{ gap: '15px', marginTop: '25px' }}>
                  <div className="author-avatar">P</div>
                  <div>
                    <h4>Priya Sharma</h4>
                    <p>Verified Buyer</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Feed */}
      <section className="social-feed section-padding container" style={{ maxWidth: '100%', paddingLeft: '5%', paddingRight: '5%', margin: '0' }}>
        <p className="section-label">@BANGLEZ</p>
        <h2 className="section-title">Follow Our Journey</h2>
        <div className="social-grid">
          {['DAGI0lEI4Iy', 'DUial7PDSG_', 'DUF1bWXkp-F', 'DVEBNdrky5v'].map(id => (
            <div key={id} className="social-item" style={{ height: '420px', overflow: 'hidden', background: '#fff' }}>
              <iframe
                src={`https://www.instagram.com/reel/${id}/embed`}
                width="100%"
                height="600px"
                frameBorder="0"
                scrolling="no"
                allowTransparency="true"
                style={{ border: 'none', marginTop: '-60px' }}
              ></iframe>
            </div>
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <section className="newsletter-section">
        <div className="newsletter-inner" style={{ paddingLeft: '5%', paddingRight: '5%', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '60px', flexWrap: 'wrap' }}>
          {/* Left: Text */}
          <div style={{ flex: '1', minWidth: '280px' }}>
            <p className="subtitle" style={{ color: 'var(--secondary)', marginBottom: '10px', fontWeight: '600', letterSpacing: '2px' }}>STAY CONNECTED</p>
            <h2 style={{ color: 'white', fontSize: '3rem', marginBottom: '16px', lineHeight: 1.2 }}>Join Our Newsletter</h2>
            <p style={{ opacity: 0.85, fontSize: '1.1rem', lineHeight: 1.7, margin: 0 }}>
              Subscribe to receive exclusive previews of our upcoming collections, heritage stories, and special offers.
            </p>
          </div>
          {/* Right: Form */}
          <form className="newsletter-form" style={{ flex: '0 0 auto', display: 'flex', flexDirection: 'column', gap: '14px', minWidth: '320px', maxWidth: '420px' }}>
            <input type="email" placeholder="Enter your email address" required style={{ width: '100%', padding: '15px 25px', borderRadius: '4px', border: 'none', fontSize: '1rem' }} />
            <button type="submit" className="btn btn-secondary" style={{ width: '100%', padding: '15px', fontSize: '1rem', letterSpacing: '1px' }}>Subscribe</button>
          </form>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="faq-section section-padding container">
        <div className="text-center">
          <p className="section-label" style={{ textAlign: 'center' }}>HAVE QUESTIONS?</p>
          <h2 className="section-title" style={{ textAlign: 'center' }}>Frequently Asked Questions</h2>
          <div className="faq-search flex align-center glass" style={{ maxWidth: '500px', margin: '40px auto', padding: '10px 20px', borderRadius: '30px' }}>
            <Search size={18} color="#999" />
            <input type="text" placeholder="Search keywords..." style={{ background: 'none', border: 'none', width: '100%', padding: '0 15px', outline: 'none' }} />
          </div>
        </div>

        <div className="faq-tabs flex justify-center" style={{ gap: '15px', marginBottom: '30px' }}>
          {['orders', 'gold', 'shipping'].map(tab => (
            <button
              key={tab}
              className={`btn ${activeTab === tab ? 'btn-primary' : 'btn-outline'}`}
              onClick={() => { setActiveTab(tab); setExpandedFaq(null); }}
              style={{ textTransform: 'capitalize', padding: '8px 20px' }}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="home-faq-list" style={{ maxWidth: '800px', margin: '0 auto' }}>
          {faqData[activeTab].map((faq, index) => (
            <div key={index} className="home-faq-item" style={{ borderBottom: '1px solid #eee', padding: '20px 0' }}>
              <div
                className="flex justify-between align-center"
                style={{ cursor: 'pointer' }}
                onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
              >
                <h4 style={{ fontSize: '1.2rem', color: 'var(--primary)' }}>{faq.q}</h4>
                {expandedFaq === index ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
              </div>
              {expandedFaq === index && (
                <p style={{ marginTop: '15px', color: 'var(--text-muted)', lineHeight: '1.8' }}>{faq.a}</p>
              )}
            </div>
          ))}
        </div>

        <div className="faq-footer section-padding" style={{ display: 'flex', justifyContent: 'center', width: '100%' }}>
          <div className="glass flex align-center justify-center" style={{ gap: '40px', padding: '30px 60px', borderRadius: '16px', flexWrap: 'wrap' }}>
            <div className="flex align-center" style={{ gap: '20px' }}>
              <Info size={32} color="var(--secondary)" />
              <div style={{ textAlign: 'left' }}>
                <h4 style={{ color: 'var(--primary)', margin: 0, fontSize: '1.25rem' }}>Still have questions?</h4>
                <p style={{ color: 'var(--text-muted)', margin: 0 }}>Our support team is available 24/7 to help you.</p>
              </div>
            </div>
            <button className="btn btn-secondary" style={{ padding: '12px 30px' }}>Contact Us</button>
          </div>
        </div>
      </section>

      <style>{`
        .hero {
          height: 90vh;
          min-height: 500px;
          position: relative;
          display: flex;
          align-items: center;
          color: white;
          margin-top: -10px;
          overflow: hidden;
        }
        .hero-bg {
          position: absolute;
          inset: 0;
          width: 100%;
          object-fit: cover;
          object-position: center center;
          z-index: 0;
        }
        .hero-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to bottom, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0.55) 100%);
          z-index: 1;
        }
        .hero-content { text-align: left; max-width: 800px; }
        .hero-content h1 {
          color: white;
          font-size: 5.5rem;
          margin: 10px 0 20px;
          line-height: 1;
          text-shadow: 0 2px 10px rgba(0,0,0,0.3);
        }
        .hero-content .subtitle {
          letter-spacing: 4px;
          color: var(--secondary);
          font-weight: 500;
        }
        .hero-content .description {
          font-size: 1.2rem;
          margin: 0 0 30px;
          opacity: 0.95;
          text-shadow: 0 1px 4px rgba(0,0,0,0.3);
          max-width: 550px;
        }

        .cat-icon-placeholder { margin-bottom: 20px; display: flex; justify-content: center; }
        .gold-circle, .silver-circle, .diamond-circle {
          width: 60px; height: 60px; border-radius: 50%;
        }
        .gold-circle { background: #ffd700; box-shadow: 0 0 20px rgba(255, 215, 0, 0.4); }
        .silver-circle { background: #c0c0c0; box-shadow: 0 0 20px rgba(192, 192, 192, 0.4); }
        .diamond-circle { background: #e0faff; box-shadow: 0 0 20px rgba(224, 250, 255, 0.4); }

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
        .product-info { padding: 20px; }
        .product-info h3 { margin: 10px 0; font-size: 1.25rem; }
        .price { color: var(--primary); font-weight: 700; font-size: 1.1rem; margin-bottom: 15px; }

        .bridal-banner {
          min-height: 480px;
          position: relative;
          display: flex;
          align-items: center;
          color: white;
          overflow: hidden;
        }
        .bridal-bg {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
          z-index: 0;
        }
        .bridal-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to right, rgba(0,0,0,0.65) 0%, rgba(0,0,0,0.2) 100%);
          z-index: 1;
        }
        .bridal-banner h2 { color: white; font-size: 4rem; margin-bottom: 20px; }
        .bridal-banner p { font-size: 1.3rem; margin-bottom: 30px; }

        .testimonial-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 30px; }
        .test-card { padding: 40px; border-radius: var(--radius-lg); }
        .test-text { font-style: italic; font-size: 1.1rem; line-height: 1.8; color: var(--text-dark); }
        .author-avatar {
          width: 50px; height: 50px; border-radius: 50%;
          background: var(--primary); color: white;
          display: flex; align-items: center; justify-content: center;
          font-weight: 700; font-size: 1.2rem;
        }

        .social-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 30px;
        }
        .social-item { 
          height: 600px; 
          border-radius: var(--radius-lg); 
          overflow: hidden; 
          box-shadow: var(--shadow-sm);
          transition: all 0.3s ease;
          background: #fff;
        }
        .social-item:hover {
          transform: translateY(-8px);
          box-shadow: var(--shadow-lg);
        }

        .newsletter-section { background: var(--primary); color: white; padding: 100px 0; }
        .newsletter-section h2 { color: white; margin-bottom: 20px; font-size: 2.5rem; }
        .newsletter-section p { opacity: 0.8; margin-bottom: 40px; font-size: 1.1rem; }
        .newsletter-form { gap: 15px; max-width: 600px; margin: 0 auto; }
        .newsletter-form input {
          flex: 1; padding: 15px 25px; border-radius: 4px; border: none; font-size: 1rem;
        }

        @media (max-width: 992px) {
          .hero h1 { font-size: 3.5rem; }
          .testimonial-grid { grid-template-columns: 1fr; }
          .social-grid { grid-template-columns: 1fr 1fr; }
          .newsletter-form { flex-direction: column; }
          .newsletter-form input { width: 100%; }
        }
        .features {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          background: white;
          padding: 40px;
          box-shadow: var(--shadow-md);
          border-radius: var(--radius-md);
          margin-top: -60px;
          position: relative;
          z-index: 10;
        }
        .feature-item { gap: 20px; }
        .feature-icon { width: 40px; height: 40px; }
        .section-label { text-align: left; color: var(--secondary); letter-spacing: 2px; font-weight: 600; font-size: 0.9rem; margin-bottom: 10px; display: block; }
        .section-title { text-align: left; margin-bottom: 40px; font-size: 3rem; }
        .category-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 30px;
        }
        .category-card {
          padding: 40px;
          text-align: center;
          border-radius: var(--radius-md);
          transition: all 0.3s ease;
        }
        .category-card:hover { border-color: var(--secondary); transform: translateY(-5px); }

        @media (max-width: 768px) {
          .hero-bg {
            position: absolute;
            inset: 0;
            width: 100%;
            height: 250px;
            object-fit: cover;
            object-position: center center;
            z-index: 0;
          }
          .hero {
            height: 250px !important;
            min-height: 250px !important;
            margin-top: 80px;
            align-items: center !important;
            padding-top: 0 !important;
          }
          .hero h1 { font-size: 1.5rem !important; }
          .hero > .flex { padding-left: 15px !important; padding-right: 15px !important; }
          .hero-content { padding-left: 0 !important; margin-top: 50px;}
          .hero-content .description { font-size: 1rem; }
          section.hero .hero-content .btn, .bridal-banner .btn {
            padding: 8px 16px !important;
            font-size: 0.8rem !important;
            width: fit-content !important;
            display: inline-flex !important;
          }
          .features { 
            display: flex;
            justify-content: space-between;
            gap: 5px; 
            margin-top: -20px; 
            padding: 15px 5px; 
          }
          .feature-item { flex: 1; flex-direction: row; text-align: left; gap: 5px; }
          .feature-item h4 { font-size: 0.75rem; margin: 0; line-height: 1.2; }
          .feature-item p { font-size: 0.65rem; line-height: 1.2; margin: 0; }
          .feature-icon { width: 20px; height: 20px; flex-shrink: 0; }
          .section-title { font-size: 1.5rem !important; margin-bottom: 15px !important; line-height: 1.2; }
          .category-grid { 
            display: flex;
            overflow-x: auto;
            gap: 15px; 
            padding-bottom: 10px;
            -webkit-overflow-scrolling: touch;
          }
          .category-grid::-webkit-scrollbar { display: none; }
          .category-card { flex: 0 0 120px; padding: 15px 5px; }
          .category-card h3 { font-size: 0.9rem; margin-top: 10px; margin-bottom: 5px; }
          .category-card p { font-size: 0.7rem; margin: 0; }
          .gold-circle, .silver-circle, .diamond-circle { width: 45px; height: 45px; margin: 0 auto; }
          .product-grid { grid-template-columns: 1fr 1fr; gap: 15px; }
          .product-image-container { height: 200px; }
          .product-info { padding: 15px 10px; }
          .product-info h3 { font-size: 1.1rem; }
          .categories, .featured-pieces, .testimonials, .social-feed, .newsletter-section, .faq-section { 
            padding-left: 20px !important; 
            padding-right: 20px !important; 
          }
          .bridal-banner {
            min-height: 320px;
            height: 320px;
            padding: 0;
          }
          .bridal-banner .banner-content {
            padding-left: 20px !important;
            padding-right: 20px !important;
          }
          .bridal-banner h2 { font-size: 2.2rem; }
          .bridal-banner p { font-size: 1rem; }
          .social-grid { grid-template-columns: 1fr; }
          .social-item { height: 500px; }
        }
      `}</style>
    </div>
  );
};

export default Home;
