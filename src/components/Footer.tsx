import { Link } from 'react-router-dom';
import logoImage from '../assets/tabLogo.png';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-white/10 bg-transparent py-12 text-sm text-pw-subtle font-sans">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 mb-8">
          {/* Brand Section */}
          <div className="col-span-2 lg:col-span-2 space-y-4">
            <Link to="/" className="flex items-center gap-3 group w-fit">
              <img 
                src={logoImage} 
                alt="ProfitWise Consultancy Logo" 
                className="h-10 object-contain"
              />
              <div className="flex flex-col">
                <span className="text-lg font-bold tracking-wide text-white group-hover:text-pw-primary transition-colors">
                  ProfitWise
                </span>
              </div>
            </Link>
            <p className="max-w-sm leading-relaxed text-pw-text-muted text-xs">
              Global consultancy delivering strategic clarity and operational excellence for the accelerated future.
            </p>
          </div>

          {/* Links Column 1 */}
          <div className="space-y-4">
            <h4 className="font-bold text-white tracking-widest uppercase text-xs">Capabilities</h4>
            <nav className="flex flex-col space-y-2 text-sm">
              <Link to="/services/strategy-business-planning" className="text-pw-text-muted hover:text-pw-primary transition-colors">Strategy & Planning</Link>
              <Link to="/services/operations-process-improvement" className="text-pw-text-muted hover:text-pw-primary transition-colors">Operations</Link>
              <Link to="/services/hr-people-development" className="text-pw-text-muted hover:text-pw-primary transition-colors">HR & People</Link>
              <Link to="/services/market-research-growth" className="text-pw-text-muted hover:text-pw-primary transition-colors">Market Research</Link>
              <Link to="/services/digital-transformation-technology" className="text-pw-text-muted hover:text-pw-primary transition-colors">Digital Transformation</Link>
              <Link to="/services/change-management-transformation" className="text-pw-text-muted hover:text-pw-primary transition-colors">Change Management</Link>
              <Link to="/services/marketing-consultancy" className="text-pw-text-muted hover:text-pw-primary transition-colors">Marketing</Link>
              <Link to="/services/sustainability-esg" className="text-pw-text-muted hover:text-pw-primary transition-colors">Sustainability & ESG</Link>
            </nav>
          </div>

          {/* Links Column 2 */}
          <div className="space-y-4">
            <h4 className="font-bold text-white tracking-widest uppercase text-xs">Company</h4>
            <nav className="flex flex-col space-y-2 text-sm">
              <Link to="/about" className="text-pw-text-muted hover:text-pw-primary transition-colors">About Us</Link>
              <Link to="/leadership" className="text-pw-text-muted hover:text-pw-primary transition-colors">Leadership</Link>
              <Link to="/careers" className="text-pw-text-muted hover:text-pw-primary transition-colors">Careers</Link>
              <Link to="/locations" className="text-pw-text-muted hover:text-pw-primary transition-colors">Locations</Link>
              <Link to="/contact" className="text-pw-text-muted hover:text-pw-primary transition-colors">Contact</Link>
              <Link to="/book-consultation" className="text-pw-text-muted hover:text-pw-primary transition-colors">Book Consultation</Link>
            </nav>
          </div>

          {/* Links Column 3 */}
          <div className="space-y-4">
            <h4 className="font-bold text-white tracking-widest uppercase text-xs">Insights</h4>
            <nav className="flex flex-col space-y-2 text-sm">
              <Link to="/articles" className="text-pw-text-muted hover:text-pw-primary transition-colors">Articles</Link>
              <Link to="/case-studies" className="text-pw-text-muted hover:text-pw-primary transition-colors">Case Studies</Link>
              <Link to="/events" className="text-pw-text-muted hover:text-pw-primary transition-colors">Events</Link>
              <Link to="/resources" className="text-pw-text-muted hover:text-pw-primary transition-colors">Resources</Link>
            </nav>
          </div>
        </div>

        <div className="pt-6 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-pw-text-subtle">
          <p>&copy; {currentYear} ProfitWise Consultancy. All rights reserved.</p>
          <div className="flex gap-8">
            <Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
            <Link to="/cookie-settings" className="hover:text-white transition-colors">Cookie Settings</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
