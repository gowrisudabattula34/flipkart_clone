import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import './Auth.css';

const Register = () => {
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', confirmPassword: '' });
  const [errors, setErrors] = useState({});
  const { register, loading } = useAuth();
  const navigate = useNavigate();

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.email.trim()) e.email = 'Email is required';
    if (form.password.length < 6) e.password = 'Password must be at least 6 characters';
    if (form.password !== form.confirmPassword) e.confirmPassword = 'Passwords do not match';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    const res = await register(form.name, form.email, form.password, form.phone);
    if (res.success) navigate('/');
  };

  const set = (k, v) => { setForm({...form, [k]: v}); if (errors[k]) setErrors({...errors, [k]: ''}); };

  return (
    <div className="auth-page">
      <div className="auth-container register-container">
        <div className="auth-left">
          <h1>Looks like you're new here!</h1>
          <p>Sign up with your mobile number to get started</p>
          <img src="https://static-assets-web.flixcart.com/www/linchpin/fk-cp-zion/img/login_img_c4a81e.svg" alt="register" />
        </div>
        <div className="auth-right">
          <form onSubmit={handleSubmit} className="auth-form">
            <div className="form-group">
              <label>Full Name</label>
              <input type="text" placeholder="Enter your name" value={form.name} onChange={e => set('name', e.target.value)} required />
              {errors.name && <span className="error">{errors.name}</span>}
            </div>
            <div className="form-group">
              <label>Email</label>
              <input type="email" placeholder="Enter your email" value={form.email} onChange={e => set('email', e.target.value)} required />
              {errors.email && <span className="error">{errors.email}</span>}
            </div>
            <div className="form-group">
              <label>Mobile Number (optional)</label>
              <input type="tel" placeholder="Enter your phone" value={form.phone} onChange={e => set('phone', e.target.value)} />
            </div>
            <div className="form-group">
              <label>Password</label>
              <input type="password" placeholder="Create password" value={form.password} onChange={e => set('password', e.target.value)} required />
              {errors.password && <span className="error">{errors.password}</span>}
            </div>
            <div className="form-group">
              <label>Confirm Password</label>
              <input type="password" placeholder="Confirm password" value={form.confirmPassword} onChange={e => set('confirmPassword', e.target.value)} required />
              {errors.confirmPassword && <span className="error">{errors.confirmPassword}</span>}
            </div>
            <p className="auth-note">By continuing, you agree to Flipkart's Terms of Use and Privacy Policy.</p>
            <button type="submit" className="btn btn-secondary btn-lg w-full" disabled={loading}>
              {loading ? 'Creating Account...' : 'Create Account'}
            </button>
            <div className="auth-or"><span>Already have an account?</span></div>
            <Link to="/login" className="btn btn-outline btn-lg w-full" style={{textAlign:'center'}}>Login</Link>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Register;
