import React from "react";
import { BsTelephone } from "react-icons/bs";
import { FaLocationDot } from "react-icons/fa6";
import { MdEmail } from "react-icons/md";


export default function Contact() {
  return (
    <div>

      <div className="bg-green-700 text-white py-20 text-center">
        <h1 className="text-4xl font-bold mb-3">Contact</h1>
    
      </div>


      <div className="container mx-auto px-6 py-16">

        <div className="grid md:grid-cols-3 gap-10 text-center">

          
          <div className="border p-8 rounded-lg hover:shadow-xl transition">
            <div className="text-green-600 text-4xl mb-4">
              <FaLocationDot />
            </div>
            <h3 className="text-xl font-semibold mb-2">Our Address</h3>
            <p className="text-gray-600">
              123 Botanical Street <br />
              Cairo, Egypt
            </p>
          </div>

          
          <div className="border p-8 rounded-lg hover:shadow-xl transition">
            <div className="text-green-600 text-4xl mb-4">
                <BsTelephone />
            </div>
            <h3 className="text-xl font-semibold mb-2">Phone Number</h3>
            <p className="text-gray-600">
              +20 100 123 4567 <br />
              +20 101 987 6543
            </p>
          </div>

          <div className="border p-8 rounded-lg hover:shadow-xl transition">
            <div className="text-green-600 text-4xl mb-4">
                <MdEmail />
            </div>
            <h3 className="text-xl font-semibold mb-2">Email Address</h3>
            <p className="text-gray-600">
              support@botanical.com <br />
              info@botanical.com
            </p>
          </div>

        </div>

      </div>


      {/* ===== Google Map ===== */}
      <div className="w-full">
        <iframe
          title="map"
          src="https://maps.google.com/maps?q=cairo&t=&z=13&ie=UTF8&iwloc=&output=embed"
          className="w-full h-112.5"
          loading="lazy"
        ></iframe>
      </div>

    </div>
  );
}
