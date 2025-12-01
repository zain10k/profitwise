import { Link } from 'react-router-dom';
import logoImage from '../assets/tabLogo.png';
import AnimatedButton from './AnimatedButton';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-white/10 bg-pw-bg-dark py-20 text-sm text-pw-subtle font-sans">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Newsletter Section */}
        <div className="mb-20 pb-16 border-b border-white/5 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-2xl font-bold text-white mb-4 tracking-tight">Stay ahead of the curve</h3>
            <p className="text-pw-text-muted max-w-md leading-relaxed">
              Subscribe to our insights to receive the latest strategy, data, and market trends directly to your inbox.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 w-full max-w-md">
            <input 
              type="email" 
              placeholder="Your email address" 
              className="flex-grow px-6 py-4 bg-white/5 border border-white/10 rounded-full text-white placeholder:text-white/30 focus:outline-none focus:border-pw-primary transition-colors text-sm"
            />
            <AnimatedButton className="whitespace-nowrap px-8">
              Subscribe
            </AnimatedButton>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-12 mb-16">
          {/* Brand Section */}
          <div className="col-span-2 lg:col-span-2 space-y-6">
            <Link to="/" className="flex items-center gap-3 group w-fit">
              <img 
                src={logoImage} 
                alt="ProfitWise Consultancy Logo" 
                className="h-12 object-contain"
              />
              <div className="flex flex-col">
                <span className="text-xl font-bold tracking-wide text-white group-hover:text-pw-primary transition-colors">
                  ProfitWise
                </span>
              </div>
            </Link>
            <p className="max-w-sm leading-relaxed text-pw-text-muted">
              Global consultancy delivering strategic clarity and operational excellence for the accelerated future.
            </p>
            <div className="flex gap-4 pt-4">
              {/* Social Icons */}
              {['LinkedIn', 'Twitter', 'Instagram'].map((social) => (
                <a key={social} href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-pw-primary hover:text-pw-bg-dark transition-colors group">
                  <span className="sr-only">{social}</span>
                  {/* Placeholder Icon */}
                  <div className="w-4 h-4 bg-pw-text-muted group-hover:bg-pw-bg-dark transition-colors rounded-sm" />
                </a>
              ))}
            </div>
          </div>

          {/* Links Column 1 */}
          <div className="space-y-6">
            <h4 className="font-bold text-white tracking-widest uppercase text-xs">Capabilities</h4>
            <nav className="flex flex-col space-y-3 text-sm">
              <Link to="/services/strategy-solutions" className="text-pw-text-muted hover:text-pw-primary transition-colors">Strategy</Link>
              <Link to="/services/digital-transformation" className="text-pw-text-muted hover:text-pw-primary transition-colors">Digital</Link>
              <Link to="/services/data-analytics" className="text-pw-text-muted hover:text-pw-primary transition-colors">Analytics</Link>
              <Link to="/services/marketing-growth" className="text-pw-text-muted hover:text-pw-primary transition-colors">Growth</Link>
              <Link to="/services/sustainability" className="text-pw-text-muted hover:text-pw-primary transition-colors">Sustainability</Link>
            </nav>
          </div>

          {/* Links Column 2 */}
          <div className="space-y-6">
            <h4 className="font-bold text-white tracking-widest uppercase text-xs">Company</h4>
            <nav className="flex flex-col space-y-3 text-sm">
              <Link to="/about" className="text-pw-text-muted hover:text-pw-primary transition-colors">About Us</Link>
              <Link to="/leadership" className="text-pw-text-muted hover:text-pw-primary transition-colors">Leadership</Link>
              <Link to="/careers" className="text-pw-text-muted hover:text-pw-primary transition-colors">Careers</Link>
              <Link to="/locations" className="text-pw-text-muted hover:text-pw-primary transition-colors">Locations</Link>
              <Link to="/contact" className="text-pw-text-muted hover:text-pw-primary transition-colors">Contact</Link>
              <Link to="/book-consultation" className="text-pw-text-muted hover:text-pw-primary transition-colors">Book Consultation</Link>
            </nav>
          </div>

          {/* Links Column 3 */}
          <div className="space-y-6">
            <h4 className="font-bold text-white tracking-widest uppercase text-xs">Insights</h4>
            <nav className="flex flex-col space-y-3 text-sm">
              <Link to="/articles" className="text-pw-text-muted hover:text-pw-primary transition-colors">Articles</Link>
              <Link to="/case-studies" className="text-pw-text-muted hover:text-pw-primary transition-colors">Case Studies</Link>
              <Link to="/events" className="text-pw-text-muted hover:text-pw-primary transition-colors">Events</Link>
              <Link to="/resources" className="text-pw-text-muted hover:text-pw-primary transition-colors">Resources</Link>
            </nav>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-xs text-pw-text-subtle">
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
