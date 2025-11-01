import React, { useState } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

interface ImageGalleryProps {
  images: {
    url: string;
    caption: string;
  }[];
}

const ImageGallery: React.FC<ImageGalleryProps> = ({ images }) => {
  const [nav1, setNav1] = useState<Slider | null>(null);
  const [nav2, setNav2] = useState<Slider | null>(null);

  const mainSettings = {
    asNavFor: nav2 as Slider,
    ref: (slider: Slider) => setNav1(slider),
    dots: false,
    infinite: true,
    fade: true,
    speed: 1000,
    autoplay: true,
    autoplaySpeed: 4000,
    arrows: false,
    pauseOnHover: false,
  };

  const thumbSettings = {
    asNavFor: nav1 as Slider,
    ref: (slider: Slider) => setNav2(slider),
    slidesToShow: Math.min(images.length, 5),
    swipeToSlide: true,
    focusOnSelect: true,
    centerMode: true,
    arrows: false,
    responsive: [
      {
        breakpoint: 768,
        settings: { slidesToShow: Math.min(images.length, 3) },
      },
      {
        breakpoint: 480,
        settings: { slidesToShow: Math.min(images.length, 2) },
      },
    ],
  };

  return (
    <div className="relative">
      {/* Main Slider */}
      <div className="relative overflow-hidden rounded-xl mb-3">
        <Slider {...mainSettings}>
          {images.map((img, index) => (
            <div key={index} className="relative">
              <img
                src={img.url}
                alt={img.caption}
                className="w-full h-[250px] md:h-[320px] object-cover rounded-xl"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent rounded-xl"></div>
              {/* Caption */}
              <div className="absolute bottom-4 left-0 w-full text-center">
                <p className="text-white text-base md:text-lg font-semibold">
                  {img.caption}
                </p>
              </div>
            </div>
          ))}
        </Slider>
      </div>

      {/* Thumbnails */}
      <div className="max-w-full">
        <Slider {...thumbSettings}>
          {images.map((img, index) => (
            <div key={index} className="px-1">
              <img
                src={img.url}
                alt={img.caption}
                className="h-16 md:h-20 w-full object-cover rounded-md opacity-70 hover:opacity-100 transition duration-300"
              />
            </div>
          ))}
        </Slider>
      </div>
    </div>
  );
};

export default ImageGallery;
