import React from 'react';
import { Filter, X } from 'lucide-react';

const FilterSidebar = ({
  filters,
  onFilterChange,
  products,
  showMobile,
  onClose
}) => {
  const categories = [...new Set(products.map(p => p.category))];
  const types = [...new Set(products.map(p => p.type))];

  const handleFilterChange = (key, value) => {
    onFilterChange({ ...filters, [key]: value });
  };

  const clearFilters = () => {
    onFilterChange({
      category: '',
      type: '',
      priceRange: [0, 2000],
      inStock: false,
      rating: 0,
    });
  };

  const sidebarContent = (
    <div className="bg-white p-3 h-100">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h5 className="mb-0 d-flex align-items-center">
          <Filter size={20} className="me-2" />
          Filters
        </h5>
        <div className="d-flex gap-2">
          <button className="btn btn-sm btn-outline-secondary" onClick={clearFilters}>
            Clear All
          </button>
          {showMobile && (
            <button className="btn btn-sm btn-outline-secondary d-md-none" onClick={onClose}>
              <X size={16} />
            </button>
          )}
        </div>
      </div>

      {/* Category Filter */}
      <div className="mb-4">
        <h6 className="fw-bold">Category</h6>
        <div className="form-check">
          <input
            className="form-check-input"
            type="radio"
            name="category"
            id="category-all"
            checked={filters.category === ''}
            onChange={() => handleFilterChange('category', '')}
          />
          <label className="form-check-label" htmlFor="category-all">
            All Categories
          </label>
        </div>
        {categories.map(category => (
          <div key={category} className="form-check">
            <input
              className="form-check-input"
              type="radio"
              name="category"
              id={`category-${category}`}
              checked={filters.category === category}
              onChange={() => handleFilterChange('category', category)}
            />
            <label className="form-check-label" htmlFor={`category-${category}`}>
              {category.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
            </label>
          </div>
        ))}
      </div>

      {/* Type Filter */}
      <div className="mb-4">
        <h6 className="fw-bold">Type</h6>
        <div className="form-check">
          <input
            className="form-check-input"
            type="radio"
            name="type"
            id="type-all"
            checked={filters.type === ''}
            onChange={() => handleFilterChange('type', '')}
          />
          <label className="form-check-label" htmlFor="type-all">
            All Types
          </label>
        </div>
        {types.map(type => (
          <div key={type} className="form-check">
            <input
              className="form-check-input"
              type="radio"
              name="type"
              id={`type-${type}`}
              checked={filters.type === type}
              onChange={() => handleFilterChange('type', type)}
            />
            <label className="form-check-label" htmlFor={`type-${type}`}>
              {type.charAt(0).toUpperCase() + type.slice(1)}
            </label>
          </div>
        ))}
      </div>

      {/* Price Range */}
      <div className="mb-4">
        <h6 className="fw-bold">Price Range</h6>
        <div className="mb-2">
          <label className="form-label">Max Price: ${filters.priceRange[1]}</label>
          <input
            type="range"
            className="form-range"
            min="0"
            max="2000"
            step="50"
            value={filters.priceRange[1]}
            onChange={(e) => handleFilterChange('priceRange', [0, parseInt(e.target.value)])}
          />
        </div>
        <div className="d-flex justify-content-between">
          <small>$0</small>
          <small>$2000+</small>
        </div>
      </div>

      {/* Stock Filter */}
      <div className="mb-4">
        <div className="form-check">
          <input
            className="form-check-input"
            type="checkbox"
            id="in-stock"
            checked={filters.inStock}
            onChange={(e) => handleFilterChange('inStock', e.target.checked)}
          />
          <label className="form-check-label" htmlFor="in-stock">
            In Stock Only
          </label>
        </div>
      </div>

      {/* Rating Filter */}
      <div className="mb-4">
        <h6 className="fw-bold">Minimum Rating</h6>
        {[4, 3, 2, 1].map(rating => (
          <div key={rating} className="form-check">
            <input
              className="form-check-input"
              type="radio"
              name="rating"
              id={`rating-${rating}`}
              checked={filters.rating === rating}
              onChange={() => handleFilterChange('rating', rating)}
            />
            <label className="form-check-label" htmlFor={`rating-${rating}`}>
              {rating}+ Stars
            </label>
          </div>
        ))}
        <div className="form-check">
          <input
            className="form-check-input"
            type="radio"
            name="rating"
            id="rating-all"
            checked={filters.rating === 0}
            onChange={() => handleFilterChange('rating', 0)}
          />
          <label className="form-check-label" htmlFor="rating-all">
            All Ratings
          </label>
        </div>
      </div>
    </div>
  );

  if (showMobile) {
    return (
      <div className="position-fixed top-0 start-0 w-100 h-100 d-md-none" style={{zIndex: 1050, backgroundColor: 'rgba(0,0,0,0.5)'}}>
        <div className="position-absolute top-0 start-0 h-100" style={{width: '300px', overflowY: 'auto'}}>
          {sidebarContent}
        </div>
      </div>
    );
  }

  return (
    <div className="d-none d-md-block">
      {sidebarContent}
    </div>
  );
};

export default FilterSidebar;