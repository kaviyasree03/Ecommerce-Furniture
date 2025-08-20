
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../contexts/CardContext';
import { ShoppingCart, Heart, Star, Eye } from 'lucide-react';

const ProductCard = ({ product }) => {
  const { dispatch } = useCart();
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    dispatch({
      type: 'ADD_ITEM',
      payload: { ...product, selectedColor },
    });
  };

  const discount = product.originalPrice > product.price 
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : 0;

  return (
    <div className="col-lg-3 col-md-4 col-sm-6 mb-4">
      <div className="card h-100 shadow-sm position-relative overflow-hidden">
        {/* Sale Badge */}
        {discount > 0 && (
          <div className="position-absolute top-0 start-0 bg-danger text-white px-2 py-1 small fw-bold" style={{zIndex: 1}}>
            {discount}% OFF
          </div>
        )}

        {/* Out of Stock Badge */}
        {!product.inStock && (
          <div className="position-absolute top-0 end-0 bg-secondary text-white px-2 py-1 small fw-bold" style={{zIndex: 1}}>
            Out of Stock
          </div>
        )}

        {/* UPDATED LINK BELOW */}
        <Link to={`/products/${product.id}`} className="text-decoration-none text-dark">
          <div className="position-relative overflow-hidden">
            <img
              src={product.image}
              alt={product.name}
              className="card-img-top"
              style={{ height: '200px', objectFit: 'cover', transition: 'transform 0.3s ease' }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'scale(1.1)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'scale(1)';
              }}
            />
            {/* Hover Overlay */}
            <div className="position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center opacity-0 hover-overlay" 
                 style={{backgroundColor: 'rgba(0,0,0,0.5)', transition: 'opacity 0.3s ease'}}>
              <Eye className="text-white" size={24} />
            </div>
          </div>
        </Link>

        <div className="card-body d-flex flex-column">
          <div className="mb-2">
            <span className="badge bg-light text-dark small">{product.category.replace('-', ' ').toUpperCase()}</span>
          </div>
          <h6 className="card-title fw-bold">{product.name}</h6>
          <div className="d-flex align-items-center mb-2">
            <div className="d-flex align-items-center me-2">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={14}
                  className={i < Math.floor(product.rating) ? 'text-warning' : 'text-muted'}
                  fill={i < Math.floor(product.rating) ? 'currentColor' : 'none'}
                />
              ))}
            </div>
            <small className="text-muted">({product.reviews})</small>
          </div>
          <div className="mb-3">
            <div className="d-flex align-items-center">
              <span className="fw-bold text-primary fs-5">${product.price}</span>
              {product.originalPrice > product.price && (
                <span className="text-muted text-decoration-line-through ms-2">
                  ${product.originalPrice}
                </span>
              )}
            </div>
          </div>
          {/* Color Selection */}
          <div className="mb-3">
            <small className="text-muted d-block mb-1">Color:</small>
            <div className="d-flex gap-1">
              {product.colors.map((color, index) => (
                <button
                  key={index}
                  className={`btn btn-sm ${selectedColor === color ? 'btn-dark' : 'btn-outline-secondary'}`}
                  style={{ fontSize: '0.75rem', padding: '2px 6px' }}
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    setSelectedColor(color);
                  }}
                >
                  {color}
                </button>
              ))}
            </div>
          </div>
          {/* Actions */}
          <div className="mt-auto d-flex gap-2">
            <button
              className={`btn btn-primary flex-grow-1 ${!product.inStock ? 'disabled' : ''}`}
              onClick={handleAddToCart}
              disabled={!product.inStock}
            >
              <ShoppingCart size={16} className="me-1" />
              {product.inStock ? 'Add to Cart' : 'Out of Stock'}
            </button>
            <button className="btn btn-outline-secondary">
              <Heart size={16} />
            </button>
          </div>
        </div>
      </div>
      <style jsx>{`
        .card:hover .hover-overlay {
          opacity: 1 !important;
        }
      `}</style>
    </div>
  );
};

export default ProductCard;
