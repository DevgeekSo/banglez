import React from 'react';
import { useApp } from '../context/AppContext';
import { Trash2, Plus, Minus, ShoppingBag, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

const Cart = () => {
  const { cart, removeFromCart, addToCart } = useApp();
  
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shipping = subtotal > 5000 ? 0 : 250;
  const total = subtotal + shipping;

  if (cart.length === 0) {
    return (
      <div className="cart-empty container section-padding flex flex-col align-center justify-center" style={{ marginTop: '100px', height: '50vh' }}>
        <ShoppingBag size={64} color="var(--border-color)" />
        <h2 style={{ margin: '20px 0' }}>Your cart is empty</h2>
        <Link to="/shop" className="btn btn-primary">Start Shopping</Link>
      </div>
    );
  }

  return (
    <div className="cart-page container section-padding" style={{ marginTop: '80px' }}>
      <h1 className="section-title" style={{ textAlign: 'left' }}>Your Shopping Bag</h1>
      
      <div className="cart-layout">
        <div className="cart-items">
          {cart.map(item => (
            <div key={item.id} className="cart-item glass flex align-center justify-between">
              <div className="flex align-center" style={{ gap: '20px' }}>
                <img src={item.image} alt={item.name} className="cart-img" />
                <div>
                  <h3>{item.name}</h3>
                  <p className="category-tag">{item.category}</p>
                  <p className="item-price">₹{item.price.toLocaleString()}</p>
                </div>
              </div>
              
              <div className="flex align-center" style={{ gap: '30px' }}>
                <div className="quantity-controls flex align-center">
                  {/* For simplicity in this mock, we just use addToCart for plus */}
                  <button onClick={() => addToCart(item)}><Plus size={16} /></button>
                  <span>{item.quantity}</span>
                  <button onClick={() => {/* Logic to decrement */}}><Minus size={16} /></button>
                </div>
                <button className="remove-btn" onClick={() => removeFromCart(item.id)}>
                  <Trash2 size={20} />
                </button>
              </div>
            </div>
          ))}
          <Link to="/shop" className="flex align-center" style={{ gap: '10px', marginTop: '20px', color: 'var(--primary)', fontWeight: 600 }}>
            <ArrowLeft size={18} /> Continue Shopping
          </Link>
        </div>

        <div className="cart-summary glass">
          <h3>Order Summary</h3>
          <div className="summary-row flex justify-between">
            <span>Subtotal</span>
            <span>₹{subtotal.toLocaleString()}</span>
          </div>
          <div className="summary-row flex justify-between">
            <span>Shipping</span>
            <span>{shipping === 0 ? 'FREE' : `₹${shipping}`}</span>
          </div>
          <div className="summary-divider"></div>
          <div className="summary-row flex justify-between total">
            <span>Total</span>
            <span>₹{total.toLocaleString()}</span>
          </div>
          <button className="btn btn-primary checkout-btn" onClick={() => alert('Order Placed Successfully!')}>
            Proceed to Checkout
          </button>
        </div>
      </div>

      <style>{`
        .cart-layout {
          display: grid;
          grid-template-columns: 1fr 350px;
          gap: 40px;
          margin-top: 40px;
        }
        .cart-item {
          padding: 20px;
          border-radius: var(--radius-md);
          margin-bottom: 20px;
        }
        .cart-img {
          width: 100px;
          height: 100px;
          object-fit: cover;
          border-radius: var(--radius-sm);
        }
        .quantity-controls {
          background: #f0f0f0;
          border-radius: 20px;
          padding: 5px 15px;
          gap: 15px;
        }
        .remove-btn { color: #ccc; }
        .remove-btn:hover { color: var(--danger); }
        
        .cart-summary {
          padding: 30px;
          border-radius: var(--radius-lg);
          height: fit-content;
        }
        .cart-summary h3 { margin-bottom: 25px; border-bottom: 1px solid var(--border-color); padding-bottom: 10px; }
        .summary-row { margin-bottom: 15px; font-weight: 500; }
        .summary-divider { height: 1px; background: var(--border-color); margin: 20px 0; }
        .total { font-size: 1.25rem; font-weight: 700; color: var(--primary); }
        .checkout-btn { width: 100%; margin-top: 30px; }

        @media (max-width: 992px) {
          .cart-layout { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  );
};

export default Cart;
