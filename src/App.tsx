import { NuqsAdapter } from 'nuqs/adapters/react';
import { HelmetProvider } from 'react-helmet-async';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Home from './pages/Home';
import CityData from './pages/CityData';
import Contact from './pages/Contact';
import ScrollToTop from './components/ui/ScrollToTop';
import ChatbotLauncher from './components/layout/ChatbotLauncher';
import Services from './pages/Services';
import Charter from './pages/Charter';
import Document from './pages/Document';
import Government from './pages/Government';
import Search from './pages/Search';
import ExecutiveDepartmentView from './components/government/ExecutiveDepartmentView';
import LegislativeDepartmentView from './components/government/LegislativeDepartmentView';
import DepartmentHeadsView from './components/government/DepartmentHeadsView';
import LegislationView from './components/government/LegislationView';
import TransparencyHubView from './components/government/TransparencyHubView';
import { isMeilisearchEnabled } from './lib/meilisearch';
import { BrowserRouter as Router, Routes, Route } from 'react-router';

function App() {
  return (
    <HelmetProvider>
      <Router>
        <NuqsAdapter>
          <div className="min-h-screen flex flex-col">
            <Navbar />
            <ScrollToTop />
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/city-data" element={<CityData />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/services/charter" element={<Charter />} />
              <Route path="/services/:category" element={<Services />} />
              <Route path="/services" element={<Services />} />
              <Route
                path="/services/:category/:documentSlug"
                element={<Document categoryType="service" />}
              />
              <Route
                path="/government/transparency-documents"
                element={<TransparencyHubView />}
              />
              <Route path="/government/:category" element={<Government />} />
              <Route path="/government" element={<Government />} />
              <Route
                path="/government/departments/executive"
                element={<ExecutiveDepartmentView />}
              />
              <Route
                path="/government/departments/legislative"
                element={<LegislativeDepartmentView />}
              />
              <Route
                path="/government/departments/department-heads"
                element={<DepartmentHeadsView />}
              />
              <Route
                path="/government/guides-and-regulations/ordinances"
                element={<LegislationView kind="ordinances" />}
              />
              <Route
                path="/government/guides-and-regulations/resolutions"
                element={<LegislationView kind="resolutions" />}
              />
              <Route
                path="/government/:category/:documentSlug"
                element={<Document categoryType="government" />}
              />
              {isMeilisearchEnabled && (
                <Route path="/search" element={<Search />} />
              )}
              <Route path="/:lang/:documentSlug" element={<Document />} />
              <Route path="/:documentSlug" element={<Document />} />
            </Routes>
            <Footer />
            <ChatbotLauncher />
          </div>
        </NuqsAdapter>
      </Router>
    </HelmetProvider>
  );
}

export default App;
