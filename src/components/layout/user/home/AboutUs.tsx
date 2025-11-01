import React, { useState, useEffect, JSX } from 'react';
import { Button } from "antd";
import { FaUsers, FaRoute, FaRegCalendarCheck } from "react-icons/fa";

import AboutImage from "./../../../../assets/images/about-us.png";
import TaufikImage from "./../../../../assets/images/taufik.png";
import AndrewImage from "./../../../../assets/images/andrew.png";

interface Stat {
  id: string;
  value: number;
  label: string;
  suffix?: string;
  icon: JSX.Element;
}

const stats: Stat[] = [
  { id: '1', value: 150, label: 'Happy Travelers', suffix: '', icon: <FaUsers className="text-gray-800 text-3xl mb-2" /> },
  { id: '2', value: 200, label: 'Completed Trips', suffix: '', icon: <FaRoute className="text-gray-800 text-3xl mb-2" /> },
  { id: '3', value: 15, label: 'Years Experience', suffix: '', icon: <FaRegCalendarCheck className="text-gray-800 text-3xl mb-2" /> },
];

const CountUpAnimation: React.FC<{ end: number; duration?: number; suffix?: string }> = ({ 
  end, 
  duration = 2000,
  suffix = '' 
}) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime: number | null = null;
    const startValue = 0;

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      const current = Math.floor(easeOutQuart * (end - startValue) + startValue);
      setCount(current);
      if (progress < 1) requestAnimationFrame(animate);
    };

    requestAnimationFrame(animate);
  }, [end, duration]);

  return <span>{count}{suffix}</span>;
};

const AboutUs: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpenModal = () => setIsModalOpen(true);
  const handleCloseModal = () => setIsModalOpen(false);

  return (
    <section className="py-16 bg-gray-200">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* Left Image */}
          <div className="relative lg:order-first">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img 
                src={AboutImage}
                alt="Travelers with hot air balloons"
                className="w-full h-[450px] object-cover"
              />
            </div>
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-teal-400 rounded-full opacity-20 blur-3xl -z-10"></div>
            <div className="absolute -bottom-6 -left-6 w-40 h-40 bg-cyan-400 rounded-full opacity-20 blur-3xl -z-10"></div>
          </div>

          {/* Right Content */}
          <div className="space-y-6 text-left lg:order-last">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight">
              Leading the Way in Tour & Transport Services
            </h2>
            
            <p className="text-gray-600 text-base leading-relaxed max-w-xl">
              SouthEast Point Group was founded by Taufik Tenggara — a down to earth guy known for his unique talent and expertise in tour and transport. He and his key partner, Andrew Kusnadi, have learned to translate this expertise into impressive service, transporting guests with such finesse it's almost second nature.
            </p>

            <Button
              onClick={handleOpenModal}
              type="default"
              className="bg-gray-800 hover:!bg-gray-600 text-white px-6 py-5 rounded-2xl font-semibold text-base md:text-lg
                        !border-none !outline-none !ring-0 focus:!border-none focus:!outline-none active:!border-none active:!outline-none
                        transition-colors duration-300"
              style={{color: "#FFFFFF"}}
            >
              Read More
            </Button>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8 text-left">
              {stats.map((stat) => (
                <div key={stat.id} className="flex items-center p-3 rounded-xl bg-gray-100">
                  <div className="text-gray-700 text-3xl md:text-4xl mr-3 flex-shrink-0">
                    {stat.icon}
                  </div>
                  <div className="flex flex-col justify-center">
                    <div className="text-lg md:text-xl font-bold text-gray-800">
                      <CountUpAnimation end={stat.value} suffix={stat.suffix} />
                    </div>
                    <p className="text-gray-600 text-sm md:text-base font-medium">
                      {stat.label}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl w-[90%] max-w-2xl max-h-[80vh] overflow-hidden flex flex-col animate-fadeIn">
            
            {/* Header */}
            <div className="flex justify-between items-center px-4 py-2 border-b pl-5 bg-gray-200">
              <h1 className="text-base md:text-lg font-semibold text-gray-800 pt-5">
                About SouthEast Point Group
              </h1>
              <button
                onClick={handleCloseModal}
                className="text-gray-500 hover:text-gray-800 transition text-base p-3 pt-1 pb-1 flex items-center justify-center bg-gray-100 hover:bg-gray-200 rounded-full shadow-sm"
              >
                ✕
              </button>
            </div>

            {/* Body */}
            <div className="p-6 overflow-y-auto space-y-6 text-gray-700 leading-relaxed text-justify">

              {/* Founder Images */}
              <div className="flex gap-6 justify-center mb-6">
                <div className="flex flex-col items-center">
                  <img
                    src={TaufikImage}
                    alt="Taufik Tenggara"
                    className="w-28 h-28 object-cover rounded-full shadow-md"
                  />
                  <span className="mt-2 text-sm font-semibold">Taufik Tenggara</span>
                </div>
                <div className="flex flex-col items-center">
                  <img
                    src={AndrewImage}
                    alt="Andrew Kusnadi"
                    className="w-28 h-28 object-cover rounded-full shadow-md"
                  />
                  <span className="mt-2 text-sm font-semibold">Andrew Kusnadi</span>
                </div>
              </div>

              {/* Paragraphs */}
              <p>
                SouthEast Point Group was founded by Taufik Tenggara — a down to earth guy known for his unique talent and expertise for tour and transport. He and his key partner, Andrew Kusnadi, have learned to translate this expertise into impressive service, transporting guests with such finesse it's almost second nature.
              </p>

              <p>
                Since its inception in 2014, SouthEast Point has continuously evolved to meet the needs of their clients. What started as a simple “point-to-point transport” service has blossomed into a full-fledged operation offering “private tours and group transport” across various cities in Australia. Their ability to cater to groups of all sizes, from intimate gatherings to larger parties, showcases their versatility and dedication to customer satisfaction.
              </p>

              <p>
                The diverse fleet of vehicles at SouthEast Point ensures that every customer's transportation needs are met with precision. From luxurious cars for a touch of elegance to spacious SUVs and minibusses for group excursions, they have thoughtfully curated their options to cater to a wide range of preferences.
              </p>

              <p>
                SouthEast Point Group's journey is a testament to hard work, innovation, and above all, a genuine desire to create memorable experiences for every traveler they serve. With their unwavering commitment to excellence, there's no doubt that SouthEast Point will continue to be a leader in the industry for years to come.
              </p>
            </div>

          </div>
        </div>
      )}

    </section>
  );
};


export default AboutUs;
