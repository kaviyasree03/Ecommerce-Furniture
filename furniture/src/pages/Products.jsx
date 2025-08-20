import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useProducts } from '../hooks/useProducts';
import ProductCard from '../components/ProductCard';
import FilterSidebar from '../components/FilterSidebar';
import { Filter, Grid, List, ChevronDown } from 'lucide-react';

const Products = () => {
  const { products, loading } = useProducts();
  const [searchParams] = useSearchParams();
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [sortBy, setSortBy] = useState('featured');
  
  const [filters, setFilters] = useState({
    category: searchParams.get('category') || '',
    type: '',
    priceRange: [0, 2000],
    inStock: false,
    rating: 0,
  });

  const searchQuery = searchParams.get('search') || '';

  useEffect(() => {
    setFilters(prev => ({
      ...prev,
      category: searchParams.get('category') || '',
    }));
  }, [searchParams]);

  const filteredAndSortedProducts = useMemo(() => {
    let filtered = products.filter(product => {
      // Search filter
      if (searchQuery) {
        const searchLower = searchQuery.toLowerCase();
        const matchesSearch = 
          product.name.toLowerCase().includes(searchLower) ||
          product.description.toLowerCase().includes(searchLower) ||
          product.category.toLowerCase().includes(searchLower) ||
          product.type.toLowerCase().includes(searchLower);
        if (!matchesSearch) return false;
      }

      // Category filter
      if (filters.category && product.category !== filters.category) return false;
      
      // Type filter
      if (filters.type && product.type !== filters.type) return false;
      
      // Price filter
      if (product.price > filters.priceRange[1]) return false;
      
      // Stock filter
      if (filters.inStock && !product.inStock) return false;
      
      // Rating filter
      if (filters.rating > 0 && product.rating < filters.rating) return false;
      
      return true;
    });

    // Sort products
    switch (sortBy) {
      case 'price-low':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case 'name':
        filtered.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'newest':
        // For demo purposes, sort by ID (assuming higher ID = newer)
        filtered.sort((a, b) => b.id - a.id);
        break;
      default:
        // Featured - sort by rating and reviews
        filtered.sort((a, b) => (b.rating * b.reviews) - (a.rating * a.reviews));
    }

    return filtered;
  }, [products, filters, sortBy, searchQuery]);

  if (loading) {
    return (
      <div className="container py-5">
        <div className="d-flex justify-content-center align-items-center" style={{minHeight: '400px'}}>
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container-fluid py-4">
      <div className="row">
        {/* Sidebar */}
        <div className="col-md-3 col-lg-2">
          <FilterSidebar
            filters={filters}
            onFilterChange={setFilters}
            products={products}
            showMobile={showMobileFilters}
            onClose={() => setShowMobileFilters(false)}
          />
        </div>

        {/* Main Content */}
        <div className="col-md-9 col-lg-10">
          {/* Header */}
          <div className="d-flex justify-content-between align-items-center mb-4">
            <div>
              <h2 className="fw-bold mb-1">
                {searchQuery ? `Search Results for "${searchQuery}"` : 
                 filters.category ? filters.category.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase()) : 
                 'All Products'}
              </h2>
              <p className="text-muted mb-0">{filteredAndSortedProducts.length} products found</p>
            </div>
            
            <div className="d-flex gap-3 align-items-center">
              {/* Mobile Filter Button */}
              <button 
                className="btn btn-outline-primary d-md-none"
                onClick={() => setShowMobileFilters(true)}
              >
                <Filter size={16} className="me-1" />
                Filters
              </button>

              {/* Sort Dropdown */}
              <div className="dropdown">
                <button 
                  className="btn btn-outline-secondary dropdown-toggle d-flex align-items-center"
                  type="button"
                  data-bs-toggle="dropdown"
                >
                  Sort by
                  <ChevronDown size={16} className="ms-1" />
                </button>
                <ul className="dropdown-menu">
                  <li><button className="dropdown-item" onClick={() => setSortBy('featured')}>Featured</button></li>
                  <li><button className="dropdown-item" onClick={() => setSortBy('price-low')}>Price: Low to High</button></li>
                  <li><button className="dropdown-item" onClick={() => setSortBy('price-high')}>Price: High to Low</button></li>
                  <li><button className="dropdown-item" onClick={() => setSortBy('rating')}>Highest Rated</button></li>
                  <li><button className="dropdown-item" onClick={() => setSortBy('name')}>Name A-Z</button></li>
                  <li><button className="dropdown-item" onClick={() => setSortBy('newest')}>Newest</button></li>
                </ul>
              </div>

              {/* View Toggle */}
              <div className="btn-group d-none d-lg-block" role="group">
                <button type="button" className="btn btn-outline-secondary active">
                  <Grid size={16} />
                </button>
                <button type="button" className="btn btn-outline-secondary">
                  <List size={16} />
                </button>
              </div>
            </div>
          </div>

          {/* Products Grid */}
          {filteredAndSortedProducts.length === 0 ? (
            <div className="text-center py-5">
              <h4 className="text-muted">No products found</h4>
              <p className="text-muted">Try adjusting your filters or search terms</p>
            </div>
          ) : (
            <div className="row">
              {filteredAndSortedProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Products;