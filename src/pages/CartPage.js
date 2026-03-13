import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import { toast } from 'react-toastify';
import './CartPage.css';

const CartPage = () => {
  const { cart, updateQuantity, removeFromCart, loading } = useCart();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [placing, setPlacing] = useState(false);

  if (!isAuthenticated) {
    return (
      <div className="empty-state" style={{ marginTop: 60 }}>
        <h3>Please login to view your cart</h3>
        <Link to="/login" className="btn btn-primary mt-2">Login</Link>
      </div>
    );
  }

  if (cart.items.length === 0) {
    return (
      <div className="empty-state" style={{ marginTop: 60 }}>
        <div style={{ fontSize: 80 }}>🛒</div>
        <h3>Your cart is empty!</h3>
        <p>Add items to get started</p>
        <Link to="/products" className="btn btn-primary mt-2">Shop Now</Link>
      </div>
    );
  }

  const delivery = cart.totalPrice >= 500 ? 0 : 40;
  const total = cart.totalPrice + delivery;

  const handlePlaceOrder = async () => {
    setPlacing(true);
    try {
      await api.post('/orders', {
        shippingAddress: { street: '123 Main St', city: 'Mumbai', state: 'Maharashtra', pincode: '400001' },
        paymentMethod: 'COD'
      });
      toast.success('Order placed successfully! 🎉');
      navigate('/orders');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to place order');
    } finally {
      setPlacing(false);
    }
  };

  return (
    <div className="cart-page">
      <div className="cart-container">
        {/* Cart Items */}
        <div className="cart-items">
          <div className="cart-header">
            <h2>My Cart ({cart.totalItems} items)</h2>
          </div>
          {cart.items.map(item => (
            <div key={item._id} className="cart-item">
              <Link to={`/products/${item.product?._id}`}>
                <img
                  src={item.product?.images?.[0] || 'https://via.placeholder.com/100'}
                  alt={item.product?.name}
                  className="cart-item-img"
                />
              </Link>
              <div className="cart-item-info">
                <Link to={`/products/${item.product?._id}`} className="cart-item-name">
                  {item.product?.name}
                </Link>
                <p className="cart-item-brand">{item.product?.brand}</p>
                <div className="cart-item-price">
                  <span className="item-price">₹{item.price?.toLocaleString()}</span>
                  {item.product?.originalPrice > item.price && (
                    <span className="item-original">₹{item.product.originalPrice?.toLocaleString()}</span>
                  )}
                </div>
                <p className="free-text">Free Delivery</p>
              </div>
              <div className="cart-item-actions">
                <div className="qty-controls">
                  <button onClick={() => updateQuantity(item._id, item.quantity - 1)} disabled={loading}>−</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => updateQuantity(item._id, item.quantity + 1)} disabled={loading || item.quantity >= (item.product?.stock || 10)}>+</button>
                </div>
                <button className="remove-btn" onClick={() => removeFromCart(item._id)} disabled={loading}>
                  Remove
                </button>
              </div>
            </div>
          ))}
          <div className="cart-footer">
            <button className="btn btn-primary btn-lg" onClick={handlePlaceOrder} disabled={placing}>
              {placing ? 'Placing Order...' : 'Place Order'}
            </button>
          </div>
        </div>

        {/* Price Summary */}
        <div className="price-summary">
          <h3>PRICE DETAILS</h3>
          <div className="price-row">
            <span>Price ({cart.totalItems} items)</span>
            <span>₹{cart.totalPrice?.toLocaleString()}</span>
          </div>
          <div className="price-row">
            <span>Delivery Charges</span>
            <span className={delivery === 0 ? 'text-green' : ''}>
              {delivery === 0 ? '✅ Free' : `₹${delivery}`}
            </span>
          </div>
          <div className="price-divider" />
          <div className="price-row total-row">
            <span>Total Amount</span>
            <span>₹{total?.toLocaleString()}</span>
          </div>
          {cart.totalPrice > 0 && (
            <p className="savings-text">
              You save ₹{(cart.items.reduce((acc, i) => acc + ((i.product?.originalPrice || i.price) - i.price) * i.quantity, 0)).toLocaleString()}!
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default CartPage;
