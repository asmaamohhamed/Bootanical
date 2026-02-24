import React from "react";

export default function About() {
  return (
    <div className="container mx-auto px-6 py-16">

      
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold mb-4 bg-green-700 text-white py-20 text-center">About Us</h1>
        <p className="text-gray-400 max-w-2xl mx-auto text-2xl">
          We provide the freshest organic fruits, vegetables and dried food with love and care.
        </p>
      </div>

      
      <div className="flex flex-col md:flex-row items-center gap-10 mb-20">
        <img
          src="https://i.ibb.co/VWcxVZtN/img02.jpg"
          alt="about"
          className="w-full md:w-1/2 rounded-lg shadow-lg"
        />

        <div className="md:w-1/2">
          <h2 className="text-3xl font-semibold mb-4">Our Story</h2>
          <p className="text-gray-400 mb-4">
            Founded in 2020, our mission is to bring healthy and fresh products
            directly from farms to your home. We believe that natural food
            makes life better.
          </p>
          <p className="text-gray-400">
            With over 5000 happy customers and more than 100 organic products,
            we continue to grow every single day.
          </p>
        </div>
      </div>

     
      <div className="grid md:grid-cols-3 gap-10 text-center mb-20">
        <div className="p-6 border rounded-lg hover:shadow-lg transition">
          <h3 className="text-xl font-semibold mb-3">100% Organic</h3>
          <p className="text-gray-400">
            All our products are certified organic and farm fresh.
          </p>
        </div>

        <div className="p-6 border rounded-lg hover:shadow-lg transition">
          <h3 className="text-xl font-semibold mb-3">Fast Delivery</h3>
          <p className="text-gray-400">
            We deliver your orders within 24-48 hours.
          </p>
        </div>

        <div className="p-6 border rounded-lg hover:shadow-lg transition">
          <h3 className="text-xl font-semibold mb-3">Best Quality</h3>
          <p className="text-gray-400">
            Carefully selected products with the highest quality standards.
          </p>
        </div>
      </div>

    
      

      
      <div className="bg-green-600 text-white text-center py-12 rounded-lg">
        <h2 className="text-3xl font-bold mb-4">
          Start Shopping Healthy Today!
        </h2>
        <button className="bg-white text-green-600 px-6 py-3 rounded font-semibold hover:bg-gray-200">
          Shop Now
        </button>
      </div>

    </div>
  );
}
