import { Route, Routes } from "react-router-dom";
import NotFound from "@/pages/not-found";
import Home from "@/pages/home";
import SignIn from "@/pages/sign-in";
import Dashboard from "./pages/dashboard";
import PrivateRoutes from "./components/privateRoutes";
import AboutUs from "@/pages/about-us";
import Faqs from "./pages/faqs";
import ContactUs from "./pages/contact-us";
import Placements from "./pages/placements";
import Course from "./pages/course";
import Testimonials from "./pages/testimonials";
import Navbar from "./components/navbar";
import { useLocation } from "react-router-dom";
import PrivacyPolicy from "./pages/privacy-policy";
import TermsAndConditions from "./pages/terms-and-condition";
import FacultyDevelopmentProgram from "./pages/faculty-development-program";
import TechnicalWorkshops from "./pages/technical-workshops";
import CorporateTraining from "./pages/corporate-training";
import IndustryHandsOnProjects from "./pages/industry-hands-on-projects";


function App() {

  const location = useLocation();

  const hideNavbar = location.pathname.startsWith("/dashboard");

  return (
    <div className="min-h-screen">
      {!hideNavbar && <Navbar />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/sign-in" element={<SignIn />} />
        <Route path="/about-us" element={<AboutUs />} />
        <Route path="/programs/:slug" element={<Course />} />
        <Route path="/faculty-development-program" element={<FacultyDevelopmentProgram />} />
        <Route path="/technical-workshops" element={<TechnicalWorkshops />} />
        <Route path="/corporate-training" element={<CorporateTraining />} />
        <Route path="/industry-hands-on-projects" element={<IndustryHandsOnProjects />} />
        <Route path="/placement" element={<Placements />} />
        <Route path="/testimonials" element={<Testimonials />} />
        < Route path="/faqs" element={<Faqs />} />
        <Route path="/contact" element={<ContactUs />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/terms-and-conditions" element={<TermsAndConditions />} />
        <Route element={<PrivateRoutes />}>
          <Route path="/dashboard" element={<Dashboard />} />
        </Route>
        <Route path="/*" element={<NotFound />} />
      </Routes>
    </div>
  )
}

export default App;
