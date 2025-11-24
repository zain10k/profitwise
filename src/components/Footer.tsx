import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-white/10 bg-pw-bg py-12 text-sm text-pw-subtle">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand Section */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold tracking-[0.2em] text-pw-primary">ProfitWise</h3>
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
