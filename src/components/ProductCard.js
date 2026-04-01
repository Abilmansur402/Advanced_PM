import React from "react";
import CountdownTimer from "./CountdownTimer";
function ProductCard({ product }) {
  const discount = Math.round(
    ((product.oldPrice - product.newPrice) / product.oldPrice) * 100
  );

  return (
    <div style={{
      border: "1px solid #ddd",
      borderRadius: "12px",
      padding: "15px",
      width: "220px",
      background: "#fff",
      boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
    }}>
      <img
        src={product.image}
        alt={product.name}
        style={{ width: "100%", borderRadius: "8px" }}
      />

      <h3>{product.name}</h3>
      <p>{product.store}</p>

      <p style={{ textDecoration: "line-through", color: "gray" }}>
        {product.oldPrice} ₸
      </p>

      <p style={{ color: "green", fontWeight: "bold" }}>
        {product.newPrice} ₸
      </p>

      <p style={{ color: "red" }}>-{discount}%</p>
      <CountdownTimer expiresAt={product.expiresAt} />
    </div>
  );
}

export default ProductCard;