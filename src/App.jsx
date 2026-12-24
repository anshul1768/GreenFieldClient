import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home.jsx";
import AdminDashboard from "./pages/admin/AdminDashboard.jsx";
import AdminLogin from "./pages/admin/AdminLogin.jsx";
import AdminRegister from "./pages/admin/AdminRegister.jsx";
import ProtectedRoute from "./components/admin/ProtectedRoute.jsx";
import ProjectDetails from "./pages/project/ProjectDetails.jsx";
import Navbar from "./components/Navbar.jsx";
import MainLayout from "./layouts/MainLayout.jsx";
import CreateProperty from "./pages/admin/CreateProperty.jsx";
import Leads from "./components/leads/Leads.jsx";
import LeadDetail from "./components/leads/LeadDetail.jsx";
import Properties from "./pages/admin/Properties.jsx";
import EditProperty from "./pages/admin/EditProperty.jsx";
import ScrollRevealProvider from "./components/ScrollRevealProvider.jsx";
import AwardsDetail from "./pages/project/AwardsDetail.jsx";
import AboutPage from "./components/about/AboutPage.jsx";
import ContactSection from "./components/contact/ContactSection.jsx";
import CreateAwards from "./pages/admin/CreateAwards.jsx";
import CreateTestimonial from "./pages/admin/CreateTestimonial.jsx";
import Gallery from "./components/gallery/Gallery.jsx";
import FloatingSiteVisit from "./components/FloatingSiteVisit.jsx";
import SiteVisitForm from "./components/SiteVisitForm.jsx";
const App = () => {
  return (
    <BrowserRouter>
    <ScrollRevealProvider/>
      <Routes>
        {/* Public Website */}
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          {/* <Route path="/projects/:id" element={<ProjectDetails />} /> */}
          <Route path="/gallery" element={<Gallery/>}/>
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin/register" element={<AdminRegister />} />
          <Route path="/awardsdetail" element={<AwardsDetail/>}/>
          <Route path="/about" element={<AboutPage/>}/>
          <Route path="/contact" element={<ContactSection/>}/>
          <Route path="/site-visit-form" element={<SiteVisitForm/>}/>
        </Route>

        {/* Admin Panel */}
        <Route element={<ProtectedRoute />}>
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/admin/create-property" element={<CreateProperty/>}/>
          <Route path="/admin/leads" element={<Leads/>}/>
          <Route path="/admin/leads/:id" element={<LeadDetail/>}/>
          <Route path="/admin/properties" element={<Properties/>}/>
          <Route path="/admin/properties/:id/edit" element={<EditProperty/>}/>
          <Route path="/admin/create-awards" element={<CreateAwards/>}/>
          <Route path="/admin/create-testimonial" element={<CreateTestimonial/>}/>
          
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;
