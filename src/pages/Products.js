

import React from "react";
import { products } from "../data/products";
import ProductCard from "../components/ProductCard";

function Products() {
  return (
    <div>
      <h2>Available Deals</h2>

      <div
        style={{
          display: "flex",
          gap: "20px",
          flexWrap: "wrap"
        }}
      >
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

export default Products;