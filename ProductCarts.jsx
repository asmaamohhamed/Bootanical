import React, { useContext } from "react";
import { FaShoppingCart, FaHeart } from "react-icons/fa";
import { CartContext } from "../../context/CartContext.jsx"; // تأكدي المسار صحيح

export default function ProductCarts({ product }) {
  const { addToCart, addToWishlist } = useContext(CartContext);

  return (
    <div className="card overflow-hidden relative bg-white rounded shadow-lg border-gray-300">
      <div className="p-5">
        <img
          src={product.image}
          className="w-full h-70 object-cover"
          alt={product.title}
        />
      </div>

      {product.discount > 0 && (
        <div className="bg-red-500 text-white py-1 text-sm rotate-45 px-3 w-40 text-center rounded top-5 start-10 absolute">
          {product.discount}%
        </div>
      )}

      <div className="p-5 flex flex-col gap-2 items-center">
        <p className="font-extrabold text-xl text-center">{product.title}</p>
        <p className="font-bold">${product.price}</p>

        <div className="w-full flex items-center justify-between mt-2">
          <button
            onClick={() => addToWishlist(product)}
            className="p-2 cursor-pointer rounded bg-blue-500 text-white hover:text-red-700 duration-300"
          >
            <FaHeart />
          </button>
          <button
            onClick={() => addToCart(product)}
            className="p-2 cursor-pointer rounded bg-green-500 text-white hover:text-black duration-300"
          >
            <FaShoppingCart />
          </button>
        </div>
      </div>
    </div>
  );
}