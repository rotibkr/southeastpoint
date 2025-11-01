import React from 'react';
import { Clock, Users } from 'lucide-react';
import { Link } from "react-router-dom";

import ToursSightSeeingImage from "./../../../../assets/images/event/tours-sightseeing-4.png";
import SpecialEventImage from "./../../../../assets/images/event/special-event.png";
import AirportTravelTransferImage from "./../../../../assets/images/event/airport-travel-transfer.png";
import WeedingServiceImage from "./../../../../assets/images/event/weeding-service.png";
import StudentCorporateServiceImage from "./../../../../assets/images/event/student-corporate-service.png";
import PropertyTourServiceImage from "./../../../../assets/images/event/property-tour-service.png";

interface Tour {
  id: string;
  slug: string;
  badge: {
    text: string;
    variant: 'top-rated' | 'limited' | 'new' | 'popular' | 'eco' | 'adventure';
  };
  price: number;
  image: string;
  title: string;
  duration: {
    days: number;
  };
  maxPeople: number;
  description: string;
  locations: string[];
  rating: number;
  reviewCount: number;
}

const tours: (Tour & { slug: string })[] = [
  {
    id: '1',
    slug: 'sydney-opera-house-&-sydney-harbour-bridge-tour',
    badge: { text: 'Airport & Hotel Transfer', variant: 'adventure' },
    price: 2150,
    image: AirportTravelTransferImage,
    title: 'Seamless Journes from Arrival to Destination',
    duration: { days: 8 },
    maxPeople: 6,
    description: 'Explore Sydney’s most iconic landmarks, from the Opera House to the stunning Harbour Bridge.',
    locations: ['Sydney', 'Darling Harbour', 'Circular Quay'],
    rating: 4.8,
    reviewCount: 95
  },
  {
    id: '2',
    slug: 'great-barrier-reef-adventure',
    badge: { text: 'Tours / Sightseeing', variant: 'adventure' },
    price: 5700,
    image: ToursSightSeeingImage,
    title: 'Explore the Icons. Discover the Beauty',
    duration: { days: 10 },
    maxPeople: 8,
    description: 'Dive into the world’s largest coral reef system and experience marine biodiversity like never before.',
    locations: ['Cairns', 'Port Douglas', 'Whitsunday Islands'],
    rating: 4.6,
    reviewCount: 55
  },
  {
    id: '3',
    slug: 'uluru-ayers-rock-expedition',
    badge: { text: 'Special Events', variant: 'adventure' },
    price: 1400,
    image: SpecialEventImage,
    title: 'Experience Unforgettable Moments',
    duration: { days: 5 },
    maxPeople: 10,
    description: 'Witness the majestic Uluru at sunrise and learn about Aboriginal culture in the heart of Australia.',
    locations: ['Alice Springs', 'Uluru', 'Kata Tjuta'],
    rating: 4.9,
    reviewCount: 72
  },
  {
    id: '4',
    slug: 'gold-coast-highlights',
    badge: { text: 'Wedding Service', variant: 'adventure' },
    price: 1980,
    image: WeedingServiceImage,
    title: 'Celebrate Your Love in Breathing Locations',
    duration: { days: 7 },
    maxPeople: 12,
    description: 'Relax at golden beaches, surf the waves, and visit world-class theme parks on Australia’s Gold Coast.',
    locations: ['Surfers Paradise', 'Broadbeach', 'Burleigh Heads'],
    rating: 4.7,
    reviewCount: 120
  },
  {
    id: '5',
    slug: 'melbourne-great-ocean-road-discovery',
    badge: { text: 'Student & Corporate Service', variant: 'adventure' },
    price: 2650,
    image: StudentCorporateServiceImage,
    title: 'Connecting Futures. Driving Success',
    duration: { days: 6 },
    maxPeople: 8,
    description: 'Drive through the Great Ocean Road, see the Twelve Apostles, and explore vibrant Melbourne city.',
    locations: ['Melbourne', 'Great Ocean Road', 'Twelve Apostles'],
    rating: 4.9,
    reviewCount: 88
  },
  {
    id: '6',
    slug: 'blue-mountains-hiking-adventure',
    badge: { text: 'Property Tour Service', variant: 'adventure' },
    price: 3950,
    image: PropertyTourServiceImage,
    title: 'Discover Your Dream Home Down Under',
    duration: { days: 12 },
    maxPeople: 6,
    description: 'Hike through misty cliffs, waterfalls, and ancient forests in the beautiful Blue Mountains.',
    locations: ['Katoomba', 'Echo Point', 'Three Sisters'],
    rating: 4.8,
    reviewCount: 64
  }
];


const badgeStyles: Record<Tour['badge']['variant'], string> = {
  'top-rated': 'bg-teal-500 text-white',
  'limited': 'bg-red-500 text-white',
  'new': 'bg-cyan-400 text-gray-900',
  'popular': 'bg-teal-600 text-white',
  'eco': 'bg-purple-500 text-white',
  'adventure': 'bg-orange-500 text-white'
};

const TourCard: React.FC<{ tour: Tour }> = ({ tour }) => {
  return (
    <div className="bg-gray-900 rounded-2xl shadow-md overflow-hidden hover:shadow-2xl hover:-translate-y-1 transition-all duration-300">
      {/* Image */}
      <div className="relative h-64 overflow-hidden">
        <img
          src={tour.image}
          alt={tour.title}
          className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute top-4 left-4">
          <span
            className={`px-4 py-1.5 rounded-full text-xs font-bold tracking-wide bg-gray-700 text-gray-100`}
          >
            {tour.badge.text}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3
          className="text-2xl font-bold text-gray-100 mb-4 cursor-pointer"
          title={tour.title}
          style={{
            display: "-webkit-box",
            WebkitBoxOrient: "vertical",
            WebkitLineClamp: 2,
            overflow: "hidden",
          }}
        >
          {tour.title}
        </h3>

        <p className="text-gray-300 text-sm leading-relaxed mb-6 line-clamp-2 min-h-[3rem]">
          {tour.description}
        </p>

        {/* Modern Button */}
        <div className="pt-4 border-t border-gray-700 flex justify-center">
          <Link
            to={`/inquiry/event-promotion/${tour.slug}`}
            className="bg-gradient-to-r from-gray-700 to-gray-600 text-white font-semibold px-6 py-2.5 rounded-full shadow-md hover:shadow-lg transition-all duration-300 inline-block text-center"
          >
            Detail
          </Link>
        </div>
      </div>
    </div>
  );
};

const EventPromotion: React.FC = () => {
  return (
    <section className="py-16 bg-gradient-to-b from-black to-gray-900 text-center text-gray-100">
      <div className="max-w-6xl mx-auto px-4">
        <div className="mb-12">
          <span className="inline-block px-4 py-1.5 bg-gray-700 text-gray-100 rounded-full text-sm font-semibold tracking-wide mb-4">
            EVENT & PROMOTION
          </span>

          <h2 className="text-3xl font-bold mb-4">
            Making your events memorable.
          </h2>
          <p className="mb-12 max-w-2xl mx-auto text-gray-300">
            Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
            enim ad minim veniam, quis nostrud exercitation ullamco laboris.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {tours.map((tour) => (
            <TourCard key={tour.id} tour={tour} />
          ))}
        </div>
      </div>
    </section>
  );
};


export default EventPromotion;
