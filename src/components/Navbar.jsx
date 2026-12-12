
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import {
  ShoppingCart,
  Search,
  AccountCircle,
  Favorite,
} from "@mui/icons-material";
import "./Navbar.css";

function Navbar() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const cartItems = useSelector((state) => state.cart.items);

  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const handleSearch = (event) => {
    event.preventDefault();
    const query = searchTerm.trim();

    navigate({
      pathname: "/",
      search: query ? `?search=${encodeURIComponent(query)}` : "",
      hash: "#products",
    });
  };

  return (
    <nav className="navbar">
      <Link to="/" className="nav-logo">
        <ShoppingCart />
        <h2>ShopEase</h2>
      </Link>

      <form className="nav-search" role="search" onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Search for products..."
          aria-label="Search for products"
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
        />
        <button type="submit" aria-label="Search">
          <Search />
        </button>
      </form>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/#products">Products</Link>
        <Link to="/orders">My Orders</Link>
      </div>

      <div className="nav-icons">
        <button type="button" aria-label="Wishlist">
          <Favorite />
        </button>

        <Link to="/login" aria-label="Account">
          <AccountCircle />
        </Link>

        <Link to="/cart" className="cart-link">
          <ShoppingCart />
          <span>{cartCount}</span>
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
