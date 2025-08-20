
import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useProducts } from '../hooks/useProducts';
import { useCart } from '../contexts/CardContext';
import { ShoppingCart, Heart, Star, Truck, RotateCcw, Shield, ChevronLeft } from 'lucide-react';

const ProductDetail = () => {
  const { id } = useParams();
  const { products, loading } = useProducts();
  const { dispatch } = useCart();

  const [product, setProduct] = useState(null);
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description');

  useEffect(() => {
    if (products.length > 0 && id) {
      // Robust ID matching (handles both string and number IDs)
      const foundProduct = products.find(p => String(p.id) === String(id));
      if (foundProduct) {
        setProduct(foundProduct);
        setSelectedColor(foundProduct.colors[0]);
      }
    }
  }, [products, id]);

  const handleAddToCart = () => {
    if (product) {
      for (let i = 0; i < quantity; i++) {
        dispatch({
          type: 'ADD_ITEM',
          payload: { ...product, selectedColor },
        });
      }
    }
  };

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

  if (!product) {
    return (
      <div className="container py-5 text-center">
        <h2>Product Not Found</h2>
        <Link to="/products" className="btn btn-primary mt-3">Back to Products</Link>
      </div>
    );
  }

  const discount = product.originalPrice > product.price 
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : 0;

  return (
    <div className="container py-4">
      {/* Breadcrumb */}
      <nav aria-label="breadcrumb" className="mb-4">
        <ol className="breadcrumb">
          <li className="breadcrumb-item"><Link to="/">Home</Link></li>
          <li className="breadcrumb-item"><Link to="/products">Products</Link></li>
          <li className="breadcrumb-item">
            <Link to={`/products?category=${product.category}`}>
              {product.category.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
            </Link>
          </li>
          <li className="breadcrumb-item active" aria-current="page">{product.name}</li>
        </ol>
      </nav>

      <div className="row">
        {/* Product Images */}
        <div className="col-lg-6 mb-4">
          <div className="position-relative">
            {discount > 0 && (
              <div className="position-absolute top-0 start-0 bg-danger text-white px-3 py-1 fw-bold" style={{zIndex: 1}}>
                {discount}% OFF
              </div>
            )}
            <img
              src={product.image}
              alt={product.name}
              className="img-fluid rounded shadow"
              style={{width: '100%', height: '400px', objectFit: 'cover'}}
            />
          </div>
          {/* Thumbnail Images (placeholder for now) */}
          <div className="d-flex gap-2 mt-3">
            {[1, 2, 3].map(i => (
              <img
                key={i}
                src={product.image}
                alt={`${product.name} view ${i}`}
                className="img-thumbnail"
                style={{width: '80px', height: '80px', objectFit: 'cover', cursor: 'pointer'}}
              />
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div className="col-lg-6">
          <div className="mb-3">
            <span className="badge bg-light text-dark">{product.category.replace('-', ' ').toUpperCase()}</span>
            {!product.inStock && <span className="badge bg-danger ms-2">Out of Stock</span>}
          </div>

          <h1 className="fw-bold mb-3">{product.name}</h1>

          {/* Rating */}
          <div className="d-flex align-items-center mb-3">
            <div className="d-flex align-items-center me-3">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={16}
                  className={i < Math.floor(product.rating) ? 'text-warning' : 'text-muted'}
                  fill={i < Math.floor(product.rating) ? 'currentColor' : 'none'}
                />
              ))}
              <span className="ms-1 fw-medium">{product.rating}</span>
            </div>
            <span className="text-muted">({product.reviews} reviews)</span>
          </div>

          {/* Price */}
          <div className="mb-4">
            <div className="d-flex align-items-center">
              <span className="fw-bold text-primary display-6">${product.price}</span>
              {product.originalPrice > product.price && (
                <span className="text-muted text-decoration-line-through ms-3 fs-4">
                  ${product.originalPrice}
                </span>
              )}
            </div>
          </div>

          {/* Color Selection */}
          <div className="mb-4">
            <h6 className="fw-bold">Color: <span className="fw-normal">{selectedColor}</span></h6>
            <div className="d-flex gap-2">
              {product.colors.map((color, index) => (
                <button
                  key={index}
                  className={`btn ${selectedColor === color ? 'btn-dark' : 'btn-outline-secondary'}`}
                  onClick={() => setSelectedColor(color)}
                >
                  {color}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity */}
          <div className="mb-4">
            <h6 className="fw-bold">Quantity</h6>
            <div className="input-group" style={{width: '140px'}}>
              <button 
                className="btn btn-outline-secondary"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
              >
                -
              </button>
              <input 
                type="number" 
                className="form-control text-center" 
                value={quantity}
                onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                min="1"
              />
              <button 
                className="btn btn-outline-secondary"
                onClick={() => setQuantity(quantity + 1)}
              >
                +
              </button>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="d-flex gap-3 mb-4">
            <button
              className={`btn btn-primary btn-lg flex-grow-1 ${!product.inStock ? 'disabled' : ''}`}
              onClick={handleAddToCart}
              disabled={!product.inStock}
            >
              <ShoppingCart size={20} className="me-2" />
              {product.inStock ? 'Add to Cart' : 'Out of Stock'}
            </button>
            <button className="btn btn-outline-secondary btn-lg">
              <Heart size={20} />
            </button>
          </div>

          {/* Features */}
          <div className="row mb-4">
            <div className="col-4 text-center">
              <Truck className="text-primary mb-2" size={24} />
              <small className="d-block">Free Shipping</small>
            </div>
            <div className="col-4 text-center">
              <RotateCcw className="text-primary mb-2" size={24} />
              <small className="d-block">30-Day Returns</small>
            </div>
            <div className="col-4 text-center">
              <Shield className="text-primary mb-2" size={24} />
              <small className="d-block">2-Year Warranty</small>
            </div>
          </div>

          {/* Product Details */}
          <div className="card">
            <div className="card-body">
              <h6 className="fw-bold mb-3">Product Details</h6>
              <div className="row">
                <div className="col-6">
                  <p className="mb-2"><strong>Dimensions:</strong></p>
                  <p className="mb-2"><strong>Material:</strong></p>
                  <p className="mb-0"><strong>Type:</strong></p>
                </div>
                <div className="col-6">
                  <p className="mb-2">{product.dimensions}</p>
                  <p className="mb-2">{product.material}</p>
                  <p className="mb-0">{product.type.charAt(0).toUpperCase() + product.type.slice(1)}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Product Tabs */}
      <div className="mt-5">
        <ul className="nav nav-tabs">
          <li className="nav-item">
            <button 
              className={`nav-link ${activeTab === 'description' ? 'active' : ''}`}
              onClick={() => setActiveTab('description')}
            >
              Description
            </button>
          </li>
          <li className="nav-item">
            <button 
              className={`nav-link ${activeTab === 'specifications' ? 'active' : ''}`}
              onClick={() => setActiveTab('specifications')}
            >
              Specifications
            </button>
          </li>
          <li className="nav-item">
            <button 
              className={`nav-link ${activeTab === 'reviews' ? 'active' : ''}`}
              onClick={() => setActiveTab('reviews')}
            >
              Reviews ({product.reviews})
            </button>
          </li>
        </ul>

        <div className="tab-content mt-3">
          {activeTab === 'description' && (
            <div className="tab-pane fade show active">
              <div className="row">
                <div className="col-lg-8">
                  <p>{product.description}</p>
                  <p>
                    This premium piece combines functionality with elegant design, making it perfect for modern homes. 
                    Crafted with attention to detail and built to last, it's an investment in both style and comfort.
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'specifications' && (
            <div className="tab-pane fade show active">
              <div className="row">
                <div className="col-lg-6">
                  <table className="table">
                    <tbody>
                      <tr>
                        <td><strong>Dimensions</strong></td>
                        <td>{product.dimensions}</td>
                      </tr>
                      <tr>
                        <td><strong>Material</strong></td>
                        <td>{product.material}</td>
                      </tr>
                      <tr>
                        <td><strong>Type</strong></td>
                        <td>{product.type.charAt(0).toUpperCase() + product.type.slice(1)}</td>
                      </tr>
                      <tr>
                        <td><strong>Colors Available</strong></td>
                        <td>{product.colors.join(', ')}</td>
                      </tr>
                      <tr>
                        <td><strong>Weight</strong></td>
                        <td>Contact for details</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'reviews' && (
            <div className="tab-pane fade show active">
              <div className="row">
                <div className="col-lg-8">
                  <div className="d-flex align-items-center mb-4">
                    <div className="me-4">
                      <div className="display-6 fw-bold">{product.rating}</div>
                      <div className="d-flex">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            size={16}
                            className={i < Math.floor(product.rating) ? 'text-warning' : 'text-muted'}
                            fill={i < Math.floor(product.rating) ? 'currentColor' : 'none'}
                          />
                        ))}
                      </div>
                      <small className="text-muted">Based on {product.reviews} reviews</small>
                    </div>
                  </div>
                  <div className="card">
                    <div className="card-body">
                      <p className="text-muted text-center py-4">
                        Reviews feature coming soon. Contact us for customer feedback about this product.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
