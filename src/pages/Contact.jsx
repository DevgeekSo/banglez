import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="contact-page container section-padding" style={{ marginTop: '80px' }}>
      <p className="subtitle">CONTACT US</p>
      <h1>Get in Touch</h1>
      
      <div className="contact-grid">
        <div className="contact-info-panel glass">
          <div className="info-item flex align-center">
            <MapPin className="info-icon" />
            <div>
              <h3>Our Showroom</h3>
              <p>456 Artisan Plaza, Golden Circle, Mumbai 400001, India</p>
            </div>
          </div>
          <div className="info-item flex align-center">
            <Phone className="info-icon" />
            <div>
              <h3>Call Us</h3>
              <p>+91 98765 43210</p>
              <p>+91 22 1234 5678</p>
            </div>
          </div>
          <div className="info-item flex align-center">
            <Mail className="info-icon" />
            <div>
              <h3>Email Us</h3>
              <p>hello@banglez.com</p>
              <p>support@banglez.com</p>
            </div>
          </div>
          <div className="info-item flex align-center">
            <Clock className="info-icon" />
            <div>
              <h3>Store Hours</h3>
              <p>Mon - Sat: 10:00 AM - 8:00 PM</p>
              <p>Sun: 11:00 AM - 6:00 PM</p>
            </div>
          </div>
        </div>

        <div className="contact-form-panel glass">
          <h2>Send us a message</h2>
          <form onSubmit={handleSubmit} className="contact-form">
            <div className="form-grid">
              <div className="form-group">
                <label>Your Name</label>
                <input type="text" placeholder="John Doe" required />
              </div>
              <div className="form-group">
                <label>Email Address</label>
                <input type="email" placeholder="john@example.com" required />
              </div>
            </div>
            <div className="form-group">
              <label>Subject</label>
              <select>
                <option>General Inquiry</option>
                <option>Custom Jewelry Order</option>
                <option>Order Status</option>
                <option>Wholesale</option>
              </select>
            </div>
            <div className="form-group">
              <label>Message</label>
              <textarea placeholder="Tell us what you're thinking about..." required style={{ height: '150px' }}></textarea>
            </div>
            <button type="submit" className="btn btn-primary flex align-center justify-center" style={{ gap: '10px', width: '100%' }}>
              <Send size={18} /> {submitted ? 'Sent Successfully!' : 'Send Message'}
            </button>
          </form>
        </div>
      </div>

      <div className="map-container glass" style={{ marginTop: '60px', padding: '15px', borderRadius: '24px', border: '1px solid rgba(197, 160, 89, 0.1)' }}>
        <div style={{ height: '450px', borderRadius: '16px', overflow: 'hidden' }}>
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3771.6574921648!2d72.8252271!3d18.9918235!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7ce0e092f6b3f%3A0xc34571c4c8f5e1f6!2sMumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1714815000000!5m2!1sen!2sin" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen="" 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            title="Our Location"
          ></iframe>
        </div>
      </div>

      <style>{`
        .contact-page h1 { font-size: 3.5rem; margin-bottom: 50px; }
        .contact-page .subtitle { color: var(--secondary); letter-spacing: 3px; font-weight: 600; text-align: center; margin-bottom: 10px; }
        .contact-page > h1 { text-align: center; }

        .contact-grid { display: grid; grid-template-columns: 1fr 1.5fr; gap: 40px; margin-bottom: 60px; }
        .contact-info-panel { padding: 40px; display: flex; flex-direction: column; gap: 30px; }
        .info-item { gap: 20px; }
        .info-icon { color: var(--secondary); flex-shrink: 0; width: 24px; height: 24px; }
        .info-item h3 { font-size: 1.1rem; margin-bottom: 5px; }

        .contact-form-panel { padding: 40px; }
        .contact-form-panel h2 { margin-bottom: 30px; }
        .contact-form { display: flex; flex-direction: column; gap: 20px; }
        .form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
        .form-group label { display: block; margin-bottom: 8px; font-weight: 600; font-size: 0.9rem; }
        .form-group input, .form-group select, .form-group textarea {
          width: 100%; padding: 12px; border-radius: 8px; border: 1px solid var(--border-color); background: #fcfcfc;
        }

        .map-placeholder { margin-top: 40px; text-align: center; }
        .map-placeholder h3 { margin-bottom: 20px; }

        @media (max-width: 992px) {
          .contact-grid { grid-template-columns: 1fr; }
          .form-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  );
};

export default Contact;
