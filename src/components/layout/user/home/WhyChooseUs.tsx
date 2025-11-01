import React, { JSX } from "react";
import {
  Truck,
  Globe,
  CalendarCheck,
  Heart,
  Users2,
  Home
} from "lucide-react";

interface Feature {
  icon: JSX.Element;
  title: string;
  desc: string;
}

const features: Feature[] = [
  {
    icon: <Truck className="w-10 h-10 text-gray-600" />,
    title: "Airport & Hotel Transfer",
    desc: "Comfortable and safe airport and hotel transportation for all guests.",
  },
  {
    icon: <Globe className="w-10 h-10 text-gray-600" />,
    title: "Tours / Sightseeing",
    desc: "Tour and sightseeing services to explore the best destinations with ease.",
  },
  {
    icon: <CalendarCheck className="w-10 h-10 text-gray-600" />,
    title: "Special Events",
    desc: "Transportation for special events with professional and timely service.",
  },
  {
    icon: <Heart className="w-10 h-10 text-gray-600" />,
    title: "Wedding Service",
    desc: "Transportation services for weddings to make your special day seamless.",
  },
  {
    icon: <Users2 className="w-10 h-10 text-gray-600" />,
    title: "Student & Corporate Service",
    desc: "Efficient transportation services for students and corporate needs.",
  },
  {
    icon: <Home className="w-10 h-10 text-gray-600" />,
    title: "Property Tour Service",
    desc: "Property tour services to help clients explore options comfortably.",
  },
];

const WhyChooseUs: React.FC = () => {
  return (
    <section className="py-16 bg-white text-center">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <span className="inline-block px-4 py-1.5 bg-gray-600 text-gray-100 rounded-full text-sm font-semibold tracking-wide mb-4">
          OUR SERVICES
        </span>

        <h2 className="text-3xl font-bold text-gray-600 mb-4">
          Trusted Transport Solutions Since 2014
        </h2>
        <p className="text-gray-600 mb-12 max-w-2xl mx-auto">
          Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
          enim ad minim veniam, quis nostrud exercitation ullamco laboris.
        </p>

        {/* Grid 3 kolom */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="border rounded-2xl p-8 shadow-md transition duration-300 bg-gradient-to-br from-gray-100 to-gray-200 hover:from-gray-200 hover:to-gray-300"
            >
              <div className="flex flex-col items-center text-center">
                <div className="mb-4">{feature.icon}</div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600 text-sm">{feature.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
