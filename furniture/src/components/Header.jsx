import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../contexts/CardContext';
import { ShoppingCart, Search, Menu, X, User, Heart, Home } from 'lucide-react';

const Header = () => {
  const { state } = useCart();
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
    }
  };

  return (
    <header className="bg-white shadow-sm sticky-top" style={{width:"100%"}}>
      <div className="container-fluid">
        {/* Top Bar */}
        <div className="row bg-dark text-white py-2 d-none d-md-flex">
          <div className="col-md-6">
            <small>Free shipping on orders over $500</small>
          </div>
          <div className="col-md-6 text-end">
            <small>Customer Service: 1-800-FURNITURE</small>
          </div>
        </div>

        {/* Main Header */}
        <div className="row py-3 align-items-center">
          <div className="col-3 col-md-2">
            <Link to="/" className="text-decoration-none">
              <div className="d-flex align-items-center">
                <Home className="text-primary me-2" size={32} />
                <span className="fw-bold fs-4 text-dark d-none d-sm-block">FurniShop</span>
              </div>
            </Link>
          </div>

          {/* Search Bar */}
          <div className="col-6 col-md-6">
            <form onSubmit={handleSearch}>
              <div className="input-group">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Search furniture..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <button className="btn btn-outline-primary" type="submit">
                  <Search size={20} />
                </button>
              </div>
            </form>
          </div>

          {/* Right Icons */}
          <div className="col-3 col-md-4">
            <div className="d-flex align-items-center justify-content-end gap-3">
              <button className="btn btn-link text-dark d-none d-md-block p-0">
                <User size={24} />
              </button>
              <button className="btn btn-link text-dark d-none d-md-block p-0">
                <Heart size={24} />
              </button>
              <Link to="/cart" className="btn btn-link text-dark position-relative p-0">
                <ShoppingCart size={24} />
                {state.itemCount > 0 && (
                  <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-primary">
                    {state.itemCount}
                  </span>
                )}
              </Link>
              <button 
                className="btn btn-link text-dark d-md-none p-0"
                onClick={() => setShowMobileMenu(!showMobileMenu)}
              >
                {showMobileMenu ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="row">
          <div className="col-12">
            <nav className={`navbar navbar-expand-md navbar-light ${showMobileMenu ? 'show' : ''}`}>
              <div className={`collapse navbar-collapse ${showMobileMenu ? 'show' : ''}`}>
                <ul className="navbar-nav me-auto">
                  <li className="nav-item">
                    <Link to="/" className="nav-link fw-medium">Home</Link>
                  </li>
                  <li className="nav-item">
                    <Link to="/products" className="nav-link fw-medium">All Products</Link>
                  </li>
                  <li className="nav-item dropdown">
                    <a className="nav-link dropdown-toggle fw-medium" href="#" role="button" data-bs-toggle="dropdown">
                      Categories
                    </a>
                    <ul className="dropdown-menu">
                      <li><Link to="/products?category=living-room" className="dropdown-item">Living Room</Link></li>
                      <li><Link to="/products?category=bedroom" className="dropdown-item">Bedroom</Link></li>
                      <li><Link to="/products?category=dining-room" className="dropdown-item">Dining Room</Link></li>
                      <li><Link to="/products?category=office" className="dropdown-item">Office</Link></li>
                    </ul>
                  </li>
                  <li className="nav-item">
                    <Link to="/products?sale=true" className="nav-link fw-medium text-danger">Sale</Link>
                  </li>
                </ul>
              </div>
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;