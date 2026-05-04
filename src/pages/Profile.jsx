import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { LogOut, User as UserIcon, Package, Settings, Heart } from 'lucide-react';

const Profile = () => {
  const { currentUser, logout, orders } = useApp();
  const navigate = useNavigate();

  useEffect(() => {
    if (!currentUser) {
      navigate('/auth');
    }
  }, [currentUser, navigate]);

  if (!currentUser) return null;

  const userOrders = orders.filter(o => o.customer === currentUser.name);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="profile-page section-padding container" style={{ marginTop: '80px', minHeight: '60vh' }}>
      <div className="profile-layout">
        
        {/* Sidebar */}
        <div className="profile-sidebar glass">
          <div className="user-info flex align-center flex-col text-center" style={{ marginBottom: '30px' }}>
            <div className="avatar">
              <UserIcon size={40} color="white" />
            </div>
            <h3>{currentUser.name}</h3>
            <p>{currentUser.email}</p>
          </div>

          <div className="profile-nav">
            <button className="nav-item active flex align-center"><UserIcon size={18} /> Account Details</button>
            <button className="nav-item flex align-center"><Package size={18} /> Order History</button>
            <button className="nav-item flex align-center"><Heart size={18} /> Wishlist</button>
            <button className="nav-item flex align-center"><Settings size={18} /> Settings</button>
            <button className="nav-item flex align-center logout-btn" onClick={handleLogout}><LogOut size={18} /> Log Out</button>
          </div>
        </div>

        {/* Content */}
        <div className="profile-content glass">
          <h2 style={{ marginBottom: '20px' }}>My Dashboard</h2>
          
          <div className="stats-grid">
            <div className="stat-card">
              <h3>{userOrders.length}</h3>
              <p>Total Orders</p>
            </div>
            <div className="stat-card">
              <h3>Member</h3>
              <p>Status</p>
            </div>
          </div>

          <div className="recent-orders" style={{ marginTop: '40px' }}>
            <h3 style={{ marginBottom: '20px' }}>Recent Orders</h3>
            {userOrders.length > 0 ? (
              <div className="order-list">
                {userOrders.map(order => (
                  <div key={order.id} className="order-item flex justify-between align-center">
                    <div>
                      <p className="order-id">Order #{order.id}</p>
                      <p className="order-date">{order.date}</p>
                    </div>
                    <div>
                      <span className={`status-badge ${order.status}`}>{order.status}</span>
                      <p className="order-total" style={{ fontWeight: 'bold', marginTop: '5px' }}>₹{order.total.toLocaleString()}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p style={{ color: 'var(--text-muted)' }}>You haven't placed any orders yet.</p>
            )}
          </div>
        </div>
      </div>

      <style>{`
        .profile-layout {
          display: grid;
          grid-template-columns: 250px 1fr;
          gap: 30px;
        }
        
        .profile-sidebar {
          padding: 30px 20px;
          border-radius: var(--radius-lg);
          height: fit-content;
        }
        
        .avatar {
          width: 80px;
          height: 80px;
          background: var(--primary);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 15px;
        }
        
        .user-info h3 { margin-bottom: 5px; }
        .user-info p { color: var(--text-muted); font-size: 0.9rem; }
        
        .profile-nav { display: flex; flex-direction: column; gap: 10px; }
        .nav-item {
          padding: 12px 15px;
          background: transparent;
          border-radius: var(--radius-sm);
          text-align: left;
          gap: 15px;
          color: var(--text-dark);
          font-weight: 500;
          font-size: 0.95rem;
        }
        .nav-item:hover { background: rgba(0,0,0,0.05); }
        .nav-item.active { background: var(--primary); color: white; }
        .logout-btn { color: #dc3545; margin-top: 20px; }
        .logout-btn:hover { background: #ffebee; }
        
        .profile-content {
          padding: 40px;
          border-radius: var(--radius-lg);
        }
        
        .stats-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 20px;
        }
        
        .stat-card {
          padding: 20px;
          border: 1px solid var(--border-color);
          border-radius: var(--radius-md);
          text-align: center;
        }
        .stat-card h3 { font-size: 1.8rem; color: var(--secondary); margin-bottom: 5px; }
        .stat-card p { color: var(--text-muted); font-size: 0.9rem; text-transform: uppercase; letter-spacing: 1px; }

        .order-item {
          padding: 15px;
          border: 1px solid var(--border-color);
          border-radius: var(--radius-md);
          margin-bottom: 15px;
        }
        .order-id { font-weight: 600; margin-bottom: 5px; }
        .order-date { font-size: 0.85rem; color: var(--text-muted); }
        .status-badge {
          padding: 4px 10px;
          border-radius: 20px;
          font-size: 0.75rem;
          font-weight: 600;
          text-transform: capitalize;
        }
        .status-badge.Processing { background: #fff3cd; color: #856404; }
        .status-badge.Shipped { background: #cce5ff; color: #004085; }
        .status-badge.Delivered { background: #d4edda; color: #155724; }

        @media (max-width: 768px) {
          .profile-layout { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  );
};

export default Profile;
