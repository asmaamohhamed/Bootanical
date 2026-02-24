import React, { useContext } from "react";
import { CartContext } from "../context/CartContext.jsx";
import { FaTrash, FaCartPlus } from "react-icons/fa";
import { Link } from "react-router-dom";

export default function WishlistPage() {
  const {
    wishlist,
    removeFromWishlist,
    addToCart,
  } = useContext(CartContext);

  if (wishlist.length === 0) {
    return (
      <div className="container mx-auto p-6 text-center">
        <h2 className="text-2xl font-bold mb-4">Your Wishlist is Empty</h2>
        <Link
          to="/shop"
          className="text-white bg-blue-600 px-4 py-2 rounded hover:bg-blue-700"
        >
          Go to Shop
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-6">
      <h2 className="text-2xl font-bold mb-6">Your Wishlist</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {wishlist.map((item) => (
          <div
            key={item.id}
            className="flex items-center bg-white dark:bg-gray-800 p-4 rounded shadow"
          >
            <img
              src={item.image}
              alt={item.title}
              className="w-24 h-24 object-cover rounded"
            />

            <div className="flex-1 ml-4">
              <h3 className="font-bold text-lg">{item.title}</h3>
              <p>
                Price: ${item.price}{" "}
                {item.discount > 0 && (
                  <span className="line-through opacity-50 ml-2">
                    ${(item.price / (1 - item.discount / 100)).toFixed(2)}
                  </span>
                )}
              </p>
              <p>Discount: {item.discount}%</p>
              <p>Stock: {item.stock}</p>

              <div className="flex gap-3 mt-2">
                <button
                  onClick={() => addToCart(item)}
                  className="flex items-center gap-1 px-3 py-1 bg-green-600 text-white rounded hover:bg-green-700"
                >
                  <FaCartPlus /> Add to Cart
                </button>

                <button
                  onClick={() => removeFromWishlist(item.id)}
                  className="p-2 text-red-600 hover:text-red-800"
                >
                  <FaTrash />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}