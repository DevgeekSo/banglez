import React from 'react';
import { useApp } from '../context/AppContext';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { IndianRupee, ShoppingCart, Users, Package } from 'lucide-react';

const Dashboard = () => {
  const { orders, products, users } = useApp();

  const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0);
  
  const salesData = [
    { name: 'Mon', sales: 45000 },
    { name: 'Tue', sales: 62000 },
    { name: 'Wed', sales: 38000 },
    { name: 'Thu', sales: 115000 },
    { name: 'Fri', sales: 22000 },
    { name: 'Sat', sales: 85000 },
    { name: 'Sun', sales: 54000 },
  ];

  const categoryData = [
    { name: 'Gold', value: 400, color: '#c5a059' },
    { name: 'Silver', value: 300, color: '#999' },
    { name: 'Diamond', value: 200, color: '#4a90e2' },
    { name: 'Brass', value: 150, color: '#d0021b' },
  ];

  const stats = [
    { label: 'Total Revenue', value: `₹${totalRevenue.toLocaleString()}`, icon: IndianRupee, color: '#e3f2fd', iconColor: '#2196f3' },
    { label: 'Total Orders', value: orders.length, icon: ShoppingCart, color: '#f3e5f5', iconColor: '#9c27b0' },
    { label: 'Active Users', value: users.length, icon: Users, color: '#e8f5e9', iconColor: '#4caf50' },
    { label: 'Products', value: products.length, icon: Package, color: '#fff3e0', iconColor: '#ff9800' },
  ];

  return (
    <div className="admin-dashboard">
      <div className="stats-grid">
        {stats.map((stat, i) => (
          <div key={i} className="stat-card glass">
            <div>
              <p className="stat-label">{stat.label}</p>
              <h3 className="stat-value">{stat.value}</h3>
            </div>
            <div className="stat-icon" style={{ background: stat.color, color: stat.iconColor }}>
              <stat.icon size={24} />
            </div>
          </div>
        ))}
      </div>

      <div className="charts-grid">
        <div className="chart-card glass">
          <h3>Weekly Sales</h3>
          <div style={{ height: '300px', width: '100%' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={salesData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="sales" fill="var(--secondary)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="chart-card glass">
          <h3>By Category</h3>
          <div style={{ height: '300px', width: '100%' }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={categoryData} innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <style>{`
        .stats-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 25px;
          margin-bottom: 40px;
        }
        .stat-card {
          padding: 25px;
          border-radius: var(--radius-md);
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .stat-label { font-size: 0.9rem; opacity: 0.7; margin-bottom: 5px; }
        .stat-value { font-size: 1.5rem; color: var(--text-dark); }
        .stat-icon {
          width: 48px;
          height: 48px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        
        .charts-grid {
          display: grid;
          grid-template-columns: 2fr 1fr;
          gap: 25px;
        }
        .chart-card {
          padding: 30px;
          border-radius: var(--radius-lg);
        }
        .chart-card h3 { margin-bottom: 25px; font-size: 1.2rem; }

        @media (max-width: 1200px) {
          .stats-grid { grid-template-columns: repeat(2, 1fr); }
          .charts-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  );
};

export default Dashboard;
