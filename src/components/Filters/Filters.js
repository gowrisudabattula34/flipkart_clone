import React, { useState } from 'react';
import './Filters.css';

const PRICE_RANGES = [
  { label: 'Under ₹500', min: 0, max: 500 },
  { label: '₹500 – ₹1,000', min: 500, max: 1000 },
  { label: '₹1,000 – ₹5,000', min: 1000, max: 5000 },
  { label: '₹5,000 – ₹10,000', min: 5000, max: 10000 },
  { label: '₹10,000 – ₹50,000', min: 10000, max: 50000 },
  { label: 'Above ₹50,000', min: 50000, max: 999999 },
];

const RATINGS = [4, 3, 2, 1];

const Filters = ({ filters, onFilterChange, categories, brands }) => {
  const [priceRange, setPriceRange] = useState({ min: filters.minPrice || '', max: filters.maxPrice || '' });

  const toggleBrand = (brand) => {
    const selected = filters.brand ? filters.brand.split(',') : [];
    const updated = selected.includes(brand)
      ? selected.filter(b => b !== brand)
      : [...selected, brand];
    onFilterChange({ brand: updated.join(','), page: 1 });
  };

  const applyPrice = () => {
    onFilterChange({ minPrice: priceRange.min, maxPrice: priceRange.max, page: 1 });
  };

  const selectPriceRange = (range) => {
    setPriceRange({ min: range.min, max: range.max });
    onFilterChange({ minPrice: range.min, maxPrice: range.max, page: 1 });
  };

  const clearAll = () => {
    setPriceRange({ min: '', max: '' });
    onFilterChange({ brand: '', minPrice: '', maxPrice: '', rating: '', category: '', page: 1 });
  };

  const selectedBrands = filters.brand ? filters.brand.split(',').filter(Boolean) : [];

  return (
    <aside className="filters-sidebar">
      <div className="filters-header">
        <h3>Filters</h3>
        <button className="clear-all-btn" onClick={clearAll}>CLEAR ALL</button>
      </div>

      {/* Category Filter */}
      {categories?.length > 0 && (
        <div className="filter-section">
          <h4>CATEGORY</h4>
          <div className="filter-options">
            {categories.map(cat => (
              <label key={cat} className="filter-checkbox">
                <input
                  type="radio"
                  name="category"
                  checked={filters.category === cat}
                  onChange={() => onFilterChange({ category: filters.category === cat ? '' : cat, page: 1 })}
                />
                <span>{cat}</span>
              </label>
            ))}
          </div>
        </div>
      )}

      {/* Price Range */}
      <div className="filter-section">
        <h4>PRICE RANGE</h4>
        <div className="price-presets">
          {PRICE_RANGES.map(r => (
            <label key={r.label} className="filter-checkbox">
              <input
                type="radio"
                name="priceRange"
                checked={Number(filters.minPrice) === r.min && Number(filters.maxPrice) === r.max}
                onChange={() => selectPriceRange(r)}
              />
              <span>{r.label}</span>
            </label>
          ))}
        </div>
        <div className="custom-price">
          <input
            type="number"
            placeholder="Min"
            value={priceRange.min}
            onChange={e => setPriceRange({...priceRange, min: e.target.value})}
          />
          <span>–</span>
          <input
            type="number"
            placeholder="Max"
            value={priceRange.max}
            onChange={e => setPriceRange({...priceRange, max: e.target.value})}
          />
          <button className="go-btn" onClick={applyPrice}>Go</button>
        </div>
      </div>

      {/* Customer Ratings */}
      <div className="filter-section">
        <h4>CUSTOMER RATINGS</h4>
        <div className="filter-options">
          {RATINGS.map(r => (
            <label key={r} className="filter-checkbox">
              <input
                type="radio"
                name="rating"
                checked={Number(filters.rating) === r}
                onChange={() => onFilterChange({ rating: filters.rating == r ? '' : r, page: 1 })}
              />
              <span>{r}★ & above</span>
            </label>
          ))}
        </div>
      </div>

      {/* Brands */}
      {brands?.length > 0 && (
        <div className="filter-section">
          <h4>BRAND</h4>
          <div className="filter-options brands-list">
            {brands.map(brand => (
              <label key={brand} className="filter-checkbox">
                <input
                  type="checkbox"
                  checked={selectedBrands.includes(brand)}
                  onChange={() => toggleBrand(brand)}
                />
                <span>{brand}</span>
              </label>
            ))}
          </div>
        </div>
      )}
    </aside>
  );
};

export default Filters;
