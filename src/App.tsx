import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import MainLayout from "./components/layout/MainLayout";
import AdminLayout from "./components/layout/admin/AdminLayout"; // 🧩 layout baru untuk admin

// ✅ User Pages
import Home from "./pages/user/Home";
import About from "./pages/user/About";
import Contact from "./pages/user/Contact";
import InquiryForm from "./pages/user/inquiry/form/InquiryForm";
import InquiryFormEventPromotion from "./pages/user/inquiry/event-promotion/InquiryFormEventPromotion";

// ✅ Admin Pages
import DashboardPage from "./pages/admin/DashboardPage";
import CalendarPage from "./pages/admin/CalendarPage";
import EventPromotionPage from "./pages/admin/EventPromotionPage";

const App: React.FC = () => {
  return (
    <Router>
      <Routes>
        {/* ================= USER SECTION ================= */}
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/inquiry/event-promotion/:slug" element={<InquiryFormEventPromotion />} />
          <Route path="/inquiry/form/:generateId" element={<InquiryForm />} />
        </Route>

        {/* ================= ADMIN SECTION ================= */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<DashboardPage />} />
          <Route path="/admin/calendar" element={<CalendarPage />} />
          <Route path="/admin/event-promotion" element={<EventPromotionPage />} />
        </Route>
      </Routes>
    </Router>
  );
};

export default App;
