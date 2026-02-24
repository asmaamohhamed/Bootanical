import data from  "../../../backend/db.json"

export default function FeaturedProducts() {

  const featured = data.products.slice(0, 6); 

  return (
    <section className="py-10">
      <div className="container mx-auto">
        
        <h2 className="text-3xl font-bold text-center mb-8">
          Featured Products
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          {featured.map((product) => {

            const finalPrice =
              product.price - (product.price * product.discount) / 100;

            return (
              <div
                key={product.id}
                className="bg-white shadow-md rounded-xl p-4 hover:shadow-xl transition"
              >
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-48 object-cover rounded-lg mb-4"
                />

                <h3 className="font-bold text-lg mb-2">
                  {product.title}
                </h3>

                <p className="text-gray-500 text-sm mb-2">
                  {product.description.slice(0, 60)}...
                </p>

                <div className="flex justify-between items-center mt-3">
                  <span className="text-green-600 font-bold">
                    {finalPrice} EGP
                  </span>

                  <span className="text-red-500 line-through text-sm">
                    {product.price} EGP
                  </span>
                </div>

              </div>
            );
          })}

        </div>
      </div>
    </section>
  );
}
