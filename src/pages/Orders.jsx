
import React from "react";
import { useNavigate } from "react-router-dom";
import { formatIndianPrice } from "../utils/currency";
import "./Orders.css";

function Orders() {
  const navigate = useNavigate();

  const orders = JSON.parse(
    localStorage.getItem("shopEaseOrders") || "[]"
  );

  return (
    <section className="orders-section">
      <h1>My Orders</h1>
      <p className="orders-subtitle">
        View your previous ShopEase purchases.
      </p>

      {orders.length === 0 ? (
        <div className="empty-orders">
          <h2>No Orders Yet</h2>
          <p>Your placed orders will appear here.</p>
          <button onClick={() => navigate("/")}>
            Start Shopping
          </button>
        </div>
      ) : (
        <div className="orders-list">
          {orders.map((order) => (
            <div className="order-card" key={order.id}>
              <div className="order-header">
                <h3>Order #{order.id}</h3>
                <span>{order.status}</span>
              </div>

              <p>Date: {order.date}</p>

              {order.items.map((item) => (
                <p key={item.id}>
                  {item.title} × {item.quantity}
                </p>
              ))}

              <h3>Total: {formatIndianPrice(order.total)}</h3>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default Orders;
