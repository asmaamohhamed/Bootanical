import React, { useContext } from "react";
import { CartContext } from "../context/CartContext.jsx";
import { FaTrash } from "react-icons/fa";
import { Link } from "react-router-dom";
import './../../src/index.css'

export default function CartPage() {
  const {
    cart,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
  } = useContext(CartContext);

  
  const totalPrice = cart.reduce((acc, item) => {
    const discountedPrice =
      item.price * (1 - (item.discount || 0) / 100);

    return acc + discountedPrice * item.quantity;
  }, 0);

  if (cart.length === 0) {
    return (
      <div className="container mx-auto p-6 text-center">
        <h2 className="text-2xl font-bold mb-4">Your Cart is Empty</h2>
        <Link
          to="/shop"
          className="text-white bg-green-600 px-4 py-2 rounded hover:bg-green-700"
        >
          Go to Shop
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-6">
      <h2 className="text-2xl font-bold mb-6">Your Shopping Cart</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {cart.map((item) => {
          const discountedPrice =
            item.price * (1 - (item.discount || 0) / 100);

          return (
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
                <h3 className="font-bold text-xl">{item.title}</h3>

                <p>
                  Price: ${discountedPrice.toFixed(2)}
                  {item.discount > 0 && (
                    <span className="line-through opacity-50 ml-2">
                      ${item.price}
                    </span>
                  )}
                </p>

                <div className="flex items-center gap-3 mt-2">
                  <button
                    onClick={() => decreaseQuantity(item.id)}
                    disabled={item.quantity === 1}
                    className="px-3 py-1 bg-gray-200 rounded disabled:opacity-40"
                  >
                    -
                  </button>

                  <span className="font-bold">
                    {item.quantity}
                  </span>

                  <button
                    onClick={() => increaseQuantity(item.id)}
                    className="px-3 py-1 bg-gray-200 rounded"
                  >
                    +
                  </button>
                </div>

                <p className="mt-2 font-semibold">
                  Subtotal: $
                  {(discountedPrice * item.quantity).toFixed(2)}
                </p>
              </div>

              <button
                onClick={() => removeFromCart(item.id)}
                className="p-2 text-red-600 hover:text-red-800"
              >
                <FaTrash />
              </button>
            </div>
          );
        })}
      </div>

      <div className="mt-6 text-right">
        <h3 className="text-xl font-bold">
          Total: ${totalPrice.toFixed(2)}
        </h3>

        <button className="mt-4 bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700">
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
}