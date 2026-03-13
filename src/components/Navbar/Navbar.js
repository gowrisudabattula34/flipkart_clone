import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import './Navbar.css';

const Navbar = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const { cart } = useCart();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handler = (e) => { if (!dropdownRef.current?.contains(e.target)) setDropdownOpen(false); };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
  };

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        {/* Logo */}
        <Link to="/" className="navbar-logo">
          <span className="logo-text">Flipkart</span>
          <span className="logo-tagline">
            <em>Explore</em> <span>Plus+</span>
          </span>
        </Link>

        {/* Search */}
        <form className="navbar-search" onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="Search for products, brands and more"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
          />
          <button type="submit" className="search-btn">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" width="18" height="18">
              <circle cx="11" cy="11" r="8"/>
              <path d="m21 21-4.35-4.35"/>
            </svg>
          </button>
        </form>

        {/* Actions */}
        <div className="navbar-actions">
          {isAuthenticated ? (
            <div className="user-dropdown" ref={dropdownRef}>
              <button className="nav-btn user-btn" onClick={() => setDropdownOpen(!dropdownOpen)}>
                <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z"/>
                </svg>
                <span>{user?.name?.split(' ')[0]}</span>
                <svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14">
                  <path d="M6 9l6 6 6-6"/>
                </svg>
              </button>
              {dropdownOpen && (
                <div className="dropdown-menu">
                  <Link to="/profile" className="dropdown-item" onClick={() => setDropdownOpen(false)}>My Profile</Link>
                  <Link to="/orders" className="dropdown-item" onClick={() => setDropdownOpen(false)}>My Orders</Link>
                  <Link to="/wishlist" className="dropdown-item" onClick={() => setDropdownOpen(false)}>Wishlist</Link>
                  <hr className="dropdown-divider"/>
                  <button className="dropdown-item logout-btn" onClick={() => { logout(); setDropdownOpen(false); navigate('/'); }}>Logout</button>
                </div>
              )}
            </div>
          ) : (
            <Link to="/login" className="nav-btn login-btn">Login</Link>
          )}

          <Link to="/cart" className="nav-btn cart-btn">
            <div className="cart-icon-wrap">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="20" height="20">
                <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
                <line x1="3" y1="6" x2="21" y2="6"/>
                <path d="M16 10a4 4 0 01-8 0"/>
              </svg>
              {cart.totalItems > 0 && <span className="cart-badge">{cart.totalItems}</span>}
            </div>
            <span>Cart</span>
          </Link>
        </div>
      </div>

      {/* Category nav */}
      <div className="category-nav">
        <div className="category-nav-inner">
          {['Electronics','Fashion','Home','Books','Sports','Toys','Health'].map(cat => (
            <Link key={cat} to={`/products?category=${cat}`} className="category-link">{cat}</Link>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
