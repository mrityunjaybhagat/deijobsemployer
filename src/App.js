import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";
import PrivateRoute from "./utils/PrivateRoute";
import Header from "./components/includes/Header";
import Footer from "./components/includes/Footer";
import HomePage from "./pages/front/HomePage";
import NotFound from "./pages/front/NotFound";
import PrivacyPage from "./pages/front/PrivacyPage";
import DashboardPage from "./pages/dashboard/dashboard";
import Profile from "./pages/dashboard/profile";
import AnalyticsTracker from "./utils/AnalyticsTracker.js";
import MetaPixelTracker from "./utils/MetaPixelTracker.js";
import HelpPage from "./pages/front/Help.js";
import TermsPage from "./pages/front/TermsPage.js";
import FAQpage from "./pages/front/FAQ.js";
import PlansPage from "./pages/dashboard/PlansPage.js";
import ResourcesPage from "./pages/front/Resources.js";
import ApplicantsPage from "./pages/dashboard/applicants.js";
import EmployerBlog from "./pages/dashboard/blog.js";
import SearchPage from "./pages/dashboard/search.js";
import PaymetntsPage from "./pages/dashboard/Payments.js";
import ApplicantsDetail from "./pages/dashboard/ApplicantsDetail.js";
import InvoicesPage from "./pages/dashboard/Invoices.js";
import TermsUsePage from "./pages/front/TermsUsePage.js";
import JobsPage from "./pages/dashboard/JobPage.js";
import AgencyProfile from "./pages/front/AgencyProfile.js";
import ProfileDetials from "./pages/front/ProfileDetails.js";
import ContactPage from "./pages/front/ContactPage.js";
import Logout from "./pages/dashboard/logout.js";
import SearchResult from "./pages/dashboard/SearchResult.js";
import ChoosePlans from "./pages/front/ChoosePlans.js";
import CandidateProfile from "./pages/dashboard/CandidateProfile.js";
function App() {
  const isLoggedIn = localStorage.getItem("login_token");
  return (
    <>
      <Header />
      <AnalyticsTracker />
      <MetaPixelTracker />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/privacy-policy" element={<PrivacyPage />} />
        <Route path="/help" element={<HelpPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/faq" element={<FAQpage />} />
        <Route path="/resources" element={<ResourcesPage />} />
        <Route path="/agency-profile-create" element={<AgencyProfile />} />
        <Route path="/choose-plans" element={<ChoosePlans />} />
        <Route path="/profile-details" element={<ProfileDetials />} />
        <Route path="terms-and-conditions" element={<TermsPage />} />
        <Route path="terms-of-use" element={<TermsUsePage />} />
        <Route path="/logout" element={<Logout />} />
        {/* After login pages */}
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/plans" element={<PlansPage />} />
        <Route path="/invoices" element={<InvoicesPage />} />
        <Route path="/payments" element={<PaymetntsPage />} />
        <Route
          path="/profile"
          element={
            <PrivateRoute>
              <Profile />
            </PrivateRoute>
          }
        />
        <Route
          path="/posted-jobs"
          element={
            <PrivateRoute>
              <JobsPage />
            </PrivateRoute>
          }
        />
        <Route
          path="/blog"
          element={
            <PrivateRoute>
              <EmployerBlog />
            </PrivateRoute>
          }
        />
        <Route
          path="/search"
          element={
            <PrivateRoute>
              <SearchPage />
            </PrivateRoute>
          }
        />
        <Route
          path="/search-results"
          element={
            <PrivateRoute>
              <SearchResult />
            </PrivateRoute>
          }
        />
        <Route
          path="/candidate-profile/:cidId"
          element={
            <PrivateRoute>
              <CandidateProfile />
            </PrivateRoute>
          }
        />
        <Route
          path="/applicants"
          element={
            <PrivateRoute>
              <ApplicantsPage />
            </PrivateRoute>
          }
        />
        <Route
          path="/applicants/:jobId"
          element={
            <PrivateRoute>
              <ApplicantsDetail />
            </PrivateRoute>
          }
        />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </>
  );
}
export default App;
