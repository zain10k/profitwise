import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import logoImage from '../assets/business card-01.jpg';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-white/10 bg-pw-bg py-12 text-sm text-pw-subtle">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand Section */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-3 group">
              <div className="relative">
                <img 
                  src={logoImage} 
                  alt="ProfitWise Consultancy Logo" 
                  className="h-16 object-contain"
                  style={{
                    maskImage: 'radial-gradient(circle at center, black 30%, transparent 100%)',
                    WebkitMaskImage: 'radial-gradient(circle at center, black 30%, transparent 100%)',
                  }}
                />
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-bold tracking-wide text-pw-text group-hover:text-pw-primary transition-colors duration-300 leading-none">
                  ProfitWise
                </span>
                <span className="text-[10px] uppercase tracking-[0.2em] text-pw-text-muted font-medium leading-tight mt-1">
                  Consultancy
                </span>
              </div>
            </Link>
            <p className="max-w-xs leading-relaxed text-pw-muted">
              To empower every business with clarity, confidence, and smart guidance.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-semibold text-pw-text tracking-wide">Quick Links</h4>
            <nav className="flex flex-col space-y-2">
              <Link to="/about" className="hover:text-pw-primary transition-colors w-fit">About Us</Link>
              <Link to="/services" className="hover:text-pw-primary transition-colors w-fit">Services</Link>
              <Link to="/contact" className="hover:text-pw-primary transition-colors w-fit">Contact</Link>
            </nav>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="font-semibold text-pw-text tracking-wide">Contact</h4>
            <div className="space-y-2 text-pw-muted">
              <p>hello@profitwise.com</p>
              <p>123 Business Avenue</p>
              <p>New York, NY 10001</p>
            </div>
          </div>
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-12 pt-8 border-t border-white/5 text-center text-xs opacity-60 text-pw-subtle"
        >
          <p>&copy; {currentYear} ProfitWise Consultancy. All rights reserved.</p>
        </motion.div>
      </div>
    </footer>
  );
}
