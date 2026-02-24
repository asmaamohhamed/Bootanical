
export default function Footer() {
  return (
    <section className="bg-[#1f1f1f] text-gray-300 pt-16 pb-8">
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-10">

       
        <div>
          <h3 className="text-2xl font-bold text-white mb-4">Botanical</h3>
          <p className="text-gray-400 text-lg leading-6">
            We provide fresh and beautiful plants to make your home greener
            and more peaceful.
          </p>
        </div>

       
        <div>
          <h4 className="text-white font-semibold mb-4">Useful Links</h4>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-white cursor-pointer">Home</li>
            <li className="hover:text-white cursor-pointer">Shop</li>
            <li className="hover:text-white cursor-pointer">About</li>
            <li className="hover:text-white cursor-pointer">Contact</li>
          </ul>
        </div>

       
        <div>
          <h4 className="text-white font-semibold mb-4">Customer Service</h4>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-white cursor-pointer">My Account</li>
            <li className="hover:text-white cursor-pointer">Wishlist</li>
            <li className="hover:text-white cursor-pointer">Returns</li>
            <li className="hover:text-white cursor-pointer">Support</li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">Newsletter</h4>
          <p className="text-lg text-gray-400 mb-4">
            Subscribe to get special offers and updates.
          </p>
          <div className="flex">
            <input
              type="email"
              placeholder="Your Email"
              className="w-full px-3 py-2 bg-[#2a2a2a] text-sm focus:outline-none"
            />
            <button className="bg-green-700 px-4 text-white hover:bg-green-800 transition">
              →
            </button>
          </div>
        </div>

      </div>

     
      <div className="border-t border-gray-700 mt-15 pt-5 text-center text-lg text-gray-500">
        © 2026 Botanical Store. All Rights Reserved.
        <br />
      </div>
    </section>
  );
}
    


