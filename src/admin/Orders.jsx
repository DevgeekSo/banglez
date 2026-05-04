import React from 'react';
import { useApp } from '../context/AppContext';
import { MoreVertical, CheckCircle, Clock, Truck, Eye } from 'lucide-react';

const Orders = () => {
  const { orders, updateOrderStatus } = useApp();

  const getStatusColor = (status) => {
    switch (status) {
      case 'Delivered': return '#e8f5e9';
      case 'Shipped': return '#e3f2fd';
      case 'Pending': return '#fff3e0';
      default: return '#f5f5f5';
    }
  };

  const getStatusIconColor = (status) => {
    switch (status) {
      case 'Delivered': return '#4caf50';
      case 'Shipped': return '#2196f3';
      case 'Pending': return '#ff9800';
      default: return '#999';
    }
  };

  return (
    <div className="admin-orders">
      <div className="table-container glass">
        <table>
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Customer</th>
              <th>Date</th>
              <th>Total</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {orders.map(order => (
              <tr key={order.id}>
                <td className="bold">{order.id}</td>
                <td>{order.customer}</td>
                <td>{order.date}</td>
                <td>₹{order.total.toLocaleString()}</td>
                <td>
                  <span className="status-badge" style={{ background: getStatusColor(order.status), color: getStatusIconColor(order.status) }}>
                    {order.status}
                  </span>
                </td>
                <td>
                  <div className="action-btns flex">
                    <button className="icon-btn-sm" title="View Details"><Eye size={16} /></button>
                    <button className="icon-btn-sm" onClick={() => updateOrderStatus(order.id, 'Shipped')} title="Mark as Shipped"><Truck size={16} /></button>
                    <button className="icon-btn-sm" onClick={() => updateOrderStatus(order.id, 'Delivered')} title="Mark as Delivered"><CheckCircle size={16} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <style>{`
        .table-container {
          overflow-x: auto;
          border-radius: var(--radius-lg);
          padding: 10px;
        }
        table {
          width: 100%;
          border-collapse: collapse;
          text-align: left;
        }
        th {
          padding: 20px;
          border-bottom: 2px solid #f0f0f0;
          color: var(--text-muted);
          font-family: var(--font-sans);
          font-weight: 600;
          font-size: 0.85rem;
          text-transform: uppercase;
          letter-spacing: 1px;
        }
        td {
          padding: 20px;
          border-bottom: 1px solid #f0f0f0;
          font-size: 0.95rem;
        }
        .bold { font-weight: 700; color: var(--primary); }
        .status-badge {
          padding: 6px 14px;
          border-radius: 20px;
          font-size: 0.8rem;
          font-weight: 600;
        }
        .action-btns { gap: 10px; }
        .icon-btn-sm {
          padding: 8px;
          border-radius: 8px;
          background: #f8f9fa;
          color: var(--text-muted);
        }
        .icon-btn-sm:hover {
          background: var(--primary);
          color: white;
        }
      `}</style>
    </div>
  );
};

export default Orders;
