import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => (
  <footer className="footer">
    <div className="footer-top">
      <div className="footer-col">
        <h4>ABOUT</h4>
        <a href="#">About Us</a>
        <a href="#">Careers</a>
        <a href="#">Press</a>
        <a href="#">Corporate Information</a>
      </div>
      <div className="footer-col">
        <h4>HELP</h4>
        <a href="#">Payments</a>
        <a href="#">Shipping</a>
        <a href="#">Cancellation & Returns</a>
        <a href="#">FAQ</a>
      </div>
      <div className="footer-col">
        <h4>CONSUMER POLICY</h4>
        <a href="#">Return Policy</a>
        <a href="#">Terms of Use</a>
        <a href="#">Security</a>
        <a href="#">Privacy</a>
      </div>
      <div className="footer-col">
        <h4>SOCIAL</h4>
        <a href="#">Facebook</a>
        <a href="#">Twitter</a>
        <a href="#">YouTube</a>
        <a href="#">Instagram</a>
      </div>
      <div className="footer-col">
        <h4>MAIL US</h4>
        <p>Flipkart Internet Pvt Ltd, Buildings Alyssa, Begonia & Clove Embassy Tech Village, Outer Ring Road, Devarabeesanahalli Village, Bengaluru 560103, Karnataka, India</p>
      </div>
    </div>
    <div className="footer-bottom">
      <div className="footer-bottom-links">
        <Link to="/">Home</Link>
        <Link to="/products">Products</Link>
        <a href="#">Seller</a>
        <a href="#">Advertise</a>
        <a href="#">Help Center</a>
      </div>
      <p>© 2024 Flipkart Clone. All rights reserved. Built with MERN Stack.</p>
    </div>
  </footer>
);

export default Footer;
