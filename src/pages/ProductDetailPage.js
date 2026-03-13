import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../utils/api';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';
import './ProductDetailPage.css';

const RatingBar = ({ label, count, total }) => (
  <div className="rating-bar-row">
    <span className="rating-label">{label}★</span>
    <div className="rating-bar">
      <div className="rating-bar-fill" style={{ width: total ? `${(count / total) * 100}%` : '0%' }} />
    </div>
    <span className="rating-count">{count}</span>
  </div>
);

const ProductDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, isInCart } = useCart();
  const { isAuthenticated } = useAuth();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedImg, setSelectedImg] = useState(0);
  const [qty, setQty] = useState(1);
  const [reviewForm, setReviewForm] = useState({ rating: 5, comment: '' });
  const [submittingReview, setSubmittingReview] = useState(false);
  const [activeTab, setActiveTab] = useState('specs');

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    setLoading(true);
    try {
      const { data } = await api.get(`/products/${id}`);
      setProduct(data);
    } catch {
      navigate('/products');
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = async () => {
    if (!isAuthenticated) { navigate('/login'); return; }
    await addToCart(product._id, qty);
  };

  const handleBuyNow = async () => {
    if (!isAuthenticated) { navigate('/login'); return; }
    const ok = await addToCart(product._id, qty);
    if (ok) navigate('/cart');
  };

  const handleReview = async (e) => {
    e.preventDefault();
    if (!isAuthenticated) { navigate('/login'); return; }
    setSubmittingReview(true);
    try {
      await api.post(`/products/${id}/reviews`, reviewForm);
      toast.success('Review submitted!');
      fetchProduct();
      setReviewForm({ rating: 5, comment: '' });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to submit review');
    } finally {
      setSubmittingReview(false);
    }
  };

  if (loading) return <div className="page-loader"><div className="spinner" /></div>;
  if (!product) return null;

  const discount = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : product.discount;

  const ratingCounts = [5, 4, 3, 2, 1].map(r => ({
    label: r,
    count: product.reviews.filter(rv => Math.round(rv.rating) === r).length
  }));

  return (
    <div className="product-detail-page">
      <div className="product-detail-container">
        {/* Left: Images */}
        <div className="product-images">
          <div className="thumbnails">
            {product.images?.map((img, i) => (
              <div key={i} className={`thumb ${selectedImg === i ? 'active' : ''}`} onClick={() => setSelectedImg(i)}>
                <img src={img} alt={`${product.name} ${i+1}`} />
              </div>
            ))}
          </div>
          <div className="main-image">
            <img src={product.images?.[selectedImg] || 'https://via.placeholder.com/400'} alt={product.name} />
          </div>
          <div className="action-buttons-mobile">
            <button className="btn btn-secondary btn-lg" onClick={handleAddToCart} disabled={product.stock === 0}>
              🛒 Add to Cart
            </button>
            <button className="btn btn-primary btn-lg" onClick={handleBuyNow} disabled={product.stock === 0}>
              ⚡ Buy Now
            </button>
          </div>
        </div>

        {/* Right: Details */}
        <div className="product-details">
          <h1 className="detail-name">{product.name}</h1>
          <p className="detail-brand">{product.brand}</p>

          <div className="detail-rating">
            <span className={`rating-badge ${product.ratings >= 4 ? '' : product.ratings >= 3 ? 'mid' : 'low'}`}>
              {product.ratings?.toFixed(1)} ★
            </span>
            <span className="text-light">{product.numReviews?.toLocaleString()} Ratings & Reviews</span>
          </div>

          <div className="detail-price-block">
            <div className="detail-price-row">
              <span className="detail-price">₹{product.price?.toLocaleString()}</span>
              {product.originalPrice && (
                <>
                  <span className="detail-original-price">₹{product.originalPrice?.toLocaleString()}</span>
                  {discount > 0 && <span className="detail-discount">{discount}% off</span>}
                </>
              )}
            </div>
            {product.price >= 500 && <p className="free-delivery">✅ Free Delivery</p>}
          </div>

          <div className="qty-selector">
            <span className="qty-label">Quantity:</span>
            <div className="qty-controls">
              <button onClick={() => setQty(Math.max(1, qty - 1))}>−</button>
              <span>{qty}</span>
              <button onClick={() => setQty(Math.min(product.stock, qty + 1))}>+</button>
            </div>
            <span className="stock-info">
              {product.stock > 0
                ? product.stock <= 5 ? `Only ${product.stock} left!` : 'In Stock'
                : 'Out of Stock'
              }
            </span>
          </div>

          <div className="action-buttons">
            <button
              className={`btn btn-secondary btn-lg ${isInCart(product._id) ? 'btn-outline' : ''}`}
              onClick={handleAddToCart}
              disabled={product.stock === 0}
            >
              🛒 {isInCart(product._id) ? 'Go to Cart' : 'Add to Cart'}
            </button>
            <button className="btn btn-primary btn-lg" onClick={handleBuyNow} disabled={product.stock === 0}>
              ⚡ Buy Now
            </button>
          </div>

          {/* Tabs */}
          <div className="detail-tabs">
            {['specs', 'description', 'reviews'].map(tab => (
              <button key={tab} className={`tab-btn ${activeTab === tab ? 'active' : ''}`} onClick={() => setActiveTab(tab)}>
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>

          {activeTab === 'specs' && product.specifications && (
            <div className="specs-table">
              {Array.from(Object.entries(product.specifications)).map(([k, v]) => (
                <div key={k} className="spec-row">
                  <span className="spec-key">{k}</span>
                  <span className="spec-value">{v}</span>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'description' && (
            <div className="description-text">
              <p>{product.description}</p>
              {product.tags?.length > 0 && (
                <div className="tags">
                  {product.tags.map(t => <span key={t} className="tag">#{t}</span>)}
                </div>
              )}
            </div>
          )}

          {activeTab === 'reviews' && (
            <div className="reviews-section">
              {/* Rating Summary */}
              <div className="rating-summary">
                <div className="avg-rating">
                  <span className="avg-num">{product.ratings?.toFixed(1)}</span>
                  <span className="avg-star">★</span>
                  <p>{product.numReviews} Reviews</p>
                </div>
                <div className="rating-bars">
                  {ratingCounts.map(r => (
                    <RatingBar key={r.label} label={r.label} count={r.count} total={product.numReviews} />
                  ))}
                </div>
              </div>

              {/* Add Review */}
              {isAuthenticated && (
                <form className="review-form" onSubmit={handleReview}>
                  <h4>Write a Review</h4>
                  <div className="star-select">
                    {[1,2,3,4,5].map(s => (
                      <span key={s} className={`star ${reviewForm.rating >= s ? 'active' : ''}`} onClick={() => setReviewForm({...reviewForm, rating: s})}>★</span>
                    ))}
                  </div>
                  <textarea
                    rows={3}
                    placeholder="Share your experience..."
                    value={reviewForm.comment}
                    onChange={e => setReviewForm({...reviewForm, comment: e.target.value})}
                    required
                  />
                  <button className="btn btn-primary" type="submit" disabled={submittingReview}>
                    {submittingReview ? 'Submitting...' : 'Submit Review'}
                  </button>
                </form>
              )}

              {/* Reviews List */}
              <div className="reviews-list">
                {product.reviews?.length === 0 ? (
                  <p className="text-light">No reviews yet. Be the first!</p>
                ) : (
                  product.reviews.map(rv => (
                    <div key={rv._id} className="review-item">
                      <div className="review-header">
                        <span className={`rating-badge ${rv.rating >= 4 ? '' : rv.rating >= 3 ? 'mid' : 'low'}`}>{rv.rating} ★</span>
                        <span className="reviewer-name">{rv.name}</span>
                        <span className="review-date">{new Date(rv.createdAt).toLocaleDateString()}</span>
                      </div>
                      <p className="review-comment">{rv.comment}</p>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;
