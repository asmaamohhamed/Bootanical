import ad1 from "../assets/images/ad1.jpg";
import ad2 from "../assets/images/ad2.jpg";

export default function Banar() {
  return (
    <section className="py-16">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">

        
        <div className="relative group overflow-hidden rounded-lg">

          <img
            src={ad1}
            alt="New Product"
            className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
          />

          </div>
          <div className="relative group overflow-hidden rounded-lg">

          <img
            src={ad2}
            alt="House Plants"
            className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
          />
        </div>

      </div>
    </section>
  );
}
