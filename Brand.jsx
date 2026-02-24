import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

import brand1 from "../assets/images/p-logo1.png";
import brand2 from "../assets/images/p-logo2.png";
import brand3 from "../assets/images/p-logo3.png";
import brand4 from "../assets/images/p-logo4.png";
import brand5 from "../assets/images/p-logo5.png";
import brand6 from "../assets/images/p-logo6.png";

export default function BrandSlider() {
  return (
    <section className="py-16 bg-var(--secondary-color)">
      <div className="container mx-auto px-6">

        <Swiper
          modules={[Autoplay]}
          slidesPerView={2}
          spaceBetween={20}
          autoplay={{ delay: 2000 }}
          loop={true}
          breakpoints={{
            768: { slidesPerView: 3 },
            1024: { slidesPerView: 5 },
            
          }}
        >
          {[brand1, brand2, brand3, brand4, brand5, brand6].map((logo, index) => (
            <SwiperSlide key={index}>
              <div className="flex justify-center opacity-60 hover:opacity-100 text-4xl transition duration-300 ">
                <img src={logo} alt="Brand Logo" className="h-25 object-contain w-full " />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

      </div>
    </section>
  );
}
