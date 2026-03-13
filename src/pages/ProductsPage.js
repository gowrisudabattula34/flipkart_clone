import React, { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import api from '../utils/api';
import ProductCard from '../components/Products/ProductCard';
import Filters from '../components/Filters/Filters';
import '../components/Products/Products.css';

const SORT_OPTIONS = [
  { value: '', label: 'Relevance' },
  { value: 'popularity', label: 'Popularity' },
  { value: 'price_asc', label: 'Price: Low to High' },
  { value: 'price_desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Customer Rating' },
  { value: 'newest', label: 'Newest First' },
];

const ProductsPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [meta, setMeta] = useState({ total: 0, pages: 1, categories: [], brands: [] });

  const filters = {
    search: searchParams.get('search') || '',
    category: searchParams.get('category') || '',
    brand: searchParams.get('brand') || '',
    minPrice: searchParams.get('minPrice') || '',
    maxPrice: searchParams.get('maxPrice') || '',
    rating: searchParams.get('rating') || '',
    sort: searchParams.get('sort') || '',
    page: Number(searchParams.get('page')) || 1,
  };

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    try {
      const params = Object.fromEntries(Object.entries(filters).filter(([, v]) => v !== ''));
      const { data } = await api.get('/products', { params });
      setProducts(data.products);
      setMeta({ total: data.total, pages: data.pages, categories: data.categories, brands: data.brands });
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [searchParams]);

  useEffect(() => { fetchProducts(); }, [fetchProducts]);

  const updateFilters = (updates) => {
    const current = Object.fromEntries(searchParams);
    const next = { ...current, ...updates };
    Object.keys(next).forEach(k => { if (!next[k] && next[k] !== 0) delete next[k]; });
    setSearchParams(next);
  };

  const title = filters.search
    ? `Results for "${filters.search}"`
    : filters.category ? filters.category : 'All Products';

  return (
    <div className="products-page">
      <Filters filters={filters} onFilterChange={updateFilters} categories={meta.categories} brands={meta.brands} />
      <div className="products-main">
        <div className="products-header">
          <div>
            <h2>{title}</h2>
            <span className="results-count">{meta.total} results</span>
          </div>
          <select
            className="sort-select"
            value={filters.sort}
            onChange={e => updateFilters({ sort: e.target.value, page: 1 })}
          >
            {SORT_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
        </div>

        {loading ? (
          <div className="page-loader"><div className="spinner" /></div>
        ) : products.length === 0 ? (
          <div className="empty-state">
            <h3>No products found</h3>
            <p>Try adjusting your search or filters</p>
          </div>
        ) : (
          <>
            <div className="products-grid">
              {products.map(p => <ProductCard key={p._id} product={p} />)}
            </div>
            {meta.pages > 1 && (
              <div className="pagination">
                <button className="page-btn" disabled={filters.page <= 1} onClick={() => updateFilters({ page: filters.page - 1 })}>
                  ‹ Prev
                </button>
                {Array.from({ length: Math.min(meta.pages, 7) }, (_, i) => {
                  const p = i + 1;
                  return (
                    <button
                      key={p}
                      className={`page-btn ${filters.page === p ? 'active' : ''}`}
                      onClick={() => updateFilters({ page: p })}
                    >{p}</button>
                  );
                })}
                <button className="page-btn" disabled={filters.page >= meta.pages} onClick={() => updateFilters({ page: filters.page + 1 })}>
                  Next ›
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default ProductsPage;
