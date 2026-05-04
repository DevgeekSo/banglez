import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Ticket, Plus, Trash2, Tag } from 'lucide-react';

const Coupons = () => {
  const { coupons, addCoupon } = useApp();
  const [showAdd, setShowAdd] = useState(false);
  const [newCoupon, setNewCoupon] = useState({ code: '', discount: '', type: 'percentage' });

  const handleAdd = (e) => {
    e.preventDefault();
    addCoupon({ ...newCoupon, discount: Number(newCoupon.discount), active: true });
    setShowAdd(false);
    setNewCoupon({ code: '', discount: '', type: 'percentage' });
  };

  return (
    <div className="admin-coupons">
      <div className="page-header flex justify-between align-center" style={{ marginBottom: '30px' }}>
        <p>Manage discount codes and promotional offers.</p>
        <button className="btn btn-primary flex align-center" style={{ gap: '10px' }} onClick={() => setShowAdd(true)}>
          <Plus size={18} /> Create Coupon
        </button>
      </div>

      <div className="coupons-grid">
        {coupons.map(coupon => (
          <div key={coupon.id} className="coupon-card glass flex align-center justify-between">
            <div className="flex align-center" style={{ gap: '20px' }}>
              <div className="coupon-icon">
                <Tag size={24} color="var(--secondary)" />
              </div>
              <div>
                <h4 className="coupon-code">{coupon.code}</h4>
                <p className="coupon-desc">{coupon.discount}% Off - {coupon.type === 'percentage' ? 'Percentage' : 'Fixed Amount'}</p>
              </div>
            </div>
            
            <div className="flex align-center" style={{ gap: '30px' }}>
              <div className={`status-pill ${coupon.active ? 'active' : ''}`}>
                {coupon.active ? 'Active' : 'Inactive'}
              </div>
              <button className="icon-btn-sm danger"><Trash2 size={16} /></button>
            </div>
          </div>
        ))}
      </div>

      {showAdd && (
        <div className="modal-overlay">
          <div className="modal-content glass">
            <h3>Create New Coupon</h3>
            <form onSubmit={handleAdd}>
              <div className="form-group">
                <label>Coupon Code</label>
                <input type="text" placeholder="e.g. SAVE20" value={newCoupon.code} onChange={e => setNewCoupon({...newCoupon, code: e.target.value.toUpperCase()})} required />
              </div>
              <div className="form-grid">
                <div className="form-group">
                  <label>Discount Value</label>
                  <input type="number" value={newCoupon.discount} onChange={e => setNewCoupon({...newCoupon, discount: e.target.value})} required />
                </div>
                <div className="form-group">
                  <label>Type</label>
                  <select value={newCoupon.type} onChange={e => setNewCoupon({...newCoupon, type: e.target.value})}>
                    <option value="percentage">Percentage (%)</option>
                    <option value="fixed">Fixed Amount (₹)</option>
                  </select>
                </div>
              </div>
              <div className="modal-actions flex justify-end" style={{ gap: '15px', marginTop: '30px' }}>
                <button type="button" className="btn btn-outline" onClick={() => setShowAdd(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Create</button>
              </div>
            </form>
          </div>
        </div>
      )}

      <style>{`
        .coupons-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(350px, 1fr)); gap: 20px; }
        .coupon-card { padding: 25px; border-radius: var(--radius-md); }
        .coupon-icon {
          width: 50px; height: 50px;
          background: #fffcf0;
          border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
        }
        .coupon-code { font-family: var(--font-sans); font-weight: 800; color: var(--primary); letter-spacing: 1px; }
        .coupon-desc { font-size: 0.85rem; color: var(--text-muted); }
        
        .status-pill {
          padding: 4px 12px;
          border-radius: 20px;
          font-size: 0.75rem;
          font-weight: 700;
          background: #eee;
          color: #999;
        }
        .status-pill.active { background: #e8f5e9; color: #4caf50; }
      `}</style>
    </div>
  );
};

export default Coupons;
