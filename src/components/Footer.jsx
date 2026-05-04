import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-content grid">
        <div className="footer-section">
          <Link to="/" className="logo" style={{ color: 'white' }}>Banglez</Link>
          <p className="footer-desc">
            Exquisite handcrafted bangles for every occasion. Our heritage meets modern design to create pieces that last a lifetime.
          </p>
          <div className="social-links flex">
            <Facebook size={20} />
            <Instagram size={20} />
            <Twitter size={20} />
          </div>
        </div>

        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">Our Story</Link></li>
            <li><Link to="/contact">Contact Us</Link></li>
            <li><Link to="/faq">FAQ</Link></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Categories</h4>
          <ul>
            <li><Link to="/shop?category=Gold">Gold Collection</Link></li>
            <li><Link to="/shop?category=Silver">Silver Collection</Link></li>
            <li><Link to="/shop?category=Diamond">Diamond Collection</Link></li>
            <li><Link to="/shop?category=Bridal">Bridal Set</Link></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Contact Us</h4>
          <div className="contact-info">
            <p className="flex align-center"><MapPin size={18} /> 123 Jewelry Lane, Mumbai, IN</p>
            <p className="flex align-center"><Phone size={18} /> +91 98765 43210</p>
            <p className="flex align-center"><Mail size={18} /> hello@banglez.com</p>
          </div>
        </div>
      </div>
      
      <div className="footer-bottom">
        <div className="container flex justify-between align-center">
          <p>&copy; 2024 Banglez. All rights reserved.</p>
          <div className="footer-legal flex">
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
          </div>
        </div>
      </div>

      <style>{`
        .footer {
          background: var(--primary);
          color: white;
          padding-top: 60px;
          margin-top: 100px;
        }
        .footer-content {
          grid-template-columns: repeat(4, 1fr);
          gap: 40px;
          padding-bottom: 60px;
        }
        .footer-desc { margin: 20px 0; opacity: 0.8; font-size: 0.9rem; }
        .social-links { gap: 15px; opacity: 0.8; }
        
        .footer-section h4 {
          color: var(--secondary);
          margin-bottom: 25px;
          font-size: 1.2rem;
        }
        .footer-section ul li { margin-bottom: 12px; }
        .footer-section ul li a { opacity: 0.8; font-size: 0.95rem; }
        .footer-section ul li a:hover { color: var(--secondary); opacity: 1; }
        
        .contact-info p { margin-bottom: 15px; gap: 10px; opacity: 0.8; font-size: 0.95rem; }
        
        .footer-bottom {
          border-top: 1px solid rgba(255,255,255,0.1);
          padding: 25px 0;
          font-size: 0.85rem;
          opacity: 0.6;
        }
        .footer-legal { gap: 30px; }

        @media (max-width: 992px) {
          .footer-content { grid-template-columns:repeat(2, 1fr); }
        }
        @media (max-width: 576px) {
          .footer-content { grid-template-columns: 1fr; }
        }
      `}</style>
    </footer>
  );
};

export default Footer;
