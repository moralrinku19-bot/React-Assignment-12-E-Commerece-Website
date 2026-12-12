
import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addToCart } from "../redux/cartSlice";
import { formatIndianPrice } from "../utils/currency";
import "./ProductDetails.css";

function ProductDetails() {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const product = location.state?.product;

  if (!product) {
    return (
      <div className="details-not-found">
        <h2>Product Details Not Found</h2>
        <button onClick={() => navigate("/")}>
          Back to Home
        </button>
      </div>
    );
  }

  return (
    <section className="product-details">
      <button
        className="back-button"
        onClick={() => navigate("/")}
      >
        ← Back to Products
      </button>

      <div className="details-container">
        <div className="details-image">
          <img src={product.image} alt={product.title} />
        </div>

        <div className="details-info">
          <span className="details-label">PRODUCT DETAILS</span>

          <h1>{product.title}</h1>

          <p className="details-rating">
            ⭐ {product.rating.rate} / 5
            ({product.rating.count} reviews)
          </p>

          <h2>{formatIndianPrice(product.price)}</h2>

          <h3>Description</h3>
          <p>{product.description}</p>

          <p className="details-category">
            Category: {product.category}
          </p>

          <button
            className="details-cart-button"
            onClick={() => dispatch(addToCart(product))}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </section>
  );
}

export default ProductDetails;
