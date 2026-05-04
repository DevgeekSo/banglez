import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Plus, Search, Filter, Edit2, Trash2, X, Check } from 'lucide-react';

const Products = () => {
  const { products, addProduct, categories, addCategory } = useApp();
  const [showAddModal, setShowAddModal] = useState(false);
  const [isAddingCategory, setIsAddingCategory] = useState(false);
  const [newCatInput, setNewCatInput] = useState('');
  
  const [newProduct, setNewProduct] = useState({ 
    name: '', 
    price: '', 
    category: 'Gold', 
    image: '', 
    stock: 10,
    description: '',
    specifications: ''
  });

  const handleAdd = (e) => {
    e.preventDefault();
    addProduct({ 
      ...newProduct, 
      id: Date.now(),
      price: Number(newProduct.price), 
      stock: Number(newProduct.stock),
      rating: 5.0,
      image: newProduct.image || "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=800&auto=format&fit=crop"
    });
    setShowAddModal(false);
    setNewProduct({ 
      name: '', 
      price: '', 
      category: categories[0] || 'Gold', 
      image: '', 
      stock: 10,
      description: '',
      specifications: ''
    });
  };

  const handleAddCategory = () => {
    if (newCatInput.trim()) {
      const result = addCategory(newCatInput.trim());
      if (result.success) {
        setNewProduct({ ...newProduct, category: newCatInput.trim() });
        setNewCatInput('');
        setIsAddingCategory(false);
      } else {
        alert(result.error);
      }
    }
  };

  return (
    <div className="admin-products">
      <div className="page-header flex justify-between align-center" style={{ marginBottom: '30px' }}>
        <div className="search-bar glass flex align-center" style={{ padding: '10px 20px', width: '300px', borderRadius: '30px' }}>
          <Search size={18} color="#999" style={{ marginRight: '10px' }} />
          <input type="text" placeholder="Search products..." style={{ background: 'none', border: 'none', width: '100%' }} />
        </div>
        <button className="btn btn-primary flex align-center" style={{ gap: '10px' }} onClick={() => setShowAddModal(true)}>
          <Plus size={18} /> Add Product
        </button>
      </div>

      <div className="product-list-grid">
        {products.map(product => (
          <div key={product.id} className="admin-product-card glass flex align-center justify-between">
            <div className="flex align-center" style={{ gap: '20px' }}>
              <img src={product.image} alt={product.name} className="admin-p-img" />
              <div>
                <h4 style={{ color: 'var(--primary)', marginBottom: '4px' }}>{product.name}</h4>
                <p className="category-tag">{product.category}</p>
              </div>
            </div>
            
            <div className="flex align-center" style={{ gap: '50px' }}>
              <div className="info-group">
                <p className="label">Price</p>
                <p className="value">₹{product.price.toLocaleString()}</p>
              </div>
              <div className="info-group">
                <p className="label">Stock</p>
                <p className="value" style={{ color: product.stock < 10 ? 'var(--danger)' : 'inherit' }}>{product.stock} units</p>
              </div>
              <div className="action-btns flex">
                <button className="icon-btn-sm" title="Edit"><Edit2 size={16} /></button>
                <button className="icon-btn-sm danger" title="Delete"><Trash2 size={16} /></button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {showAddModal && (
        <div className="modal-overlay">
          <div className="modal-content glass scroll-y" style={{ width: '650px', maxHeight: '90vh', overflowY: 'auto' }}>
            <div className="flex justify-between align-center" style={{ marginBottom: '25px' }}>
              <h3 style={{ margin: 0 }}>Add New Product</h3>
              <button onClick={() => setShowAddModal(false)} style={{ background: 'none', color: '#999' }}>
                <X size={24} />
              </button>
            </div>
            
            <form onSubmit={handleAdd}>
              <div className="form-group">
                <label>Product Name</label>
                <input 
                  type="text" 
                  placeholder="e.g. Royal Gold Kalla"
                  value={newProduct.name} 
                  onChange={e => setNewProduct({...newProduct, name: e.target.value})} 
                  required 
                />
              </div>

              <div className="form-grid">
                <div className="form-group">
                  <label>Price (₹)</label>
                  <input 
                    type="number" 
                    placeholder="0.00"
                    value={newProduct.price} 
                    onChange={e => setNewProduct({...newProduct, price: e.target.value})} 
                    required 
                  />
                </div>
                <div className="form-group">
                  <label>Stock Quantity</label>
                  <input 
                    type="number" 
                    placeholder="10"
                    value={newProduct.stock} 
                    onChange={e => setNewProduct({...newProduct, stock: e.target.value})} 
                    required 
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="flex justify-between align-center">
                  Category
                  {!isAddingCategory && (
                    <button 
                      type="button" 
                      onClick={() => setIsAddingCategory(true)}
                      style={{ background: 'none', color: 'var(--secondary)', fontSize: '0.8rem', fontWeight: '700' }}
                    >
                      + ADD NEW CATEGORY
                    </button>
                  )}
                </label>
                
                {isAddingCategory ? (
                  <div className="flex align-center" style={{ gap: '10px' }}>
                    <input 
                      type="text" 
                      placeholder="Enter new category name..."
                      value={newCatInput}
                      onChange={e => setNewCatInput(e.target.value)}
                      autoFocus
                    />
                    <button type="button" className="btn btn-primary" style={{ padding: '8px' }} onClick={handleAddCategory}>
                      <Check size={18} />
                    </button>
                    <button type="button" className="btn btn-outline" style={{ padding: '8px' }} onClick={() => setIsAddingCategory(false)}>
                      <X size={18} />
                    </button>
                  </div>
                ) : (
                  <select value={newProduct.category} onChange={e => setNewProduct({...newProduct, category: e.target.value})}>
                    {categories.map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                )}
              </div>

              <div className="form-group">
                <label>Image URL</label>
                <input 
                  type="text" 
                  placeholder="https://images.unsplash.com/..."
                  value={newProduct.image} 
                  onChange={e => setNewProduct({...newProduct, image: e.target.value})} 
                />
              </div>

              <div className="form-group">
                <label>Product Description</label>
                <textarea 
                  placeholder="Describe the product elegance, materials used, and heritage..."
                  value={newProduct.description} 
                  onChange={e => setNewProduct({...newProduct, description: e.target.value})}
                  style={{ height: '100px', resize: 'vertical' }}
                  required
                />
              </div>

              <div className="form-group">
                <label>Specifications</label>
                <textarea 
                  placeholder="e.g. Weight: 24g, Material: 22K Gold, Purity: 91.6%..."
                  value={newProduct.specifications} 
                  onChange={e => setNewProduct({...newProduct, specifications: e.target.value})}
                  style={{ height: '100px', resize: 'vertical' }}
                />
              </div>

              <div className="modal-actions flex justify-end" style={{ gap: '15px', marginTop: '10px' }}>
                <button type="button" className="btn btn-outline" onClick={() => setShowAddModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary" style={{ padding: '12px 30px' }}>Save Product</button>
              </div>
            </form>
          </div>
        </div>
      )}

      <style>{`
        .product-list-grid { display: flex; flex-direction: column; gap: 15px; }
        .admin-product-card { padding: 12px 25px; border-radius: var(--radius-md); border: 1px solid rgba(0,0,0,0.05); }
        .admin-p-img { width: 55px; height: 55px; border-radius: 8px; object-fit: cover; }
        .info-group .label { font-size: 0.7rem; color: var(--text-muted); text-transform: uppercase; margin-bottom: 2px; font-weight: 600; }
        .info-group .value { font-weight: 700; color: var(--primary); }
        
        .modal-overlay {
          position: fixed;
          top: 0; left: 0; width: 100%; height: 100%;
          background: rgba(0,0,0,0.6);
          backdrop-filter: blur(4px);
          display: flex; align-items: center; justify-content: center;
          z-index: 2000;
        }
        .modal-content {
          padding: 40px;
          border-radius: 24px;
          background: white;
          box-shadow: 0 20px 50px rgba(0,0,0,0.2);
        }
        .form-group { margin-bottom: 18px; }
        .form-group label { display: block; margin-bottom: 8px; font-weight: 600; font-size: 0.9rem; color: var(--primary); }
        .form-group input, .form-group select, .form-group textarea {
          width: 100%;
          padding: 12px 15px;
          border-radius: 10px;
          border: 1px solid #e0e0e0;
          font-family: inherit;
          font-size: 0.95rem;
          transition: all 0.2s ease;
        }
        .form-group input:focus, .form-group select:focus, .form-group textarea:focus {
          border-color: var(--secondary);
          box-shadow: 0 0 0 3px rgba(197, 160, 89, 0.1);
          outline: none;
        }
        .form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
        
        .icon-btn-sm { padding: 8px; border-radius: 8px; color: var(--text-muted); background: #f5f5f5; margin-left: 5px; }
        .icon-btn-sm:hover { background: var(--accent); color: var(--primary); }
        .icon-btn-sm.danger:hover { background: #fee2e2; color: var(--danger); }

        .scroll-y::-webkit-scrollbar { width: 6px; }
        .scroll-y::-webkit-scrollbar-thumb { background: #ddd; border-radius: 10px; }
      `}</style>
    </div>
  );
};

export default Products;
