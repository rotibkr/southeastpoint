import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

const testimonials = [ 
  {
    name: "John Larson",
    title: "Entrepreneur",
    image: "https://randomuser.me/api/portraits/men/1.jpg",
    text: "Veniam sunt culpa nulla illum cillum fugiat legam esse veniam culpa fore nisi cillum quid.",
  },
  {
    name: "Saul Goodman",
    title: "Employee",
    image: "https://randomuser.me/api/portraits/men/2.jpg",
    text: "Veniam sunt culpa nulla illum cillum fugiat legam esse veniam culpa fore nisi cillum quid.",
  },
  {
    name: "Sara Wilsson",
    title: "Designer",
    image: "https://randomuser.me/api/portraits/women/3.jpg",
    text: "Veniam sunt culpa nulla illum cillum fugiat legam esse veniam culpa fore nisi cillum quid.",
  },
  {
    name: "Matt Brandon",
    title: "Freelancer",
    image: "https://randomuser.me/api/portraits/men/4.jpg",
    text: "Veniam sunt culpa nulla illum cillum fugiat legam esse veniam culpa fore nisi cillum quid.",
  },
  {
    name: "Jena Karlis",
    title: "Traveller",
    image: "https://randomuser.me/api/portraits/women/5.jpg",
    text: "Veniam sunt culpa nulla illum cillum fugiat legam esse veniam culpa fore nisi cillum quid.",
  },
];

const TestimonialsCarousel = () => {
  return (
    <section className="py-16 bg-gray-100">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <div className="mb-12">
          <span className="inline-block px-4 py-1.5 bg-gray-600 text-gray-100 rounded-full text-sm font-semibold tracking-wide mb-4">
            TESTIMONIAL
          </span>

          <h2 className="text-3xl font-bold text-gray-700 mb-4">
            What Our Customers are saying
          </h2>
          <p className="text-gray-600 mb-12 max-w-2xl mx-auto">
            Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
            enim ad minim veniam, quis nostrud exercitation ullamco laboris.
          </p>
        </div>

        <Swiper
          modules={[Pagination, Autoplay]}
          spaceBetween={30}
          slidesPerView={1}
          pagination={{ clickable: true }}
          autoplay={{ delay: 4500, disableOnInteraction: false }}
          breakpoints={{
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          className="pb-10"
          style={{ paddingBottom: "50px" }}
        >
          {testimonials.map((t, i) => (
            <SwiperSlide key={i}>
              <div className="bg-white p-6 rounded-3xl shadow-lg h-full flex flex-col justify-between transform hover:-translate-y-1 hover:shadow-2xl transition duration-300">
                <p className="text-gray-700 italic mb-6 text-sm md:text-base">
                  “{t.text}”
                </p>
                <div className="flex flex-col items-center">
                  <div className="w-20 h-20 rounded-full overflow-hidden mb-3 border-4 border-black-200 shadow-sm">
                    <img
                      src={t.image}
                      alt={t.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <h4 className="font-bold text-gray-800">{t.name}</h4>
                  <span className="text-sm text-gray-500">{t.title}</span>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default TestimonialsCarousel;
