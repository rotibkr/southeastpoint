import SubHeader from "../../../../components/layout/SubHeader";
import ExampleBlogArticle from "../../../../components/layout/user/inquiry/event-promotion/ExampleBlogArticle";
import ExampleItinerary from "../../../../components/layout/user/inquiry/event-promotion/ExampleItinerary";
import BookTourForm from "../../../../components/layout/user/inquiry/event-promotion/BookTourForm";

const InquiryFormEventPromotion: React.FC = () => {
  return (
    <div className="bg-gray-100">
      <SubHeader
        title="Event & Promotion"
        description="Esse dolorum voluptatum ullam est sint nemo et est ipsa porro placeat quibusdam quia assumenda numquam molestias."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Event & Promotion" },
          { label: "Detail" },
        ]}
        backgroundImage="https://png.pngtree.com/thumb_back/fh260/background/20220608/pngtree-downtown-sydney-skyline-in-australia-tourist-north-city-photo-image_31180256.jpg"
      />

      {/* Container utama - samakan dengan WhyChooseUs */}
      <div className="max-w-6xl mx-auto px-4 py-16 grid grid-cols-1 lg:grid-cols-3 gap-10">
        
        {/* Kiri - Artikel utama */}
        <div className="lg:col-span-2">
          <ExampleBlogArticle />
          <ExampleItinerary />
        </div>

        {/* Kanan - Booking form */}
        <div className="space-y-8">
          {/* Sticky Wrapper */}
          <div className="sticky top-24">
            <BookTourForm />
          </div>
        </div>
      </div>
    </div>
  );
};

export default InquiryFormEventPromotion;
