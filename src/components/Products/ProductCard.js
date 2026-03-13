import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import './Products.css';

const RatingBadge = ({ rating }) => {
  const cls = rating >= 4 ? '' : rating >= 3 ? 'mid' : 'low';
  return <span className={`rating-badge ${cls}`}>{rating?.toFixed(1)} ★</span>;
};

const ProductCard = ({ product }) => {
  const { addToCart, isInCart } = useCart();
  const inCart = isInCart(product._id);

  const discount = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : product.discount;

  return (
    <div className="product-card">
      <Link to={`/products/${product._id}`} className="product-card-link">
        <div className="product-img-wrap">
          <img
            src={product.images?.[0] || 'https://via.placeholder.com/200'}
            alt={product.name}
            loading="lazy"
          />
          {product.stock === 0 && <div className="out-of-stock-overlay">Out of Stock</div>}
        </div>
        <div className="product-info">
          <h3 className="product-name">{product.name}</h3>
          <p className="product-brand">{product.brand}</p>
          <div className="product-rating">
            <RatingBadge rating={product.ratings} />
            <span className="review-count">({product.numReviews?.toLocaleString()})</span>
          </div>
          <div className="product-price">
            <span className="price">₹{product.price?.toLocaleString()}</span>
            {product.originalPrice && (
              <>
                <span className="original-price">₹{product.originalPrice?.toLocaleString()}</span>
                {discount > 0 && <span className="discount">{discount}% off</span>}
              </>
            )}
          </div>
          {product.isFeatured && <span className="badge">Featured</span>}
        </div>
      </Link>
      <button
        className={`btn add-to-cart-btn ${inCart ? 'btn-outline' : 'btn-primary'}`}
        onClick={() => !inCart && addToCart(product._id)}
        disabled={product.stock === 0}
      >
        {inCart ? '✓ Added to Cart' : 'Add to Cart'}
      </button>
    </div>
  );
};

export default ProductCard;
