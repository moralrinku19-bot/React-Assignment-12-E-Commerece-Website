
import React from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  removeFromCart,
  updateQuantity,
  clearCart,
} from "../redux/cartSlice";
import { formatIndianPrice } from "../utils/currency";
import "./Cart.css";

function Cart() {
  const dispatch = useDispatch();

  const cartItems = useSelector(
    (state) => state.cart.items
  );

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  if (cartItems.length === 0) {
    return (
      <div className="empty-cart">
        <h2>Your Shopping Cart is Empty</h2>
        <p>Add some products to start shopping!</p>
      </div>
    );
  }

  return (
    <section className="cart-section">
      <h1>Shopping Cart</h1>

      <div className="cart-container">
        <div className="cart-items">
          {cartItems.map((item) => (
            <div className="cart-item" key={item.id}>
              <img src={item.image} alt={item.title} />

              <div className="cart-details">
                <h3>{item.title}</h3>
                <p>{formatIndianPrice(item.price)}</p>

                <div className="quantity-controls">
                  <button
                    onClick={() =>
                      dispatch(
                        updateQuantity({
                          id: item.id,
                          quantity: item.quantity - 1,
                        })
                      )
                    }
                    disabled={item.quantity === 1}
                  >
                    -
                  </button>

                  <span>{item.quantity}</span>

                  <button
                    onClick={() =>
                      dispatch(
                        updateQuantity({
                          id: item.id,
                          quantity: item.quantity + 1,
                        })
                      )
                    }
                  >
                    +
                  </button>
                </div>

                <button
                  className="remove-button"
                  onClick={() =>
                    dispatch(removeFromCart(item.id))
                  }
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="cart-summary">
          <h2>Order Summary</h2>
          <p>Subtotal: {formatIndianPrice(total)}</p>
          <p>GST (18%): {formatIndianPrice(total * 0.18)}</p>
          <h3>
            Total: {formatIndianPrice(total * 1.18)}
          </h3>

          <button
            className="clear-button"
            onClick={() => dispatch(clearCart())}
          >
            Clear Cart
          </button>
          <Link to="/checkout" className="checkout-button">
  Proceed to Checkout
</Link>
        </div>
      </div>
    </section>
  );
}

export default Cart;
