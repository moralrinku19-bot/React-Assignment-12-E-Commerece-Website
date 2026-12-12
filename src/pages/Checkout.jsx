
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { clearCart } from "../redux/cartSlice";
import { formatIndianPrice } from "../utils/currency";
import "./Checkout.css";

function Checkout() {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  const [customer, setCustomer] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    pincode: "",
  });

  const [orderPlaced, setOrderPlaced] = useState(null);

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const gst = subtotal * 0.18;
  const total = subtotal + gst;

  const handleChange = (event) => {
    setCustomer({
      ...customer,
      [event.target.name]: event.target.value,
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const previousOrders = JSON.parse(
      localStorage.getItem("shopEaseOrders") || "[]"
    );
    const order = {
      id: Date.now(),
      date: new Intl.DateTimeFormat("en-IN").format(new Date()),
      status: "Confirmed",
      items: cartItems.map((item) => ({ ...item })),
      total,
    };

    localStorage.setItem(
      "shopEaseOrders",
      JSON.stringify([order, ...previousOrders])
    );
    setOrderPlaced(order);
    dispatch(clearCart());
  };

  if (orderPlaced) {
    return (
      <div className="order-success">
        <h1>Order Placed Successfully!</h1>
        <p>Thank you for shopping with ShopEase.</p>
        <p>Your order total is {formatIndianPrice(orderPlaced.total)}.</p>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="checkout-empty">
        <h2>Your cart is empty.</h2>
        <p>Please add products before checkout.</p>
      </div>
    );
  }

  return (
    <section className="checkout-section">
      <h1>Checkout</h1>

      <div className="checkout-container">
        <form onSubmit={handleSubmit} className="checkout-form">
          <h2>Delivery Information</h2>

          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={customer.name}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={customer.email}
            onChange={handleChange}
            required
          />

          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            value={customer.phone}
            onChange={handleChange}
            required
          />

          <textarea
            name="address"
            placeholder="Full Delivery Address"
            value={customer.address}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="city"
            placeholder="City"
            value={customer.city}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="pincode"
            placeholder="PIN Code"
            value={customer.pincode}
            onChange={handleChange}
            pattern="[0-9]{6}"
            title="Enter a valid 6-digit PIN code"
            required
          />

          <button type="submit">
            Place Order
          </button>
        </form>

        <div className="checkout-summary">
          <h2>Order Summary</h2>

          {cartItems.map((item) => (
            <p key={item.id}>
              {item.title} × {item.quantity}
            </p>
          ))}

          <p>Subtotal: {formatIndianPrice(subtotal)}</p>
          <p>GST (18%): {formatIndianPrice(gst)}</p>

          <h3>Total: {formatIndianPrice(total)}</h3>
        </div>
      </div>
    </section>
  );
}

export default Checkout;
