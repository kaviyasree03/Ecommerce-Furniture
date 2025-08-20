import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useProducts, useCategories } from "../hooks/useProducts"; // updated hooks
import ProductCard from "../components/ProductCard";

import {
  ChevronRight,
  Star,
  Truck,
  Shield,
  Headphones,
  RotateCcw,
} from "lucide-react";

const Home = () => {
  const { products, loading } = useProducts();
  const { categories } = useCategories();
  const [featuredProducts, setFeaturedProducts] = useState([]);

  useEffect(() => {
    if (products.length > 0) {
      // Get featured products (highest rated)
      const featured = products
        .filter((p) => p.inStock)
        .sort((a, b) => b.rating - a.rating)
        .slice(0, 4);
      setFeaturedProducts(featured);
    }
  }, [products]);

  if (loading) {
    return (
      <div
        className="d-flex justify-content-center align-items-center"
        style={{ minHeight: "400px" }}
      >
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-light py-5">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <h1 className="display-4 fw-bold mb-3">
                Transform Your Space with Premium Furniture
              </h1>
              <p className="lead mb-4">
                Discover our curated collection of modern furniture designed to
                elevate your home. From contemporary sofas to elegant dining
                sets, find pieces that reflect your style.
              </p>
              <div className="d-flex gap-3">
                <Link to="/products" className="btn btn-primary btn-lg">
                  Shop Now
                  <ChevronRight size={20} className="ms-1" />
                </Link>
                <Link
                  to="/products?sale=true"
                  className="btn btn-outline-primary btn-lg"
                >
                  View Sale Items
                </Link>
              </div>
            </div>
            <div className="col-lg-6">
              <img
                src="https://images.pexels.com/photos/1148955/pexels-photo-1148955.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Modern Living Room"
                className="img-fluid rounded shadow"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-5">
        <div className="container">
          <div className="row">
            <div className="col-md-3 col-sm-6 mb-4">
              <div className="text-center">
                <div
                  className="bg-primary text-white rounded-circle d-inline-flex align-items-center justify-content-center mb-3"
                  style={{ width: "60px", height: "60px" }}
                >
                  <Truck size={24} />
                </div>
                <h5 className="fw-bold">Free Shipping</h5>
                <p className="text-muted">Free delivery on orders over $500</p>
              </div>
            </div>
            <div className="col-md-3 col-sm-6 mb-4">
              <div className="text-center">
                <div
                  className="bg-primary text-white rounded-circle d-inline-flex align-items-center justify-content-center mb-3"
                  style={{ width: "60px", height: "60px" }}
                >
                  <Shield size={24} />
                </div>
                <h5 className="fw-bold">Quality Guarantee</h5>
                <p className="text-muted">
                  Premium materials and craftsmanship
                </p>
              </div>
            </div>
            <div className="col-md-3 col-sm-6 mb-4">
              <div className="text-center">
                <div
                  className="bg-primary text-white rounded-circle d-inline-flex align-items-center justify-content-center mb-3"
                  style={{ width: "60px", height: "60px" }}
                >
                  <Headphones size={24} />
                </div>
                <h5 className="fw-bold">24/7 Support</h5>
                <p className="text-muted">Expert customer service team</p>
              </div>
            </div>
            <div className="col-md-3 col-sm-6 mb-4">
              <div className="text-center">
                <div
                  className="bg-primary text-white rounded-circle d-inline-flex align-items-center justify-content-center mb-3"
                  style={{ width: "60px", height: "60px" }}
                >
                  <RotateCcw size={24} />
                </div>
                <h5 className="fw-bold">Easy Returns</h5>
                <p className="text-muted">30-day hassle-free returns</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-5 bg-light">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="fw-bold">Shop by Category</h2>
            <p className="text-muted">
              Find the perfect furniture for every room in your home
            </p>
          </div>
          <div className="row">
            {categories.map((category) => (
              <div key={category.id} className="col-lg-3 col-md-6 mb-4">
                <Link
                  to={`/products?category=${category.id}`}
                  className="text-decoration-none"
                >
                  <div className="card border-0 shadow-sm h-100 position-relative overflow-hidden">
                    <img
                      src={category.image}
                      alt={category.name}
                      className="card-img-top"
                      style={{
                        height: "200px",
                        objectFit: "cover",
                        transition: "transform 0.3s ease",
                      }}
                    />
                    <div
                      className="position-absolute top-0 start-0 w-100 h-100 d-flex align-items-end"
                      style={{
                        background:
                          "linear-gradient(transparent, rgba(0,0,0,0.7))",
                      }}
                    >
                      <div className="text-white p-3">
                        <h5 className="fw-bold mb-0">{category.name}</h5>
                      </div>
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-5">
        <div className="container">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <div>
              <h2 className="fw-bold mb-1">Featured Products</h2>
              <p className="text-muted">
                Our most popular and highest-rated items
              </p>
            </div>
            <Link to="/products" className="btn btn-outline-primary">
              View All Products
              <ChevronRight size={16} className="ms-1" />
            </Link>
          </div>
          <div className="row">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-5 bg-primary text-white">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <h3 className="fw-bold mb-2">
                Stay Updated with Our Latest Collections
              </h3>
              <p className="mb-0">
                Get exclusive offers and be the first to know about new arrivals
              </p>
            </div>
            <div className="col-lg-6">
              <div className="input-group">
                <input
                  type="email"
                  className="form-control"
                  placeholder="Enter your email address"
                />
                <button
                  className="btn btn-light text-primary fw-bold"
                  type="button"
                >
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
