import React from "react";
import "./Orderspage.css";

const Orderspage = () => {
  const order = JSON.parse(localStorage.getItem("orders"));

  if (!order || order.products.length === 0) {
    return <h2 className="empty-order">No Orders Found</h2>;
  }

  const totalAmount = order.products.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="orders-page">
      <h2 className="orders-title">My Orders</h2>

      <div className="orders-container">
        {order.products.map((item) => (
          <div className="order-row" key={item.id}>
            <div className="order-product">
              <img src={item.img} alt={item.name} />
              <span>{item.name}</span>
            </div>

            <div className="order-price">₹{item.price}</div>

            <div className="order-qty">
              Qty: {item.quantity}
            </div>

            <div className="order-subtotal">
              ₹{item.price * item.quantity}
            </div>
          </div>
        ))}
      </div>

      <div className="order-total-box">
        <span>Total Amount</span>
        <strong>₹{totalAmount}</strong>
      </div>
    </div>
  );
};

export default Orderspage;
