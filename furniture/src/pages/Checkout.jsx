
import React, { useReducer } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../contexts/CardContext';
import { CreditCard, Lock, Truck, CheckCircle } from 'lucide-react';

// Initial state for reducer
const initialState = {
  step: 1,
  loading: false,
  formData: {
    // Shipping
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    apartment: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'United States',
    // Payment
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardName: '',
    // Billing same as shipping
    billingSame: true,
    // Billing (if different)
    billingAddress: '',
    billingCity: '',
    billingState: '',
    billingZipCode: '',
  },
};

// Reducer function
function reducer(state, action) {
  switch (action.type) {
    case 'SET_STEP':
      return { ...state, step: action.payload };
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    case 'UPDATE_FORM':
      return {
        ...state,
        formData: {
          ...state.formData,
          [action.payload.name]: action.payload.value,
        },
      };
    default:
      return state;
  }
}

const Checkout = () => {
  const { state: cartState, dispatch: cartDispatch } = useCart();
  const navigate = useNavigate();

  // useReducer replaces three useState hooks
  const [localState, dispatch] = useReducer(reducer, initialState);
  const { step, loading, formData } = localState;

  // Handler for form inputs
  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    dispatch({
      type: 'UPDATE_FORM',
      payload: { name, value: type === 'checkbox' ? checked : value },
    });
  };

  // Handler for order submission
  const handleSubmitOrder = async (e) => {
    e.preventDefault();
    dispatch({ type: 'SET_LOADING', payload: true });

    // Simulate payment processing
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // Clear cart and redirect
    cartDispatch({ type: 'CLEAR_CART' });
    dispatch({ type: 'SET_LOADING', payload: false });
    dispatch({ type: 'SET_STEP', payload: 4 }); // Success step
  };

  const subtotal = cartState.total;
  const shipping = subtotal > 500 ? 0 : 29.99;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  if (cartState.items.length === 0) {
    return (
      <div className="container py-5 text-center">
        <h2>Your cart is empty</h2>
        <Link to="/products" className="btn btn-primary mt-3">
          Continue Shopping
        </Link>
      </div>
    );
  }

  if (step === 4) {
    return (
      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-md-6 text-center">
            <CheckCircle size={64} className="text-success mb-3" />
            <h2 className="fw-bold text-success">Order Confirmed!</h2>
            <p className="text-muted mb-4">
              Thank you for your purchase. Your order has been successfully placed.
            </p>
            <div className="card">
              <div className="card-body">
                <h5 className="fw-bold">
                  Order #FN-2024-{Math.random().toString(36).substr(2, 6).toUpperCase()}
                </h5>
                <p className="mb-1">Total: ${total.toFixed(2)}</p>
                <p className="text-muted">You will receive an email confirmation shortly.</p>
              </div>
            </div>
            <div className="mt-4">
              <Link to="/products" className="btn btn-primary me-2">
                Continue Shopping
              </Link>
              <Link to="/" className="btn btn-outline-primary">
                Return Home
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-4">
      <div className="row">
        {/* Checkout Steps */}
        <div className="col-12 mb-4">
          <div className="d-flex justify-content-center">
            <div className="d-flex align-items-center">
              <div
                className={`rounded-circle d-flex align-items-center justify-content-center me-2 ${
                  step >= 1 ? 'bg-primary text-white' : 'bg-light'
                }`}
                style={{ width: '32px', height: '32px' }}
              >
                1
              </div>
              <span className={step >= 1 ? 'fw-bold' : 'text-muted'}>Shipping</span>
              <div className="mx-3">→</div>
              <div
                className={`rounded-circle d-flex align-items-center justify-content-center me-2 ${
                  step >= 2 ? 'bg-primary text-white' : 'bg-light'
                }`}
                style={{ width: '32px', height: '32px' }}
              >
                2
              </div>
              <span className={step >= 2 ? 'fw-bold' : 'text-muted'}>Payment</span>
              <div className="mx-3">→</div>
              <div
                className={`rounded-circle d-flex align-items-center justify-content-center me-2 ${
                  step >= 3 ? 'bg-primary text-white' : 'bg-light'
                }`}
                style={{ width: '32px', height: '32px' }}
              >
                3
              </div>
              <span className={step >= 3 ? 'fw-bold' : 'text-muted'}>Review</span>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="col-lg-8">
          <form onSubmit={handleSubmitOrder}>
            {/* Step 1: Shipping Information */}
            {step === 1 && (
              <div className="card">
                <div className="card-header">
                  <h5 className="fw-bold mb-0 d-flex align-items-center">
                    <Truck size={20} className="me-2" />
                    Shipping Information
                  </h5>
                </div>
                <div className="card-body">
                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label className="form-label">First Name *</label>
                      <input
                        type="text"
                        className="form-control"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                    <div className="col-md-6 mb-3">
                      <label className="form-label">Last Name *</label>
                      <input
                        type="text"
                        className="form-control"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                  </div>
                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label className="form-label">Email *</label>
                      <input
                        type="email"
                        className="form-control"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                    <div className="col-md-6 mb-3">
                      <label className="form-label">Phone</label>
                      <input
                        type="tel"
                        className="form-control"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                      />
                    </div>
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Address *</label>
                    <input
                      type="text"
                      className="form-control"
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Apartment, suite, etc. (optional)</label>
                    <input
                      type="text"
                      className="form-control"
                      name="apartment"
                      value={formData.apartment}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div className="row">
                    <div className="col-md-4 mb-3">
                      <label className="form-label">City *</label>
                      <input
                        type="text"
                        className="form-control"
                        name="city"
                        value={formData.city}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                    <div className="col-md-4 mb-3">
                      <label className="form-label">State *</label>
                      <select
                        className="form-select"
                        name="state"
                        value={formData.state}
                        onChange={handleInputChange}
                        required
                      >
                        <option value="">Select State</option>
                        <option value="CA">California</option>
                        <option value="NY">New York</option>
                        <option value="TX">Texas</option>
                        <option value="FL">Florida</option>
                        {/* Add more states as needed */}
                      </select>
                    </div>
                    <div className="col-md-4 mb-3">
                      <label className="form-label">ZIP Code *</label>
                      <input
                        type="text"
                        className="form-control"
                        name="zipCode"
                        value={formData.zipCode}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                  </div>
                  <div className="d-flex justify-content-end">
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={() => dispatch({ type: 'SET_STEP', payload: 2 })}
                    >
                      Continue to Payment
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Step 2: Payment Information */}
            {step === 2 && (
              <div className="card">
                <div className="card-header">
                  <h5 className="fw-bold mb-0 d-flex align-items-center">
                    <CreditCard size={20} className="me-2" />
                    Payment Information
                  </h5>
                </div>
                <div className="card-body">
                  <div className="mb-3">
                    <label className="form-label">Card Number *</label>
                    <div className="input-group">
                      <input
                        type="text"
                        className="form-control"
                        name="cardNumber"
                        placeholder="1234 5678 9012 3456"
                        value={formData.cardNumber}
                        onChange={handleInputChange}
                        required
                      />
                      <span className="input-group-text">
                        <Lock size={16} />
                      </span>
                    </div>
                  </div>
                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label className="form-label">Expiry Date *</label>
                      <input
                        type="text"
                        className="form-control"
                        name="expiryDate"
                        placeholder="MM/YY"
                        value={formData.expiryDate}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                    <div className="col-md-6 mb-3">
                      <label className="form-label">CVV *</label>
                      <input
                        type="text"
                        className="form-control"
                        name="cvv"
                        placeholder="123"
                        value={formData.cvv}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                  </div>
                  <div className="mb-4">
                    <label className="form-label">Name on Card *</label>
                    <input
                      type="text"
                      className="form-control"
                      name="cardName"
                      value={formData.cardName}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className="form-check mb-4">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      name="billingSame"
                      checked={formData.billingSame}
                      onChange={handleInputChange}
                    />
                    <label className="form-check-label">
                      Billing address is same as shipping address
                    </label>
                  </div>
                  <div className="d-flex justify-content-between">
                    <button
                      type="button"
                      className="btn btn-outline-secondary"
                      onClick={() => dispatch({ type: 'SET_STEP', payload: 1 })}
                    >
                      Back to Shipping
                    </button>
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={() => dispatch({ type: 'SET_STEP', payload: 3 })}
                    >
                      Review Order
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Review Order */}
            {step === 3 && (
              <div className="card">
                <div className="card-header">
                  <h5 className="fw-bold mb-0">Review Your Order</h5>
                </div>
                <div className="card-body">
                  {/* Order Items */}
                  <div className="mb-4">
                    <h6 className="fw-bold">Order Items</h6>
                    {cartState.items.map((item, index) => (
                      <div
                        key={`${item.id}-${index}`}
                        className="d-flex justify-content-between align-items-center py-2 border-bottom"
                      >
                        <div className="d-flex align-items-center">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="me-3 rounded"
                            style={{ width: '50px', height: '50px', objectFit: 'cover' }}
                          />
                          <div>
                            <div className="fw-medium">{item.name}</div>
                            <small className="text-muted">
                              Qty: {item.quantity}{' '}
                              {item.selectedColor && `• Color: ${item.selectedColor}`}
                            </small>
                          </div>
                        </div>
                        <div className="fw-bold">
                          ${(item.price * item.quantity).toFixed(2)}
                        </div>
                      </div>
                    ))}
                  </div>
                  {/* Shipping Address */}
                  <div className="mb-4">
                    <h6 className="fw-bold">Shipping Address</h6>
                    <address className="mb-0">
                      {formData.firstName} {formData.lastName}
                      <br />
                      {formData.address}
                      <br />
                      {formData.apartment && `${formData.apartment}\n`}
                      {formData.city}, {formData.state} {formData.zipCode}
                    </address>
                  </div>
                  {/* Payment Method */}
                  <div className="mb-4">
                    <h6 className="fw-bold">Payment Method</h6>
                    <div>**** **** **** {formData.cardNumber.slice(-4)}</div>
                    <small className="text-muted">{formData.cardName}</small>
                  </div>
                  <div className="d-flex justify-content-between">
                    <button
                      type="button"
                      className="btn btn-outline-secondary"
                      onClick={() => dispatch({ type: 'SET_STEP', payload: 2 })}
                    >
                      Back to Payment
                    </button>
                    <button
                      type="submit"
                      className="btn btn-success btn-lg"
                      disabled={loading}
                    >
                      {loading ? (
                        <>
                          <span className="spinner-border spinner-border-sm me-2" />
                          Processing...
                        </>
                      ) : (
                        `Place Order - $${total.toFixed(2)}`
                      )}
                    </button>
                  </div>
                </div>
              </div>
            )}
          </form>
        </div>

        {/* Order Summary Sidebar */}
        <div className="col-lg-4">
          <div className="card sticky-top" style={{ top: '1rem' }}>
            <div className="card-header">
              <h5 className="fw-bold mb-0">Order Summary</h5>
            </div>
            <div className="card-body">
              <div className="d-flex justify-content-between mb-2">
                <span>Subtotal ({cartState.itemCount} items)</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="d-flex justify-content-between mb-2">
                <span>Shipping</span>
                <span>{shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span>
              </div>
              <div className="d-flex justify-content-between mb-2">
                <span>Tax</span>
                <span>${tax.toFixed(2)}</span>
              </div>
              <hr />
              <div className="d-flex justify-content-between fw-bold fs-5">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
              {shipping === 0 && (
                <div className="alert alert-success mt-3">
                  <small>🎉 You're getting FREE shipping!</small>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
