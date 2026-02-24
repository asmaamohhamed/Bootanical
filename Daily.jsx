import { useEffect, useState } from "react";
import data from "../../../backend/db.json";
import {SwiperSlide ,Swiper} from 'swiper/react'
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import img16 from '../assets/images/img16.jpg'
import img15 from '../assets/images/img15.jpg'
import img14 from '../assets/images/img14.jpg'
import img13 from '../assets/images/img13.jpg'
import img12 from '../assets/images/img12.jpg'
import bdr from '../assets/images/hbdr.png'
export default function DailyDeal() {
  const product = data.products[1]
  const getRemainingTime = () => {
    const now = new Date();
    const midnight = new Date();
    midnight.setHours(24, 0, 0, 0);
    return Math.floor((midnight - now) / 1000);
  };

  const [timeLeft, setTimeLeft] = useState(getRemainingTime());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(getRemainingTime());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const hours = Math.floor(timeLeft / 3600);
  const minutes = Math.floor((timeLeft % 3600) / 60);
  const seconds = timeLeft % 60;

 

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto text-center">

       
        <h2 className="text-5xl font-serif font-bold mb-16">
          Daily Deal
        </h2>
        <img src={bdr} alt="Banner" className="mx-auto mb-10 w-100 h-12 object-contain" />
         <div className="flex justify-center gap-6 mb-10">

            {[ 
              { label: "Hours", value: hours },
              { label: "Minutes", value: minutes },
              { label: "Seconds", value: seconds }
            ].map((item, index) => (
              <div
                key={index}
                className="border border-gray-200 px-6 py-4 rounded-lg"
              >
                <p className="text-5xl font-bold">
                  {item.value.toString().padStart(2, "0")}
                </p>
                <span className="text-gray-500 text-3xl">
                  {item.label}
                </span>
              </div>
            ))}

          </div>
          </div>

          <div style={{ padding: "20px" }}>
      
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        spaceBetween={20}
        slidesPerView={4}
        navigation
        pagination={{ clickable: true }}
        autoplay={{ delay: 3000 }}
        loop={true}
      >
        <SwiperSlide>
          <div style={{ textAlign: "center" }}>
            <img
              src={img15}
              
              style={{ width: "100%", borderRadius: "8px" }}
            />
             <h2 className="text-xl font-bold mt-4">Neque Porro Quisquamest</h2>
            <p className="text-xl" style={{ color: "#f44336", fontWeight: "bold" }}>$58</p>
          </div>
        </SwiperSlide>

        <SwiperSlide>
          <div style={{ textAlign: "center" }}>
            <img
              src={img14}
              
              style={{ width: "100%", borderRadius: "8px" }}
            />
            <h2 className="text-xl font-bold mt-4">Pellentesque aliquet</h2>
            <p className="text-xl" style={{ color: "#f44336", fontWeight: "bold" }}>$75</p>
          </div>
        </SwiperSlide>
                <SwiperSlide>
          <div style={{ textAlign: "center" }}>
            <img
              src={img16}
             
              style={{ width: "100%", borderRadius: "8px" }}
            />
            <h2 className="text-xl font-bold mt-4">Sit voluptatem</h2>
            <p className="text-xl" style={{ color: "#f44336", fontWeight: "bold" }}>$65</p>
          </div>
        </SwiperSlide>

        <SwiperSlide>
          <div style={{ textAlign: "center" }}>
            <img
              src={img13}
              style={{ width: "100%", borderRadius: "8px" }}
            />
            <h2 className="text-xl font-bold mt-4">Neque Porro Quisquamest</h2>
            <p className="text-xl" style={{ color: "#f44336", fontWeight: "bold" }}>$58</p>
          </div>
        </SwiperSlide>
         <SwiperSlide>
          <div style={{ textAlign: "center" }}>
            <img
              src={img12}
              style={{ width: "100%", borderRadius: "8px" }}
            />
            <h2 className="text-xl font-bold mt-4">Sit voluptatem</h2>
            <p className="text-xl" style={{ color: "#f44336", fontWeight: "bold" }}>$45</p>
          </div>
        </SwiperSlide>
      </Swiper>
    </div>
  



          
    </section>
  );
}
