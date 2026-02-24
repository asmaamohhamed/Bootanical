import { FaTruck, FaGift, FaSyncAlt,  } from "react-icons/fa";
import { BsTelephone } from "react-icons/bs";


export default function InfoBar() {
  const infoData = [
    {
      icon: <FaTruck />,
      title: "Free shipping order",
      desc: "On orders over $100",
    },
    {
      icon: <FaGift />,
      title: "Special gift card",
      desc: "The perfect gift idea",
    },
    {
      icon: <FaSyncAlt />,
      title: "Return & exchange",
      desc: "Free return within 3 days",
    },
    {
      icon: <BsTelephone />,
      title: "Support 24 / 7",
      desc: "Customer support",
    },
  ];

  return (
    <section className="py-10 bg-white">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

        {infoData.map((item, index) => (
          <div
            key={index}
            className="flex items-center gap-4 border border-gray-200 rounded-full px-6 py-5 hover:shadow-md transition"
          >
            <div className="text-green-600 text-7xl">
              {item.icon}
            </div>

            <div>
              <h4 className="font-semibold text-xl">
                {item.title}
              </h4>
              <p className="text-gray-500 text-lg">
                {item.desc}
              </p>
            </div>
          </div>
        ))}

      </div>
    </section>
  );
}
