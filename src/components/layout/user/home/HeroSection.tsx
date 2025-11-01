import React, { useState } from 'react';
import { DatePicker, Select, Button } from 'antd';
import dayjs, { Dayjs } from 'dayjs';

import ImageGallery from "../../../../components/layout/user/home/ImageGallery";

interface SearchData {
  destination: string;
  checkIn: Dayjs;
  checkOut: Dayjs;
  adults: number;
  children: number;
}

const galleryImages = [
  { 
    url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1920", 
    caption: "Sydney Harbour Adventure" 
  },
  { 
    url: "https://images.unsplash.com/photo-1503264116251-35a269479413?w=1920", 
    caption: "Explore the Great Ocean Road" 
  },
  { 
    url: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1920", 
    caption: "Discover Uluru in the Outback" 
  },
];


const HeroSection: React.FC = () => {
  const [searchData, setSearchData] = useState<SearchData>({
    destination: '',
    checkIn: dayjs('2025-10-13', 'YYYY-MM-DD'),
    checkOut: dayjs('2025-10-13', 'YYYY-MM-DD'),
    adults: 2,
    children: 0,
  });

  return (
    <div
      className="relative min-h-screen pt-20 bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=1920&h=1080&fit=crop')",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black bg-opacity-50"></div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-6 py-12 md:py-16">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Content */}
          <div className="text-white space-y-6 text-left">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
              Transporting is Caring
            </h1>
            <p className="text-lg md:text-xl text-gray-200 leading-relaxed max-w-xl">
              Experience seamless travel and private tours across Australia with SouthEast Point’s versatile fleet and expert service, ensuring every journey is comfortable, personalized, and unforgettable.
            </p>
          </div> 

          {/* Right Search Form */}
          <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-6 md:p-8 shadow-xl text-white">
            <ImageGallery images={galleryImages} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;