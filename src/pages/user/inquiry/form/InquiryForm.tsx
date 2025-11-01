import SubHeader from "../../../../components/layout/SubHeader";
import BookTourForm from "../../../../components/layout/user/inquiry/event-promotion/BookTourForm";

const InquiryForm: React.FC = () => {
  return (
    <div className="bg-gray-100 min-h-screen">
      <SubHeader
        title="Start Your Journey With Us"
        description="Esse dolorum voluptatum ullam est sint nemo et est ipsa porro placeat quibusdam quia assumenda numquam molestias."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Inquiry" },
          { label: "Get Started" },
        ]}
        backgroundImage="https://png.pngtree.com/thumb_back/fh260/background/20220608/pngtree-downtown-sydney-skyline-in-australia-tourist-north-city-photo-image_31180256.jpg"
      />

      {/* Konten utama - lebar sama seperti konten utama */}
      <div className="max-w-6xl mx-auto px-4 py-16">
        <BookTourForm />
      </div>
    </div>
  );
};

export default InquiryForm;
