import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Search, Info } from 'lucide-react';

const FAQ = () => {
  const [activeTab, setActiveTab] = useState('orders');
  const [expandedIndex, setExpandedIndex] = useState(null);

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

  const toggleExpand = (index) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  return (
    <div className="faq-page container section-padding" style={{ marginTop: '80px' }}>
      <div className="faq-header text-center">
        <p className="subtitle">HAVE QUESTIONS?</p>
        <h1>Frequently Asked Questions</h1>
        <div className="faq-search flex align-center glass" style={{ maxWidth: '500px', margin: '40px auto', padding: '10px 20px', borderRadius: '30px' }}>
          <Search size={18} color="#999" />
          <input type="text" placeholder="Search keywords..." style={{ background: 'none', border: 'none', width: '100%', padding: '0 15px' }} />
        </div>
      </div>

      <div className="faq-tabs flex justify-center" style={{ gap: '20px', marginBottom: '40px' }}>
        {['orders', 'gold', 'shipping'].map(tab => (
          <button 
            key={tab} 
            className={`btn ${activeTab === tab ? 'btn-primary' : 'btn-outline'}`}
            onClick={() => { setActiveTab(tab); setExpandedIndex(null); }}
            style={{ textTransform: 'capitalize' }}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="faq-list glass" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
        {faqData[activeTab].map((item, index) => (
          <div key={index} className="faq-item" style={{ borderBottom: index < faqData[activeTab].length - 1 ? '1px solid #f0f0f0' : 'none', padding: '20px 0' }}>
            <div className="flex justify-between align-center" onClick={() => toggleExpand(index)} style={{ cursor: 'pointer' }}>
              <h3 style={{ fontSize: '1.1rem', color: 'var(--primary)' }}>{item.q}</h3>
              {expandedIndex === index ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
            </div>
            {expandedIndex === index && (
              <div className="faq-answer" style={{ marginTop: '15px', color: 'var(--text-muted)', lineHeight: '1.8' }}>
                {item.a}
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="faq-footer section-padding text-center">
        <div className="glass flex align-center justify-center" style={{ gap: '20px', padding: '30px', display: 'inline-flex', borderRadius: '12px' }}>
          <Info size={30} color="var(--secondary)" />
          <div style={{ textAlign: 'left' }}>
            <h4>Still have questions?</h4>
            <p>Our support team is available 24/7 to help you.</p>
          </div>
          <button className="btn btn-secondary">Contact Us</button>
        </div>
      </div>

      <style>{`
        .faq-page h1 { font-size: 3.5rem; margin-bottom: 20px; }
        .faq-page .subtitle { color: var(--secondary); letter-spacing: 3px; font-weight: 600; }
        .text-center { text-align: center; }
        .faq-item h3:hover { color: var(--secondary) !important; }
      `}</style>
    </div>
  );
};

export default FAQ;
