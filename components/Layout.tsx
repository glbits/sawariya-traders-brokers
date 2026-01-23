import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, MessageCircle, AlertTriangle } from 'lucide-react';
import { COMPANY_NAME, SEBI_REG_NO, CONTACT_PHONE, CONTACT_EMAIL } from '../constants';
import { TickerBar } from './TickerBar';

const NavLink = ({ to, children, onClick, active }: { to: string; children: React.ReactNode; onClick?: () => void; active: boolean }) => (
  <Link
    to={to}
    onClick={onClick}
    className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
      active 
        ? 'bg-brand-gold text-brand-navy' 
        : 'text-slate-300 hover:text-white hover:bg-slate-800'
    }`}
  >
    {children}
  </Link>
);

const MobileNavLink = ({ to, children, onClick, active }: { to: string; children: React.ReactNode; onClick?: () => void; active: boolean }) => (
  <Link
    to={to}
    onClick={onClick}
    className={`block px-4 py-2 rounded-md text-base font-medium ${
      active 
        ? 'bg-brand-gold text-brand-navy' 
        : 'text-slate-300 hover:text-white hover:bg-slate-800'
    }`}
  >
    {children}
  </Link>
);

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  // Hide ticker on Live Market and Contact pages
  const showTicker = !location.pathname.includes('/live-market') && !location.pathname.includes('/contact');

  return (
    <div className="flex flex-col min-h-screen">
      {/* Top Bar */}
      <div className="bg-brand-gold text-brand-navy text-xs font-bold py-1 px-4 text-center">
        <span>SEBI Registration No: {SEBI_REG_NO} | Market Investments are subject to market risks.</span>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-50 bg-brand-navy shadow-lg border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <Link to="/" className="flex-shrink-0 mr-8">
                <span className="text-xl font-bold text-white tracking-tight">{COMPANY_NAME}</span>
              </Link>
              <div className="hidden md:block">
                <div className="ml-12 flex items-baseline space-x-6">
                  <NavLink to="/" active={isActive('/')}>Home</NavLink>
                  <NavLink to="/services" active={isActive('/services')}>Services</NavLink>
                  {/* <NavLink to="/live-market" active={isActive('/live-market')}>Live Market</NavLink> */}
                  <NavLink to="/performance" active={isActive('/performance')}>Performance</NavLink>
                  {/* <NavLink to="/blog" active={isActive('/blog')}>Blog</NavLink> */}
                  <NavLink to="/about" active={isActive('/about')}>About</NavLink>
                  <NavLink to="/contact" active={isActive('/contact')}>Contact</NavLink>
                </div>
              </div>
            </div>
            <div className="hidden md:block ml-6">
               <a 
                href="https://wa.me/919876543210" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-brand-gold hover:bg-brand-lightGold text-brand-navy font-bold py-2.5 px-6 rounded-full flex items-center transition-colors text-sm shadow-lg hover:shadow-xl whitespace-nowrap"
              >
                <MessageCircle size={18} className="mr-2" />
                WhatsApp Us
              </a>
            </div>
            <div className="-mr-2 flex md:hidden">
              <button
                onClick={toggleMenu}
                className="inline-flex items-center justify-center p-2 rounded-md text-slate-400 hover:text-white hover:bg-slate-700 focus:outline-none"
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-brand-navy border-t border-slate-800">
              <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              <MobileNavLink to="/" onClick={toggleMenu} active={isActive('/')}>Home</MobileNavLink>
              <MobileNavLink to="/services" onClick={toggleMenu} active={isActive('/services')}>Services</MobileNavLink>
              <MobileNavLink to="/live-market" onClick={toggleMenu} active={isActive('/live-market')}>Live Market</MobileNavLink>
              <MobileNavLink to="/performance" onClick={toggleMenu} active={isActive('/performance')}>Performance</MobileNavLink>
              <MobileNavLink to="/blog" onClick={toggleMenu} active={isActive('/blog')}>Blog</MobileNavLink>
              <MobileNavLink to="/about" onClick={toggleMenu} active={isActive('/about')}>About</MobileNavLink>
              <MobileNavLink to="/contact" onClick={toggleMenu} active={isActive('/contact')}>Contact</MobileNavLink>
            </div>
          </div>
        )}
      </header>

      {/* Live Ticker Bar */}
      {showTicker && <TickerBar />}

      {/* Main Content */}
      <main className="flex-grow bg-slate-50">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-brand-navy text-slate-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-1">
              <span className="text-xl font-bold text-white tracking-tight">{COMPANY_NAME}</span>
              <p className="mt-4 text-sm text-slate-400">
                Research-driven stock market advisory services tailored for serious traders and investors.
              </p>
              <div className="mt-6 flex space-x-2 text-sm">
                <Phone size={16} className="text-brand-gold" /> <span>{CONTACT_PHONE}</span>
              </div>
            </div>
            
            <div>
              <h3 className="text-white font-semibold mb-4 uppercase tracking-wider text-sm">Quick Links</h3>
              <ul className="space-y-2 text-sm">
                <li><Link to="/about" className="hover:text-brand-gold">About Us</Link></li>
                <li><Link to="/services" className="hover:text-brand-gold">Services</Link></li>
                  <li><Link to="/performance" className="hover:text-brand-gold">Performance</Link></li>
                <li><Link to="/methodology" className="hover:text-brand-gold">Methodology</Link></li>
                <li><Link to="/contact" className="hover:text-brand-gold">Contact</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="text-white font-semibold mb-4 uppercase tracking-wider text-sm">Legal</h3>
              <ul className="space-y-2 text-sm">
                <li><Link to="/legal/sebi-disclaimer" className="hover:text-brand-gold">SEBI Disclaimer</Link></li>
                <li><Link to="/legal/terms" className="hover:text-brand-gold">Terms & Conditions</Link></li>
                <li><Link to="/legal/privacy" className="hover:text-brand-gold">Privacy Policy</Link></li>
                <li><Link to="/legal/refund" className="hover:text-brand-gold">Refund Policy</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="text-white font-semibold mb-4 uppercase tracking-wider text-sm">Compliance</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Registration No: {SEBI_REG_NO}<br/>
                Investments in securities market are subject to market risks. Read all the related documents carefully before investing.
              </p>
            </div>
          </div>
          
          <div className="mt-8 pt-8 border-t border-slate-800 text-center text-xs text-slate-500">
            <p>&copy; {new Date().getFullYear()} {COMPANY_NAME}. All rights reserved.</p>
            <p className="mt-2 flex items-center justify-center gap-1">
               <AlertTriangle size={12} /> We do not provide any guaranteed returns.
            </p>
          </div>
        </div>
      </footer>

      {/* Sticky WhatsApp Button Mobile */}
      <a
        href="https://wa.me/919876543210"
        target="_blank"
        rel="noopener noreferrer"
        className="md:hidden fixed bottom-6 right-6 bg-green-500 text-white p-4 rounded-full shadow-2xl z-50 hover:bg-green-600 transition-all"
      >
        <MessageCircle size={28} />
      </a>
    </div>
  );
};
