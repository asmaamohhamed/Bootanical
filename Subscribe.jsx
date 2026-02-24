export default function Subscribe() {
  return (
    <section className="py-20 bg-gray-100 w-400 m-auto rounded-lg">
      <div className="container mx-auto px-5 text-center max-w-xl">
        <h2 className="text-4xl font-bold mb-4 text-b-700">
          Subscribe Our Newsletter
        </h2>
        <p className="text-gray-800 mb-7 text-shadow-emerald-50 text-lg">
         Enter Your email address to join our mailing list and keep yourself update
        </p>
        <form className="flex flex-col sm:flex-row justify-center items-center gap-4">
          <input
            type="email"
            placeholder="Enter your email address"
            className="w-full sm:w-auto grow px-5 py-3 border border-green-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-600"
          />
          <button
            type="submit"
            className="bg-green-700 text-white px-8 py-3 rounded-md hover:bg-green-800 transition"
          >
           Shop Now
          </button>
        </form>
      </div>
    </section>
  );
}
