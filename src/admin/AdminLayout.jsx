import React from 'react';
import { NavLink, Outlet, Link } from 'react-router-dom';
import { LayoutDashboard, ShoppingCart, Package, Users, Ticket, ArrowLeft } from 'lucide-react';

const AdminLayout = () => {
  return (
    <div className="admin-layout">
      {/* Sidebar */}
      <aside className="admin-sidebar">
        <div className="sidebar-header">
          <Link to="/" className="back-link flex align-center">
            <ArrowLeft size={16} /> Back to Store
          </Link>
          <h2>Banglez</h2>
          <p>Admin Panel</p>
        </div>
        
        <nav className="sidebar-nav">
          <NavLink to="/admin" end className={({ isActive }) => isActive ? 'active' : ''}>
            <LayoutDashboard size={20} /> Dashboard
          </NavLink>
          <NavLink to="/admin/orders" className={({ isActive }) => isActive ? 'active' : ''}>
            <ShoppingCart size={20} /> Orders
          </NavLink>
          <NavLink to="/admin/products" className={({ isActive }) => isActive ? 'active' : ''}>
            <Package size={20} /> Products
          </NavLink>
          <NavLink to="/admin/users" className={({ isActive }) => isActive ? 'active' : ''}>
            <Users size={20} /> Users
          </NavLink>
          <NavLink to="/admin/coupons" className={({ isActive }) => isActive ? 'active' : ''}>
            <Ticket size={20} /> Coupons
          </NavLink>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="admin-main">
        <header className="admin-header glass">
          <h1>Dashboard</h1>
          <div className="user-profile flex align-center">
            <span>Admin User</span>
            <div className="avatar">A</div>
          </div>
        </header>
        <div className="admin-content-area">
          <Outlet />
        </div>
      </main>

      <style>{`
        .admin-layout {
          display: flex;
          min-height: 100vh;
          background: #f8f9fa;
        }
        .admin-sidebar {
          width: 260px;
          background: var(--primary);
          color: white;
          padding: 30px 0;
          position: fixed;
          height: 100vh;
          z-index: 100;
        }
        .sidebar-header { padding: 0 30px 40px; }
        .back-link { font-size: 0.8rem; color: var(--secondary); margin-bottom: 20px; gap: 8px; }
        .sidebar-header h2 { color: white; margin-bottom: 5px; }
        .sidebar-header p { opacity: 0.6; font-size: 0.85rem; }
        
        .sidebar-nav { display: flex; flex-direction: column; gap: 5px; }
        .sidebar-nav a {
          display: flex;
          align-items: center;
          gap: 15px;
          padding: 15px 30px;
          color: rgba(255,255,255,0.7);
          font-weight: 500;
          transition: all 0.3s ease;
        }
        .sidebar-nav a:hover, .sidebar-nav a.active {
          color: white;
          background: rgba(255,255,255,0.1);
          border-left: 4px solid var(--secondary);
        }
        
        .admin-main { flex: 1; margin-left: 260px; }
        .admin-header {
          padding: 20px 40px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          position: sticky;
          top: 0;
          z-index: 50;
        }
        .admin-header h1 { font-size: 1.5rem; margin: 0; }
        .user-profile { gap: 15px; }
        .avatar {
          width: 36px;
          height: 36px;
          background: var(--secondary);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
        }
        .admin-content-area { padding: 40px; }

        @media (max-width: 992px) {
          .admin-sidebar { width: 80px; }
          .admin-sidebar h2, .admin-sidebar p, .sidebar-nav a span { display: none; }
          .admin-main { margin-left: 80px; }
          .sidebar-nav a { justify-content: center; padding: 20px; }
        }
      `}</style>
    </div>
  );
};

export default AdminLayout;
