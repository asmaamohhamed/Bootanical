
import img4 from '../assets/images/img01.jpg'
export default function Perfect() {
  return (
    <section className="py-24 bg-white dark:bg-gray-900">
      <div className="container mx-auto px-6">
        
        <div className="grid md:grid-cols-2 md:gap-20 items-center">
          
          
          <div>
            <img
              src={img4}
              alt="Why Choose Us"
              className="w-full h-125 object-cover rounded"
            />
          </div>

         
          <div>
            <h2 className="text-4xl font-semibold mb-6 text-gray-900 dark:text-white">
              Why Choose Us ?
            </h2>

            <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-6">
              Lorem ipsum is simply dummy text of the printing and typesetting industry. 
              Lorem ipsum has been the industry's standard dummy text ever since the 1500s 
              when an unknown printer took a galley...
            </p>

            <button className="mb-10 border border-green-700 text-green-700 px-6 py-2 hover:bg-green-700 hover:text-white transition duration-300">
              Learn More
            </button>

           
            <div className="space-y-8">

              <div>
                <h4 className="text-lg font-semibold mb-2 dark:text-white">
                  Hand Planted
                </h4>
                <p className="text-gray-600 dark:text-gray-300 text-sm">
                  There are many variations of passages of lorem ipsum available, 
                  but the majority have suffered alteration in some form.
                </p>
              </div>

              <div>
                <h4 className="text-lg font-semibold mb-2 dark:text-white">
                  Natural Sunlight
                </h4>
                <p className="text-gray-600 dark:text-gray-300 text-sm">
                  It is a long established fact that a reader will be distracted 
                  by the readable content of a page.
                </p>
              </div>

              <div>
                <h4 className="text-lg font-semibold mb-2 dark:text-white">
                  Clean Air
                </h4>
                <p className="text-gray-600 dark:text-gray-300 text-sm">
                  There are many variations of passages of lorem ipsum available, 
                  but the majority have suffered.
                </p>
              </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
