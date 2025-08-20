import React from 'react';
import { Link } from 'react-router-dom';
import { Home, Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-dark text-white mt-5">
      <div className="container py-5">
        <div className="row">
          {/* Company Info */}
          <div className="col-lg-3 col-md-6 mb-4">
            <div className="d-flex align-items-center mb-3">
              <Home className="text-primary me-2" size={32} />
              <span className="fw-bold fs-4">FurniShop</span>
            </div>
            <p className="text-light">
              Your trusted partner for premium furniture. Creating beautiful spaces for over 20 years.
            </p>
            <div className="d-flex gap-3 mt-3">
              <a href="#" className="text-white"><Facebook size={20} /></a>
              <a href="#" className="text-white"><Instagram size={20} /></a>
              <a href="#" className="text-white"><Twitter size={20} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="col-lg-2 col-md-6 mb-4">
            <h5 className="fw-bold mb-3">Quick Links</h5>
            <ul className="list-unstyled">
              <li className="mb-2"><Link to="/" className="text-light text-decoration-none">Home</Link></li>
              <li className="mb-2"><Link to="/products" className="text-light text-decoration-none">Products</Link></li>
              <li className="mb-2"><Link to="/cart" className="text-light text-decoration-none">Cart</Link></li>
              <li className="mb-2"><a href="#" className="text-light text-decoration-none">About Us</a></li>
            </ul>
          </div>

          {/* Categories */}
          <div className="col-lg-2 col-md-6 mb-4">
            <h5 className="fw-bold mb-3">Categories</h5>
            <ul className="list-unstyled">
              <li className="mb-2"><Link to="/products?category=living-room" className="text-light text-decoration-none">Living Room</Link></li>
              <li className="mb-2"><Link to="/products?category=bedroom" className="text-light text-decoration-none">Bedroom</Link></li>
              <li className="mb-2"><Link to="/products?category=dining-room" className="text-light text-decoration-none">Dining Room</Link></li>
              <li className="mb-2"><Link to="/products?category=office" className="text-light text-decoration-none">Office</Link></li>
            </ul>
          </div>

          {/* Customer Service */}
          <div className="col-lg-2 col-md-6 mb-4">
            <h5 className="fw-bold mb-3">Customer Service</h5>
            <ul className="list-unstyled">
              <li className="mb-2"><a href="#" className="text-light text-decoration-none">Help Center</a></li>
              <li className="mb-2"><a href="#" className="text-light text-decoration-none">Shipping Info</a></li>
              <li className="mb-2"><a href="#" className="text-light text-decoration-none">Returns</a></li>
              <li className="mb-2"><a href="#" className="text-light text-decoration-none">Contact Us</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="col-lg-3 col-md-6 mb-4">
            <h5 className="fw-bold mb-3">Contact Us</h5>
            <div className="d-flex align-items-center mb-2">
              <MapPin size={16} className="me-2" />
              <small>123 Furniture St, Design City, DC 12345</small>
            </div>
            <div className="d-flex align-items-center mb-2">
              <Phone size={16} className="me-2" />
              <small>1-800-FURNITURE</small>
            </div>
            <div className="d-flex align-items-center mb-3">
              <Mail size={16} className="me-2" />
              <small>info@furnishop.com</small>
            </div>
            
            <div className="mt-3">
              <h6>Newsletter</h6>
              <div className="input-group input-group-sm">
                <input type="email" className="form-control" placeholder="Your email" />
                <button className="btn btn-primary" type="button">Subscribe</button>
              </div>
            </div>
          </div>
        </div>

        <hr className="my-4" />
        
        <div className="row align-items-center">
          <div className="col-md-6">
            <p className="mb-0">&copy; 2024 FurniShop. All rights reserved.</p>
          </div>
          <div className="col-md-6 text-md-end">
            <a href="#" className="text-light text-decoration-none me-3">Privacy Policy</a>
            <a href="#" className="text-light text-decoration-none me-3">Terms of Service</a>
            <a href="#" className="text-light text-decoration-none">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;