import React from "react";
import productsData from "../../../backend/db.json";
import ProductCarts from "../components/products/ProductCarts";

export default function Store() {
  const { products } = productsData;

  return (
    <div className="container mx-auto p-6">
      <h2 className="text-2xl font-bold mb-6 text-center">Our Products</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <ProductCarts key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}