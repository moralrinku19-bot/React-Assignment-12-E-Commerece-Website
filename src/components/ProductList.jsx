
import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link, useSearchParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addToCart } from "../redux/cartSlice";
import { formatIndianPrice } from "../utils/currency";
import "./ProductList.css";

function ProductList() {
  const dispatch = useDispatch();
  const [searchParams, setSearchParams] = useSearchParams();
  const searchTerm = searchParams.get("search") ?? "";

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    axios
      .get("https://fakestoreapi.com/products")
      .then((response) => {
        setProducts(response.data);
        setLoading(false);
      })
      .catch(() => {
        setError("Unable to load products. Please try again.");
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <h2 className="loading">Loading products...</h2>;
  }

  if (error) {
    return <h2 className="error">{error}</h2>;
  }

  const filteredProducts = products.filter((product) =>
    product.title
      .toLowerCase()
      .includes(searchTerm.trim().toLowerCase())
  );

  const handleSearchChange = (event) => {
    const query = event.target.value;
    setSearchParams((currentParams) => {
      const nextParams = new URLSearchParams(currentParams);
      if (query) {
        nextParams.set("search", query);
      } else {
        nextParams.delete("search");
      }
      return nextParams;
    }, { replace: true });
  };

  return (
    <section id="products" className="products-section">
      <div className="products-heading">
        <span>OUR COLLECTION</span>
        <h2>Featured Products</h2>
        <p>Explore our handpicked products just for you.</p>
      </div>

      <div className="product-search">
        <input
          type="search"
          placeholder="Search products..."
          aria-label="Search products"
          value={searchTerm}
          onChange={handleSearchChange}
        />
      </div>

      <div className="products-grid">
        {filteredProducts.map((product) => (
          <div className="product-card" key={product.id}>
            <div className="product-image">
              <img src={product.image} alt={product.title} />
            </div>

            <div className="product-info">
              <h3>{product.title}</h3>

              <p className="product-rating">
                ⭐ {product.rating.rate} ({product.rating.count})
              </p>

              <h4>{formatIndianPrice(product.price)}</h4>

              <Link
                to="/product-details"
                state={{ product: product }}
                className="view-details-button"
              >
                View Details
              </Link>

              <button
                type="button"
                onClick={() => dispatch(addToCart(product))}
              >
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <p className="no-products">
          No products match your search.
        </p>
      )}
    </section>
  );
}

export default ProductList;
