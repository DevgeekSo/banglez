import React from 'react';
import { ArrowRight, Star, ShieldCheck, Heart, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

const About = () => {
  return (
    <div className="about-page container section-padding" style={{ marginTop: '80px' }}>
      <div className="about-hero flex align-center" style={{ gap: '60px', marginBottom: '100px' }}>
        <div className="about-content" style={{ flex: '1' }}>
          <p className="section-label" style={{ textAlign: 'left' }}>OUR HERITAGE</p>
          <h1 style={{ fontSize: '4rem', margin: '15px 0 25px', lineHeight: '1.1', color: 'var(--primary)' }}>Crafting Elegance Since 1995</h1>
          <p className="description" style={{ fontSize: '1.2rem', lineHeight: '1.8', color: 'var(--text-muted)', marginBottom: '30px' }}>
            Banglez was born from a passion for traditional Indian jewelry and a vision to bring timeless designs to the modern woman. 
            Every piece in our collection is a testament to the skill of our master artisans, combining centuries-old techniques with contemporary aesthetics.
          </p>
          <div className="flex align-center" style={{ gap: '20px' }}>
            <div className="stat-item">
              <h4 style={{ fontSize: '2rem', color: 'var(--secondary)', margin: 0 }}>28+</h4>
              <p style={{ margin: 0, fontSize: '0.9rem', fontWeight: '600', opacity: 0.7 }}>YEARS OF LEGACY</p>
            </div>
            <div style={{ width: '1px', height: '40px', background: '#eee' }}></div>
            <div className="stat-item">
              <h4 style={{ fontSize: '2rem', color: 'var(--secondary)', margin: 0 }}>10k+</h4>
              <p style={{ margin: 0, fontSize: '0.9rem', fontWeight: '600', opacity: 0.7 }}>HAPPY CLIENTS</p>
            </div>
          </div>
        </div>
        <div className="about-img" style={{ flex: '1', position: 'relative' }}>
          <img src="/craftsmanship.png" alt="Craftsmanship" style={{ width: '100%', borderRadius: '24px', boxShadow: '0 20px 40px rgba(0,0,0,0.15)' }} />
          <div className="glass" style={{ position: 'absolute', bottom: '-20px', left: '-20px', padding: '20px', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '15px' }}>
            <div style={{ background: 'var(--secondary)', width: '40px', height: '40px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyCenter: 'center', color: 'white' }}>
              <Sparkles size={20} />
            </div>
            <div>
              <p style={{ margin: 0, fontWeight: '700', fontSize: '0.9rem' }}>Certified Purity</p>
              <p style={{ margin: 0, fontSize: '0.8rem', opacity: 0.8 }}>100% BIS Hallmarked</p>
            </div>
          </div>
        </div>
      </div>

      <div className="values-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '30px', marginBottom: '100px' }}>
        {[
          { title: 'Purity', icon: <ShieldCheck size={32} />, text: 'We use only the finest 22K gold and ethically sourced gemstones, BIS certified for your peace of mind.' },
          { title: 'Craftsmanship', icon: <Star size={32} />, text: 'Each bangle is handcrafted by artisans who have spent decades perfecting their jewelry-making techniques.' },
          { title: 'Modernity', icon: <Heart size={32} />, text: 'While we respect tradition, our designs are evolved to complement the lifestyle of the contemporary woman.' }
        ].map((v, i) => (
          <div key={i} className="value-item glass" style={{ padding: '50px 30px', textAlign: 'center', borderRadius: '20px', border: '1px solid rgba(197, 160, 89, 0.1)' }}>
            <div style={{ color: 'var(--secondary)', marginBottom: '20px', display: 'flex', justifyContent: 'center' }}>{v.icon}</div>
            <h3 style={{ marginBottom: '15px', color: 'var(--primary)', fontSize: '1.5rem' }}>{v.title}</h3>
            <p style={{ color: 'var(--text-muted)', lineHeight: '1.7' }}>{v.text}</p>
          </div>
        ))}
      </div>

      <div className="craft-process flex align-center" style={{ gap: '80px', background: '#fcfbf7', padding: '80px 5%', borderRadius: '40px' }}>
        <div className="craft-img" style={{ flex: '1' }}>
          <img src="https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?q=80&w=800&auto=format&fit=crop" alt="Process" style={{ width: '100%', borderRadius: '24px' }} />
        </div>
        <div className="craft-content" style={{ flex: '1.2' }}>
          <p className="section-label" style={{ textAlign: 'left' }}>THE ART OF THE BANGLE</p>
          <h2 style={{ fontSize: '3rem', color: 'var(--primary)', marginBottom: '25px' }}>Meticulous Hand-Carving</h2>
          <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)', lineHeight: '1.8', marginBottom: '30px' }}>
            From the initial sketch to the final polish, our process is meticulous. We believe that a bangle is not just jewelry; it is a circle of stories, heritage, and emotion.
          </p>
          <div className="process-steps" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px' }}>
            <div>
              <h4 style={{ color: 'var(--secondary)', marginBottom: '8px' }}>01. Design</h4>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Inspired by nature and Mughal architecture.</p>
            </div>
            <div>
              <h4 style={{ color: 'var(--secondary)', marginBottom: '8px' }}>02. Molding</h4>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Precision casting and manual hammering.</p>
            </div>
            <div>
              <h4 style={{ color: 'var(--secondary)', marginBottom: '8px' }}>03. Setting</h4>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Expert placement of stones by hand.</p>
            </div>
            <div>
              <h4 style={{ color: 'var(--secondary)', marginBottom: '8px' }}>04. Finishing</h4>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Triple-coat polish for lasting brilliance.</p>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 992px) {
          .about-hero { flex-direction: column !important; text-align: center; gap: 40px !important; }
          .about-hero h1 { font-size: 2.8rem !important; }
          .about-hero .section-label { text-align: center !important; }
          .about-hero .flex { justify-content: center !important; }
          .values-grid { grid-template-columns: 1fr !important; }
          .craft-process { flex-direction: column-reverse !important; padding: 40px 20px !important; text-align: center; gap: 40px !important; }
          .craft-process .section-label { text-align: center !important; }
          .process-steps { grid-template-columns: 1fr !important; gap: 20px !important; }
          .about-img { width: 100%; max-width: 500px; margin: 0 auto; }
          .about-img .glass { left: 50% !important; transform: translateX(-50%); bottom: -30px !important; width: 80%; justify-content: center; }
        }
      `}</style>
    </div>
  );
};

export default About;
