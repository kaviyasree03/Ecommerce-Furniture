import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../contexts/CardContext";
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react";

const Cart = () => {
  const { state, dispatch } = useCart();

  const updateQuantity = (id, quantity) => {
    dispatch({ type: "UPDATE_QUANTITY", payload: { id, quantity } });
  };

  const removeItem = (id) => {
    dispatch({ type: "REMOVE_ITEM", payload: id });
  };

  const clearCart = () => {
    dispatch({ type: "CLEAR_CART" });
  };

  if (state.items.length === 0) {
    return (
      <div className="container py-5">
        <div className="text-center">
          <ShoppingBag size={64} className="text-muted mb-3" />
          <h2 className="fw-bold mb-3">Your Cart is Empty</h2>
          <p className="text-muted mb-4">
            Looks like you haven't added any items to your cart yet.
          </p>
          <Link to="/products" className="btn btn-primary btn-lg">
            Start Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold">Shopping Cart ({state.itemCount} items)</h2>
        <button className="btn btn-outline-danger" onClick={clearCart}>
          Clear Cart
        </button>
      </div>

      <div className="row">
        {/* Cart Items */}
        <div className="col-lg-8">
          <div className="card">
            <div className="card-body">
              {state.items.map((item, index) => (
                <div
                  key={`${item.id}-${item.selectedColor}-${index}`}
                  className="row align-items-center py-3 border-bottom"
                >
                  <div className="col-md-2">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="img-fluid rounded"
                      style={{ height: "80px", objectFit: "cover" }}
                    />
                  </div>

                  <div className="col-md-4">
                    <Link
                      to={`/product/${item.id}`}
                      className="text-decoration-none"
                    >
                      <h6 className="fw-bold mb-1">{item.name}</h6>
                    </Link>
                    <small className="text-muted">
                      {item.selectedColor && `Color: ${item.selectedColor}`}
                    </small>
                    <div className="mt-1">
                      <span className="badge bg-light text-dark small">
                        {item.category.replace("-", " ").toUpperCase()}
                      </span>
                    </div>
                  </div>

                  <div className="col-md-2">
                    <div className="fw-bold">${item.price}</div>
                    {item.originalPrice > item.price && (
                      <small className="text-muted text-decoration-line-through">
                        ${item.originalPrice}
                      </small>
                    )}
                  </div>

                  <div className="col-md-2">
                    <div className="input-group input-group-sm">
                      <button
                        className="btn btn-outline-secondary"
                        onClick={() =>
                          updateQuantity(item.id, item.quantity - 1)
                        }
                      >
                        <Minus size={12} />
                      </button>
                      <input
                        type="number"
                        className="form-control text-center"
                        value={item.quantity}
                        onChange={(e) =>
                          updateQuantity(item.id, parseInt(e.target.value) || 1)
                        }
                        min="1"
                      />
                      <button
                        className="btn btn-outline-secondary"
                        onClick={() =>
                          updateQuantity(item.id, item.quantity + 1)
                        }
                      >
                        <Plus size={12} />
                      </button>
                    </div>
                  </div>

                  <div className="col-md-1">
                    <div className="fw-bold">
                      ${(item.price * item.quantity).toFixed(2)}
                    </div>
                  </div>

                  <div className="col-md-1">
                    <button
                      className="btn btn-outline-danger btn-sm"
                      onClick={() => removeItem(item.id)}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Order Summary */}
        <div className="col-lg-4">
          <div className="card">
            <div className="card-header">
              <h5 className="fw-bold mb-0">Order Summary</h5>
            </div>
            <div className="card-body">
              <div className="d-flex justify-content-between mb-2">
                <span>Subtotal ({state.itemCount} items)</span>
                <span>${state.total.toFixed(2)}</span>
              </div>
              <div className="d-flex justify-content-between mb-2">
                <span>Shipping</span>
                <span>{state.total > 500 ? "FREE" : "$29.99"}</span>
              </div>
              <div className="d-flex justify-content-between mb-2">
                <span>Tax</span>
                <span>${(state.total * 0.08).toFixed(2)}</span>
              </div>
              <hr />
              <div className="d-flex justify-content-between fw-bold fs-5">
                <span>Total</span>
                <span>
                  $
                  {(
                    state.total +
                    (state.total > 500 ? 0 : 29.99) +
                    state.total * 0.08
                  ).toFixed(2)}
                </span>
              </div>

              <div className="mt-3">
                <Link to="/checkout" className="btn btn-primary w-100 btn-lg">
                  Proceed to Checkout
                </Link>
              </div>

              {state.total < 500 && (
                <div className="alert alert-info mt-3">
                  <small>
                    Add ${(500 - state.total).toFixed(2)} more to get FREE
                    shipping!
                  </small>
                </div>
              )}
            </div>
          </div>

          {/* Promo Code */}
          <div className="card mt-3">
            <div className="card-body">
              <h6 className="fw-bold">Promo Code</h6>
              <div className="input-group">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Enter code"
                />
                <button className="btn btn-outline-primary" type="button">
                  Apply
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Continue Shopping */}
      <div className="mt-4">
        <Link to="/products" className="btn btn-outline-primary">
          ← Continue Shopping
        </Link>
      </div>
    </div>
  );
};

export default Cart;
