import React from "react";
import { Building2, Coffee } from "lucide-react";

interface Activity {
  icon: "hotel" | "meal";
  label: string;
}

interface ItineraryDay {
  day: number;
  title: string;
  description: string;
  activities: Activity[];
}

interface DayByDayItineraryProps {
  itinerary: ItineraryDay[];
  title?: string;
}

const DayByDayItinerary: React.FC<DayByDayItineraryProps> = ({
  itinerary,
  title = "Day-by-Day Itinerary",
}) => {
  const getActivityIcon = (type: string) => {
    switch (type) {
      case "hotel":
        return <Building2 className="w-5 h-5" />;
      case "meal":
        return <Coffee className="w-5 h-5" />;
      default:
        return null;
    }
  };

  return (
    <section className="container mx-auto px-4 py-8">
      <div className="h-[1px] w-full bg-gray-200 mb-10"></div>

      <div className="mb-12 text-left">
        <h2 className="text-3xl md:text-3xl font-bold text-gray-900 mb-3">
          {title}
        </h2>
        <div className="w-20 h-[3px] bg-amber-400 rounded-md"></div>
        <p className="text-gray-600 mt-3 max-w-2xl">
          Discover the highlights of each day — from your arrival to the grand finale of your unforgettable journey.
        </p>
      </div>

      <div className="relative">
        {/* Vertical Line */}
        <div className="absolute left-[80px] top-0 bottom-0 w-[2px] bg-amber-400" />

        {itinerary.map((item, index) => (
          <div key={index} className="relative mb-10 last:mb-0 text-left">
            {/* Day Box */}
            <div className="absolute left-0 top-4 w-[130px] bg-amber-400 text-gray-900 font-semibold rounded-xl flex items-center justify-center py-3 shadow-md">
              Day {item.day}
            </div>

            {/* Content Card */}
            <div className="ml-[150px] bg-white rounded-2xl border border-gray-200 p-8 shadow-sm hover:shadow-lg transition-shadow">
              <h3 className="text-2xl font-semibold text-gray-800 mb-3">
                {item.title}
              </h3>
              <p className="text-gray-600 leading-relaxed mb-6">
                {item.description}
              </p>

              {/* Activities */}
              <div className="flex flex-wrap gap-6">
                {item.activities.map((activity, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-amber-500">
                    {getActivityIcon(activity.icon)}
                    <span className="text-gray-700 font-medium">
                      {activity.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

// Example usage
const ExampleItinerary = () => {
  const sampleItinerary: ItineraryDay[] = [
    {
      day: 1,
      title: "Lorem Ipsum Dolor Siamet",
      description:
        "Welcome to the enchanting city of canals. Upon arrival, check into your waterfront hotel and enjoy a welcome dinner featuring fresh seafood and local Venetian specialties.",
      activities: [
        { icon: "hotel", label: "Hotel Palazzo Vitturi" },
        { icon: "meal", label: "Welcome Dinner" },
      ],
    },
    {
      day: 2,
      title: "Lorem Ipsum Dolor Siamet",
      description:
        "Explore St. Mark's Square, visit the magnificent Basilica, and take a gondola ride through the romantic canals. Afternoon visit to Murano Island to see traditional glassblowing demonstrations.",
      activities: [
        { icon: "hotel", label: "Hotel Palazzo Vitturi" },
        { icon: "meal", label: "Breakfast" },
      ],
    },
    {
      day: 3,
      title: "Lorem Ipsum Dolor Siamet",
      description:
        "Journey to the stunning Dolomites mountain range. Experience breathtaking alpine scenery, enjoy hiking trails, and visit charming mountain villages. Evening relaxation at your mountain resort.",
      activities: [
        { icon: "hotel", label: "Alpine Resort & Spa" },
        { icon: "meal", label: "Breakfast & Dinner" },
      ],
    },
  ];

  return <DayByDayItinerary itinerary={sampleItinerary} />;
};

export default ExampleItinerary;
