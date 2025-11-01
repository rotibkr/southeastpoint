import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { ChevronDown, Menu, X, User, FileText, Lock } from "lucide-react";
import logo from "../../assets/images/logo-transparent.png";
import { Select, DatePicker, Button, Input } from "antd";
import dayjs from "dayjs";

const { RangePicker } = DatePicker;

interface NavItem {
  label: string;
  href: string;
  hasDropdown?: boolean;
}

const navItems: NavItem[] = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#aboutus" },
  { label: "Services", href: "#services" },
  { label: "Event & Promotion", href: "#event" },
  { label: "Client Stories", href: "#clientstories" },
];

const Navigation: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const [openInquiryModal, setOpenInquiryModal] = useState(false);
  const [openLoginModal, setOpenLoginModal] = useState(false);

  const [loginData, setLoginData] = useState({ email: "", password: "" });

  const [searchData, setSearchData] = useState({
    destination: "",
    checkIn: dayjs(),
    checkOut: dayjs(),
    adults: 2,
    children: 0,
  });

  const destinations = [
    { value: "airport_hotel_transfer", label: "Airport & Hotel Transfer" },
    { value: "hotel_transfer", label: "Hotel Transfer" },
    { value: "tours_sightseeing", label: "Tours / Sightseeing" },
    { value: "special_events", label: "Special Events" },
    { value: "wedding_service", label: "Wedding Service" },
    { value: "student_corporate_service", label: "Student & Corporate Service" },
    { value: "property_tour_service", label: "Property Tour Service" },
  ];

  const handleInputChange = (field: string, value: any) => {
    setSearchData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSearch = () => {
    console.log("Inquiry submitted:", searchData);
    setOpenInquiryModal(false);
    navigate("/inquiry/form/123"); // navigasi ke halaman inquiry
  };

  const handleLoginChange = (field: string, value: string) => {
    setLoginData((prev) => ({ ...prev, [field]: value }));
  };

  const handleLogin = () => {
    console.log("Login with:", loginData);
    setOpenLoginModal(false);
    navigate("/admin"); // navigasi ke halaman admin setelah login
  };

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleSmoothScroll = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    const targetId = href.replace("#", "");
    if (location.pathname !== "/") {
      navigate("/", { state: { scrollTo: targetId } });
    } else {
      const element = document.getElementById(targetId);
      if (element) element.scrollIntoView({ behavior: "smooth" });
    }
    setMobileMenuOpen(false);
  };

  return (
    <>
      {/* NAVBAR */}
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-colors duration-300 ${
          scrolled ? "bg-black" : "bg-transparent"
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 flex items-center justify-between py-3 md:py-4">
          {/* LOGO */}
          <div className="flex items-center gap-3">
            <div className="h-10 md:h-12">
              <img src={logo} alt="Logo" className="h-full object-contain" />
            </div>
            <div className="flex flex-col text-white">
              <span className="font-bold text-lg md:text-xl">
                SouthEast Point Group
              </span>
              <span className="text-sm md:text-base">TOUR & TRANSPORT</span>
            </div>
          </div>

          {/* DESKTOP MENU */}
          <div className="hidden lg:flex items-center gap-6">
            {navItems.map((item, index) => (
              <a
                key={index}
                href={item.href}
                onClick={(e) => handleSmoothScroll(e, item.href)}
                className="flex items-center gap-1 text-gray-300 hover:text-extlinkGold transition-colors"
              >
                {item.label}
                {item.hasDropdown && <ChevronDown className="w-4 h-4" />}
              </a>
            ))}
          </div>

          {/* BUTTONS */}
          <div className="hidden lg:flex items-center gap-3">
            <button
              onClick={() => setOpenInquiryModal(true)}
              className="flex items-center gap-2 bg-extNavigationButtonInquiry hover:bg-extNavigationButtonInquiryHover text-white px-3 py-1.5 rounded-md font-medium text-sm transition-colors border-none"
            >
              <FileText className="w-4 h-4" />
              Inquiry
            </button>

            <button
              onClick={() => setOpenLoginModal(true)}
              className="flex items-center gap-2 bg-neutral-700 hover:bg-neutral-600 text-white px-3 py-1.5 rounded-md font-medium text-sm transition-colors border-none"
            >
              <User className="w-4 h-4" />
              Login
            </button>
          </div>

          {/* MOBILE MENU TOGGLE */}
          <button
            className="lg:hidden text-white p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* MOBILE MENU */}
        {mobileMenuOpen && (
          <div className="lg:hidden mt-2 bg-gray-900 bg-opacity-95 rounded-lg p-4 max-w-6xl mx-auto px-4 flex flex-col gap-2">
            {navItems.map((item, index) => (
              <a
                key={index}
                href={item.href}
                onClick={(e) => handleSmoothScroll(e, item.href)}
                className="block text-white hover:text-extlinkGold transition-colors"
              >
                {item.label}
              </a>
            ))}
            <button
              onClick={() => {
                setOpenInquiryModal(true);
                setMobileMenuOpen(false);
              }}
              className="w-full mt-4 bg-extNavigationButtonInquiry hover:bg-extNavigationButtonInquiryHover text-white px-4 py-2 rounded-lg font-semibold text-sm transition-colors"
            >
              Inquiry
            </button>
          </div>
        )}
      </nav>

      {/* MODAL INQUIRY */}
      {openInquiryModal && (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-[9999]">
          <div className="bg-gray-900 bg-opacity-90 backdrop-blur-lg rounded-2xl p-6 md:p-8 shadow-2xl text-white w-[90%] max-w-md relative">
            <button
              onClick={() => setOpenInquiryModal(false)}
              className="absolute top-3 right-3 text-gray-400 hover:text-white bg-gray-800/60 rounded-full p-2.5 pt-0.5 pb-1 flex items-center justify-center text-md transition-all duration-200 hover:scale-110"
            >
              ✕
            </button>
            <h3 className="text-2xl font-bold mb-6 text-center">
              Travel Inquiry Form
            </h3>

            {/* Destination */}
            <div className="mb-6">
              <Select
                showSearch
                allowClear
                placeholder="Which service would you like to choose?"
                value={searchData.destination || undefined}
                onChange={(value) => handleInputChange("destination", value)}
                className="w-full text-left"
                suffixIcon={<ChevronDown className="text-gray-400 w-5 h-5" />}
                getPopupContainer={(triggerNode) => triggerNode.parentNode}
                optionFilterProp="label"
                options={destinations.map((dest) => ({
                  value: dest.value,
                  label: dest.label,
                }))}
              />
            </div>

            {/* Date Range */}
            <div className="mb-6">
              <label className="block text-white font-semibold mb-2 text-left">
                From & To
              </label>
              <RangePicker
                value={[searchData.checkIn, searchData.checkOut]}
                format="DD/MM/YYYY"
                onChange={(dates) => {
                  if (dates && dates[0] && dates[1]) {
                    handleInputChange("checkIn", dates[0]);
                    handleInputChange("checkOut", dates[1]);
                  }
                }}
                className="w-full"
                getPopupContainer={(triggerNode) => triggerNode.parentNode as HTMLElement}
              />
            </div>

            {/* Adults & Children */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div>
                <label className="block text-white font-semibold mb-2 text-left">
                  Adults
                </label>
                <Select
                  placeholder="Adults"
                  value={searchData.adults || undefined}
                  onChange={(value) => handleInputChange("adults", value)}
                  suffixIcon={<ChevronDown className="text-gray-400 w-5 h-5" />}
                  className="w-full text-left"
                  optionFilterProp="label"
                  getPopupContainer={(triggerNode) => triggerNode.parentNode}
                  options={[...Array(10)].map((_, i) => ({
                    value: i + 1,
                    label: `${i + 1}`,
                  }))}
                />
              </div>
              <div>
                <label className="block text-white font-semibold mb-2 text-left">
                  Children
                </label>
                <Select
                  placeholder="Children"
                  value={searchData.children === 0 ? 0 : searchData.children || undefined}
                  onChange={(value) => handleInputChange("children", value)}
                  suffixIcon={<ChevronDown className="text-gray-400 w-5 h-5" />}
                  className="w-full text-left"
                  optionFilterProp="label"
                  getPopupContainer={(triggerNode) => triggerNode.parentNode}
                  options={[...Array(10)].map((_, i) => ({
                    value: i,
                    label: `${i}`,
                  }))}
                />
              </div>
            </div>

            {/* Buttons */}
            <div className="flex gap-4">
              <Button
                type="default"
                size="large"
                className="w-full bg-gray-300 hover:bg-gray-400 text-black font-semibold"
                onClick={() =>
                  setSearchData({
                    destination: "",
                    checkIn: dayjs(),
                    checkOut: dayjs(),
                    adults: 2,
                    children: 0,
                  })
                }
              >
                Reset
              </Button>
              <Button
                type="primary"
                size="large"
                className="w-full bg-red-500 hover:bg-red-600 font-semibold"
                onClick={handleSearch}
              >
                Continue
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL LOGIN */}
      {openLoginModal && (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-[9999]">
          <div className="bg-gray-900 bg-opacity-90 backdrop-blur-lg rounded-2xl p-6 md:p-8 shadow-2xl text-white w-[90%] max-w-md relative">
            <button
              onClick={() => setOpenLoginModal(false)}
              className="absolute top-3 right-3 text-gray-400 hover:text-white bg-gray-800/60 rounded-full p-2.5 pt-0.5 pb-1 flex items-center justify-center text-md transition-all duration-200 hover:scale-110"
            >
              ✕
            </button>
            <h3 className="text-2xl font-bold mb-6 text-center">Login Form</h3>

            {/* Email */}
            <div className="mb-4">
              <label className="block text-white font-semibold mb-2 text-left">
                Email
              </label>
              <Input
                type="email"
                placeholder="Enter your email"
                value={loginData.email}
                onChange={(e) => handleLoginChange("email", e.target.value)}
                prefix={<User className="text-gray-400 w-4 h-4 mr-1" />}
                className="border border-gray-700 rounded-lg"
              />
            </div>

            {/* Password */}
            <div className="mb-6">
              <label className="block text-white font-semibold mb-2 text-left">
                Password
              </label>
              <Input.Password
                placeholder="Enter your password"
                value={loginData.password}
                onChange={(e) => handleLoginChange("password", e.target.value)}
                prefix={<Lock className="text-gray-400 w-4 h-4 mr-1" />}
                className="border border-gray-700 rounded-lg"
              />
            </div>

            {/* Buttons */}
            <div className="flex gap-4">
              <Button
                type="default"
                size="large"
                className="w-full bg-gray-300 hover:bg-gray-400 text-black font-semibold"
                onClick={() => setLoginData({ email: "", password: "" })}
              >
                Reset
              </Button>
              <Button
                type="primary"
                size="large"
                className="w-full bg-blue-600 hover:bg-blue-700 font-semibold"
                onClick={handleLogin}
              >
                Login
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navigation;
