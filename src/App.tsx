import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import ServiceDetail from './pages/ServiceDetail'
import Contact from './pages/Contact'
import FAQ from './pages/FAQ'
import Resources from './pages/Resources'
import Testimonials from './pages/Testimonials'
import CaseStudies from './pages/CaseStudies'
import Articles from './pages/Articles'
import Industries from './pages/Industries'
import IndustryDetail from './pages/IndustryDetail'
import Careers from './pages/Careers'
import CareersRoles from './pages/CareersRoles'
import CareersLife from './pages/CareersLife'
import Leadership from './pages/Leadership'
import GlobalLocations from './pages/GlobalLocations'
import Events from './pages/Events'
import PrivacyPolicy from './pages/PrivacyPolicy'
import TermsOfService from './pages/TermsOfService'
import CookieSettings from './pages/CookieSettings'
import BookConsultation from './pages/BookConsultation'
import JobApplication from './pages/JobApplication'
import Layout from './components/Layout'

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        
        {/* Services Routes */}
        <Route path="/services" element={<Services />} />
        <Route path="/services/:id" element={<ServiceDetail />} />
        
        {/* Industries Routes */}
        <Route path="/industries" element={<Industries />} />
        <Route path="/industries/:id" element={<IndustryDetail />} />

        <Route path="/contact" element={<Contact />} />
        <Route path="/book-consultation" element={<BookConsultation />} />
        <Route path="/apply" element={<JobApplication />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/resources" element={<Resources />} />
        <Route path="/testimonials" element={<Testimonials />} />
        <Route path="/case-studies" element={<CaseStudies />} />
        <Route path="/articles" element={<Articles />} />
        
        {/* Careers Routes */}
        <Route path="/careers" element={<Careers />} />
        <Route path="/careers/roles" element={<CareersRoles />} />
        <Route path="/careers/life" element={<CareersLife />} />

        <Route path="/leadership" element={<Leadership />} />
        <Route path="/locations" element={<GlobalLocations />} />
        <Route path="/events" element={<Events />} />
        
        {/* Legal Routes */}
        <Route path="/privacy" element={<PrivacyPolicy />} />
        <Route path="/terms" element={<TermsOfService />} />
        <Route path="/cookie-settings" element={<CookieSettings />} />
      </Routes>
    </Layout>
  )
}

export default App

