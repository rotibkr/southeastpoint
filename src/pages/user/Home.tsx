import { useEffect } from "react";
import { useLocation } from "react-router-dom";

import WhyChooseUs from "../../components/layout/user/home/WhyChooseUs";
import Testimonials from "../../components/layout/user/home/Testimonials";
import EventPromotion from "../../components/layout/user/home/EventPromotion";
import AboutUs from "../../components/layout/user/home/AboutUs";
import HeroSection from "../../components/layout/user/home/HeroSection";

const Home: React.FC = () => {

  const location = useLocation();

  useEffect(() => {
    if (location.state?.scrollTo) {
      const element = document.getElementById(location.state.scrollTo);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  }, [location.state]);

  return (
    <div>
      <section id="home">
        <HeroSection />
      </section>
      <section id="aboutus">
        <AboutUs />
      </section>
      <section id="services">
        <WhyChooseUs />
      </section>
      <section id="event">
        <EventPromotion />
      </section>
      <section id="clientstories">
        <Testimonials />
      </section>
    </div>
  );
};

export default Home;
