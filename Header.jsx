import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import bg from '../assets/images/b-bg.jpg'
import "swiper/css";
import "swiper/css/navigation";
import img1 from '../assets/images/img77.png'
import img2 from '../assets/images/img78.png'
import img3 from '../assets/images/img79.png'


export default function Header() {
  return (
    <section className="w-full ">
      <Swiper
        modules={[Autoplay]}
        autoplay={{ delay: 4000 }}
        loop={true}
        className="h-200  bg-cover bg-center bg-no-repeat"
        style={{backgroundImage:`url(${bg})`}}
      >
       
        <SwiperSlide>
          <div className="h-full grid grid-cols-1 md:grid-cols-2 ">
            
           
            <div className="flex items-center  px-10">
              <div>
                <span className="text-green-700 uppercase tracking-wide text-3xl">
                  Welcome to Botanical
                </span>
                <h1 className="text-4xl md:text-5xl font-bold my-4">
                  House Plants
                </h1>
                <p className="text-gray-600 mb-6 text-2xl">
                  Bring nature into your home with our beautiful plants
                </p>
                <button className="bg-green-700 text-white px-6 py-3 hover:bg-green-800 transition">
                  Shop Now
                </button>
              </div>
            </div>

           
            <div className="h-full">
              <img
                src={img1}
                alt="Plants"
                className="w-full h-full object-cover"
              />
            </div>

          </div>
        </SwiperSlide>

      
        <SwiperSlide>
          <div className="h-full grid grid-cols-1 md:grid-cols-2 ">

           
            <div className="flex items-center  px-10">
              <div>
                <span className="text-green-700 uppercase tracking-wide  text-3xl">
                  Natural & Fresh
                </span>
                <h1 className="text-4xl md:text-5xl font-bold my-4">
                  Garden Plants
                </h1>
                <p className="text-gray-600 mb-6 text-2xl">
                  Discover the beauty of nature with our plants
                </p>
                <button className="bg-green-700 text-white px-6 py-3 hover:bg-green-800 transition">
                  Shop Now
                </button>
              </div>
            </div>

           
            <div className="h-full">
              <img
                src={img2}
                alt="Plants"
                className="w-full h-full object-cover"
              />
            </div>

          </div>
        </SwiperSlide>

       
        <SwiperSlide>
          <div className="h-full grid grid-cols-1 md:grid-cols-2 ">

           
            <div className="flex items-center  px-10">
              <div>
                <span className="text-green-700 uppercase tracking-wide  text-3xl">
                  Fresh & Healthy
                </span>
                <h1 className="text-4xl md:text-5xl font-bold my-4">
                  Indoor Plants
                </h1>
                <p className="text-gray-600 mb-6 text-2xl">
                  Create a peaceful space with our indoor plants
                </p>
                <button className="bg-green-700 text-white px-6 py-3 hover:bg-green-800 transition">
                  Shop Now
                </button>
              </div>
            </div>

            
            <div className="h-full ">
              <img
                src={img3}
                alt="Plants"
                className="w-full h-full object-cover"
              />
            </div>

          </div>
        </SwiperSlide>

      </Swiper>
    </section>
  );
}
