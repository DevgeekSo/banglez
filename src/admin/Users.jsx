import React from 'react';
import { useApp } from '../context/AppContext';
import { User, ShoppingCart, Heart, MessageSquare } from 'lucide-react';

const AdminUsers = () => {
  const { users } = useApp();

  return (
    <div className="admin-users">
      <div className="user-cards-grid">
        {users.map(user => (
          <div key={user.id} className="user-detail-card glass">
            <div className="user-card-header flex align-center justify-between">
              <div className="flex align-center" style={{ gap: '15px' }}>
                <div className="user-avatar">{user.name.charAt(0)}</div>
                <div>
                  <h4>{user.name}</h4>
                  <p className="user-email">{user.email}</p>
                </div>
              </div>
              <span className="id-badge">#{user.id}</span>
            </div>
            
            <div className="user-info-rows">
              <p className="flex justify-between"><span>Phone:</span> <strong>{user.phone}</strong></p>
              <p className="flex justify-between"><span>Joined:</span> <strong>{user.joinDate}</strong></p>
            </div>

            <div className="activity-stats">
              <h5>Recent Activity</h5>
              <div className="activity-grid">
                <div className="act-item">
                  <ShoppingCart size={18} color="#4caf50" />
                  <span className="count">{user.activities.addedToCart}</span>
                  <span className="label">Cart</span>
                </div>
                <div className="act-item">
                  <Heart size={18} color="#ff4757" />
                  <span className="count">{user.activities.wishlist}</span>
                  <span className="label">Wishlist</span>
                </div>
                <div className="act-item">
                  <MessageSquare size={18} color="#2196f3" />
                  <span className="count">{user.activities.reviews}</span>
                  <span className="label">Reviews</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <style>{`
        .user-cards-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(400px, 1fr));
          gap: 25px;
        }
        .user-detail-card { padding: 30px; border-radius: var(--radius-lg); }
        .user-avatar {
          width: 50px; height: 50px;
          background: var(--primary);
          color: white;
          border-radius: 12px;
          display: flex; align-items: center; justify-content: center;
          font-size: 1.2rem; font-weight: 700;
        }
        .user-email { font-size: 0.85rem; color: var(--text-muted); }
        .id-badge { font-size: 0.75rem; background: #eee; padding: 4px 8px; border-radius: 4px; color: #666; font-weight: 600; }
        
        .user-info-rows { margin: 25px 0; border-top: 1px solid #f0f0f0; border-bottom: 1px solid #f0f0f0; padding: 15px 0; }
        .user-info-rows p { margin-bottom: 8px; font-size: 0.9rem; }
        
        .activity-stats h5 { margin-bottom: 15px; color: var(--text-muted); font-family: var(--font-sans); text-transform: uppercase; font-size: 0.75rem; letter-spacing: 1px; }
        .activity-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 15px; }
        .act-item {
          background: #f8f9fa;
          padding: 15px;
          border-radius: 12px;
          display: flex; flex-direction: column; align-items: center;
          gap: 5px;
        }
        .act-item .count { font-size: 1.1rem; font-weight: 700; color: var(--primary); }
        .act-item .label { font-size: 0.75rem; color: var(--text-muted); font-weight: 600; }

        @media (max-width: 576px) {
          .user-cards-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  );
};

export default AdminUsers;
