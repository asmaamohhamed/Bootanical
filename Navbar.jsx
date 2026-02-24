import { useState, useEffect, useContext } from "react";
import { Link } from "react-router-dom";
import { FaHeart, FaShoppingCart, FaMoon, FaSun } from "react-icons/fa";
import { CartContext } from "../context/CartContext.jsx";

export default function Navbar() {
  const { cart, wishlist } = useContext(CartContext);

  const [isOpen, setIsOpen] = useState(false);
  const [dark, setDark] = useState(false);

  useEffect(() => {
    if (localStorage.theme === "dark") {
      document.documentElement.classList.add("dark");
      setDark(true);
    }
  }, []);

  const toggleTheme = () => {
    document.documentElement.classList.toggle("dark");
    const isDark = document.documentElement.classList.contains("dark");
    localStorage.theme = isDark ? "dark" : "light";
    setDark(isDark);
  };

  return (
    <nav className="bg-white shadow-md sticky top-0 w-full z-50 dark:bg-gray-900 text-gray-800 dark:text-white">
      <div className="container mx-auto px-6 py-4 flex items-center justify-between">

        <div className="flex items-center space-x-4">
          <Link to="/" className="text-xl font-bold text-green-900 dark:text-green-400">
            Botanical
          </Link>

          <select className="border border-gray-300 rounded text-sm px-2 py-1 bg-white dark:bg-gray-800 dark:text-white">
            <option value="en">ENG</option>
            <option value="fr">FR</option>
          </select>

          <select className="border border-gray-300 rounded text-sm px-2 py-1 bg-white dark:bg-gray-800 dark:text-white">
            <option value="usd">USD</option>
            <option value="eur">EUR</option>
          </select>
        </div>

        <div className="hidden md:flex items-center space-x-8 text-2xl ">
          <ul className="flex space-x-6 text-xl font-medium text-gray-700 dark:text-gray-300">
            <li>
              <Link to="/" className="hover:text-green-600">Home</Link>
            </li>
            <li>
              <Link to="/shop" className="hover:text-green-600">Shop</Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-green-600">About</Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-green-600">Contact</Link>
            </li>
          </ul>

          <div className="flex space-x-6 text-xl">
            <Link to="/login" className="hover:text-green-600">Login</Link>
            <Link to="/register" className="hover:text-green-600">Register</Link>
          </div>

          <div className="flex items-center space-x-4 text-gray-700 dark:text-gray-300">
            

            <Link to="/wishlist" className="relative hover:text-green-600 p-2 rounded-md">
              <FaHeart size={18} />
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs px-1 rounded-full">
                  {wishlist.length}
                </span>
              )}
            </Link>

            <Link to="/cart" className="relative hover:text-green-600 p-2 rounded-md">
              <FaShoppingCart size={18} />
              {cart.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs px-1 rounded-full">
                  {cart.length}
                </span>
              )}
            </Link>

            <button
              onClick={toggleTheme}
              className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700"
              aria-label="Toggle Dark Mode"
            >
              {dark ? <FaSun /> : <FaMoon />}
            </button>
          </div>
        </div>

        <div className="md:hidden flex items-center space-x-4">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 z-50"
            aria-label="Toggle Dark Mode"
          >
            {dark ? <FaSun /> : <FaMoon />}
          </button>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-gray-800 dark:text-white focus:outline-none text-2xl"
            aria-label="Toggle Menu"
          >
            {isOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700">
          <ul className="px-6 py-4 space-y-3 text-gray-700 dark:text-gray-300 text-sm font-medium">
            <li><Link to="/" className="block hover:text-green-600">Home</Link></li>
            <li><Link to="/shop" className="block hover:text-green-600">Shop</Link></li>
            <li><Link to="/about" className="block hover:text-green-600">About</Link></li>
            <li><Link to="/contact" className="block hover:text-green-600">Contact</Link></li>
            <li><Link to="/login" className="block hover:text-green-600">Login</Link></li>
            <li><Link to="/register" className="block hover:text-green-600">Register</Link></li>
          </ul>
          <div className="flex justify-center space-x-6 px-6 pb-4 text-gray-700 dark:text-gray-300">
            {/* <FaSearch size={18} className="hover:text-green-600" /> */}
            <Link to="/wishlist" className="relative">
              <FaHeart size={18} />
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs px-1 rounded-full">
                  {wishlist.length}
                </span>
              )}
            </Link>
            <Link to="/cart" className="relative">
              <FaShoppingCart size={18} />
              {cart.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs px-1 rounded-full">
                  {cart.length}
                </span>
              )}
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}