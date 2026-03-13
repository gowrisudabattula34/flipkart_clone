import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/api';
import ProductCard from '../components/Products/ProductCard';
import '../components/Products/Products.css';
import './HomePage.css';

const BANNERS = [
  { bg: 'linear-gradient(135deg, #1a237e 0%, #283593 100%)', title: 'Electronics Fest', sub: 'Up to 70% off on Mobiles, Laptops & More', cta: 'Shop Now', cat: 'Electronics', color: '#fff' },
  { bg: 'linear-gradient(135deg, #b71c1c 0%, #c62828 100%)', title: 'Fashion Week', sub: 'Trendy outfits at incredible prices', cta: 'Explore', cat: 'Fashion', color: '#fff' },
  { bg: 'linear-gradient(135deg, #1b5e20 0%, #2e7d32 100%)', title: 'Home & Living', sub: 'Transform your home with style', cta: 'Discover', cat: 'Home', color: '#fff' },
];

const CATEGORIES = [
  { name: 'Mobiles', icon: '📱', cat: 'Electronics', sub: 'Smartphones' },
  { name: 'Laptops', icon: '💻', cat: 'Electronics', sub: 'Laptops' },
  { name: 'Fashion', icon: '👗', cat: 'Fashion' },
  { name: 'Home', icon: '🏠', cat: 'Home' },
  { name: 'Books', icon: '📚', cat: 'Books' },
  { name: 'Cameras', icon: '📷', cat: 'Electronics', sub: 'Cameras' },
  { name: 'Toys', icon: '🎮', cat: 'Toys' },
  { name: 'Health', icon: '💪', cat: 'Health' },
];

const HomePage = () => {
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeBanner, setActiveBanner] = useState(0);

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const { data } = await api.get('/products', { params: { limit: 8, sort: 'popularity' } });
        setFeatured(data.products);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchFeatured();
  }, []);

  useEffect(() => {
    const timer = setInterval(() => setActiveBanner(b => (b + 1) % BANNERS.length), 4000);
    return () => clearInterval(timer);
  }, []);

  const banner = BANNERS[activeBanner];

  return (
    <div className="home-page">
      {/* Hero Banner */}
      <div className="hero-banner" style={{ background: banner.bg }}>
        <div className="hero-content">
          <h1 style={{ color: banner.color }}>{banner.title}</h1>
          <p style={{ color: banner.color }}>{banner.sub}</p>
          <Link to={`/products?category=${banner.cat}`} className="btn btn-secondary btn-lg hero-cta">
            {banner.cta} →
          </Link>
        </div>
        <div className="banner-dots">
          {BANNERS.map((_, i) => (
            <span key={i} className={`dot ${activeBanner === i ? 'active' : ''}`} onClick={() => setActiveBanner(i)} />
          ))}
        </div>
      </div>

      {/* Categories */}
      <div className="home-section">
        <div className="categories-grid">
          {CATEGORIES.map(c => (
            <Link
              key={c.name}
              to={`/products?category=${c.cat}${c.sub ? `&subcategory=${c.sub}` : ''}`}
              className="category-card"
            >
              <span className="category-icon">{c.icon}</span>
              <span className="category-name">{c.name}</span>
            </Link>
          ))}
        </div>
      </div>

      {/* Featured Products */}
      <div className="home-section">
        <div className="section-header">
          <h2>🔥 Top Deals</h2>
          <Link to="/products" className="view-all">View All →</Link>
        </div>
        {loading ? (
          <div className="page-loader"><div className="spinner" /></div>
        ) : (
          <div className="products-grid products-grid-large">
            {featured.map(p => <ProductCard key={p._id} product={p} />)}
          </div>
        )}
      </div>

      {/* Promo Banners */}
      <div className="home-section promo-grid">
        {[
          { bg: '#fff3e0', color: '#e65100', title: 'Electronics Sale', sub: 'Up to 60% off', cat: 'Electronics', emoji: '⚡' },
          { bg: '#e8f5e9', color: '#1b5e20', title: 'Fashion Week', sub: 'New arrivals', cat: 'Fashion', emoji: '✨' },
          { bg: '#e3f2fd', color: '#0d47a1', title: 'Home & Living', sub: 'Best prices', cat: 'Home', emoji: '🏡' },
        ].map(b => (
          <Link key={b.cat} to={`/products?category=${b.cat}`} className="promo-card" style={{ background: b.bg }}>
            <span style={{ fontSize: 36 }}>{b.emoji}</span>
            <div>
              <h3 style={{ color: b.color }}>{b.title}</h3>
              <p style={{ color: b.color, opacity: 0.8 }}>{b.sub}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default HomePage;
