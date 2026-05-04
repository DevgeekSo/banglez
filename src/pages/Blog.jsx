import React from 'react';
import { Calendar, User, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Blog = () => {
  const posts = [
    {
      id: 1,
      title: "How to Style Gold Bangles with Modern Outfits",
      excerpt: "Traditional gold jewelry is finding its way into everyday wear. Learn how to mix and match for a contemporary look.",
      date: "Oct 24, 2024",
      author: "Aditi Rao",
      image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=800&auto=format&fit=crop"
    },
    {
      id: 2,
      title: "The Heritage of Temple Jewelry: A Deep Dive",
      excerpt: "Temple jewelry is a rich tradition with deep mythological roots. We explore the history behind these intricate designs.",
      date: "Nov 02, 2024",
      author: "Vikram Sethi",
      image: "https://images.unsplash.com/photo-1515562141207-7a18b5ce7142?q=80&w=800&auto=format&fit=crop"
    },
    {
      id: 3,
      title: "Sustainable Jewelry: Our Ethical Sourcing Pledge",
      excerpt: "We believe in beauty that's kind. Read about our journey towards 100% ethically sourced gold and diamonds.",
      date: "Nov 15, 2024",
      author: "Meera Gupta",
      image: "https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?q=80&w=800&auto=format&fit=crop"
    }
  ];

  return (
    <div className="blog-page container section-padding" style={{ marginTop: '80px' }}>
      <p className="section-label">OUR JOURNAL</p>
      <h1 className="section-title" style={{ textAlign: 'center', fontSize: '3.5rem' }}>Stories & Styling</h1>
      
      <div className="blog-grid" style={{ marginTop: '50px' }}>
        {posts.map(post => (
          <div key={post.id} className="blog-card glass">
            <div className="blog-img">
              <img src={post.image} alt={post.title} />
              <div className="blog-cat">STYLING</div>
            </div>
            <div className="blog-content">
              <div className="blog-meta flex align-center" style={{ gap: '20px', marginBottom: '15px' }}>
                <span className="flex align-center" style={{ gap: '8px', fontSize: '0.85rem' }}><Calendar size={14} /> {post.date}</span>
                <span className="flex align-center" style={{ gap: '8px', fontSize: '0.85rem' }}><User size={14} /> {post.author}</span>
              </div>
              <h3>{post.title}</h3>
              <p className="excerpt">{post.excerpt}</p>
              <Link to={`/blog/${post.id}`} className="read-more-btn flex align-center" style={{ gap: '10px' }}>
                Read More <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        ))}
      </div>

      <div className="pagination-info text-center" style={{ marginTop: '60px' }}>
        <button className="btn btn-outline">Load More Articles</button>
      </div>

      <style>{`
        .blog-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 40px; }
        .blog-card { overflow: hidden; border-radius: var(--radius-lg); transition: all 0.3s ease; }
        .blog-card:hover { transform: translateY(-5px); box-shadow: var(--shadow-md); }
        .blog-card:hover h3 { color: var(--secondary); }
        
        .blog-img { height: 250px; overflow: hidden; position: relative; }
        .blog-img img { width: 100%; height: 100%; object-fit: cover; }
        .blog-cat {
          position: absolute; top: 20px; left: 20px;
          background: var(--secondary); color: white;
          padding: 5px 15px; border-radius: 20px; font-size: 0.75rem; font-weight: 700;
        }
        
        .blog-content { padding: 30px; }
        .blog-content h3 { margin-bottom: 20px; line-height: 1.4; }
        .excerpt { color: var(--text-muted); font-size: 0.95rem; line-height: 1.8; margin-bottom: 25px; }
        .read-more-btn { font-weight: 700; color: var(--primary); text-transform: uppercase; font-size: 0.85rem; letter-spacing: 1px; }

        @media (max-width: 992px) {
          .blog-grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 768px) {
          .blog-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  );
};

export default Blog;
