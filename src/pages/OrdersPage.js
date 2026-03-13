import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/api';
import './OrdersPage.css';

const STATUS_COLORS = {
  processing: '#ff9f00', confirmed: '#2874f0', shipped: '#9c27b0',
  delivered: '#388e3c', cancelled: '#f44336'
};
const STATUS_ICONS = {
  processing: '⏳', confirmed: '✅', shipped: '🚚', delivered: '🎉', cancelled: '❌'
};

const OrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/orders/my').then(({ data }) => setOrders(data)).catch(console.error).finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="page-loader"><div className="spinner" /></div>;

  if (orders.length === 0) return (
    <div className="empty-state" style={{ marginTop: 60 }}>
      <div style={{ fontSize: 80 }}>📦</div>
      <h3>No orders yet</h3>
      <p>Your orders will appear here</p>
      <Link to="/products" className="btn btn-primary mt-2">Start Shopping</Link>
    </div>
  );

  return (
    <div className="orders-page">
      <h2>My Orders</h2>
      <div className="orders-list">
        {orders.map(order => (
          <div key={order._id} className="order-card">
            <div className="order-header">
              <div>
                <span className="order-id">Order #{order._id.slice(-8).toUpperCase()}</span>
                <span className="order-date">{new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
              </div>
              <span className="order-status" style={{ color: STATUS_COLORS[order.orderStatus] }}>
                {STATUS_ICONS[order.orderStatus]} {order.orderStatus.charAt(0).toUpperCase() + order.orderStatus.slice(1)}
              </span>
            </div>
            <div className="order-items">
              {order.items.map((item, i) => (
                <div key={i} className="order-item">
                  <img src={item.image || 'https://via.placeholder.com/60'} alt={item.name} />
                  <div>
                    <p className="order-item-name">{item.name}</p>
                    <p className="order-item-detail">Qty: {item.quantity} × ₹{item.price?.toLocaleString()}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="order-footer">
              <span className="order-total">Total: ₹{order.totalPrice?.toLocaleString()}</span>
              <span className="order-payment">{order.paymentMethod}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OrdersPage;
