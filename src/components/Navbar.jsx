import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronDown, Calendar, Phone } from 'lucide-react';

const treatments = [
  { name: 'Ayurvedic Kidney Treatment', path: '/services' },
  { name: 'Ayurvedic Cancer Treatment', path: '/services' },
  { name: 'Ayurvedic Brain Treatment', path: '/services' },
  { name: 'Ayurvedic Diabetes Treatment', path: '/services' },
  { name: 'Ayurvedic Infertility Treatment', path: '/services' },
  { name: 'Ayurvedic Arthritis Treatment', path: '/services' },
  { name: 'Ayurvedic Joints & Spine Treatment', path: '/services' },
  { name: 'Ayurvedic Hypertension Treatment', path: '/services' },
  { name: 'Classical Panchakarma', path: '/services' },
];

const DropdownMenu = ({ items, isOpen }) => (
  <AnimatePresence>
    {isOpen && (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 10 }}
        transition={{ duration: 0.2 }}
        className="absolute top-full left-1/2 -translate-x-1/2 mt-3 bg-white rounded-3xl shadow-2xl p-4 border border-gray-100 min-w-[280px] z-50"
      >
        {items.map((item, i) => (
          <Link
            key={i}
            to={item.path}
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold text-gray-600 hover:bg-primary hover:text-white transition-all group"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-accent group-hover:bg-white transition-colors" />
            {item.name}
          </Link>
        ))}
      </motion.div>
    )}
  </AnimatePresence>
);

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [treatmentsOpen, setTreatmentsOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    setTreatmentsOpen(false);
  }, [location]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Treatments', path: null, dropdown: treatments },
    { name: 'Testimonials', path: '/testimonials' },
    { name: 'FAQ', path: '/faq' },
    { name: 'Contact Us', path: '/contact' },
  ];

  return (
    <nav
      className={`fixed w-full z-40 transition-all duration-500 ${
        scrolled ? 'bg-white/95 backdrop-blur-xl shadow-lg py-3' : 'bg-white/80 backdrop-blur-md py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 shrink-0">
            <div className="w-11 h-11 bg-primary rounded-2xl flex items-center justify-center text-white font-black text-xl shadow-lg shadow-primary/30">
              J
            </div>
            <div className="flex flex-col">
              <span className="font-black text-xl tracking-tight text-primary leading-none">Dr. Joshi's</span>
              <span className="text-[10px] uppercase tracking-[0.18em] text-accent font-bold leading-none mt-0.5">
                Holistic Multispecialty
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) =>
              link.dropdown ? (
                <div key={link.name} className="relative"
                  onMouseEnter={() => setTreatmentsOpen(true)}
                  onMouseLeave={() => setTreatmentsOpen(false)}
                >
                  <button className={`nav-link flex items-center gap-1 px-3 py-2 ${treatmentsOpen ? 'text-primary' : ''}`}>
                    {link.name}
                    <motion.span animate={{ rotate: treatmentsOpen ? 180 : 0 }}>
                      <ChevronDown size={14} />
                    </motion.span>
                  </button>
                  <DropdownMenu items={link.dropdown} isOpen={treatmentsOpen} />
                </div>
              ) : (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`nav-link px-3 py-2 ${location.pathname === link.path ? 'text-primary after:w-full' : ''}`}
                >
                  {link.name}
                </Link>
              )
            )}
          </div>

          {/* CTA Button */}
          <div className="hidden lg:flex items-center gap-3">
            <a href="tel:+919075390753" className="flex items-center gap-2 text-primary font-bold text-sm hover:text-accent transition-colors">
              <Phone size={16} />
              90753 90753
            </a>
            <Link to="/appointment" className="btn-primary !py-3 !px-6 !text-sm">
              <Calendar size={16} />
              Book Appointment
            </Link>
          </div>

          {/* Mobile Toggle */}
          <div className="lg:hidden flex items-center gap-3">
            <a href="tel:+919075390753" className="p-2 bg-primary/10 text-primary rounded-xl">
              <Phone size={20} />
            </a>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-primary rounded-xl hover:bg-gray-100 transition-colors"
            >
              {isOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-t border-gray-100 overflow-hidden shadow-2xl"
          >
            <div className="px-4 pt-4 pb-6 space-y-1">
              {navLinks.map((link) =>
                link.dropdown ? (
                  <div key={link.name}>
                    <div className="px-4 py-3 font-bold text-gray-400 text-xs uppercase tracking-widest">
                      Treatments
                    </div>
                    {link.dropdown.map((item, i) => (
                      <Link
                        key={i}
                        to={item.path}
                        onClick={() => setIsOpen(false)}
                        className="block px-6 py-2.5 rounded-xl text-sm text-gray-600 font-semibold hover:bg-primary hover:text-white transition-all"
                      >
                        {item.name}
                      </Link>
                    ))}
                  </div>
                ) : (
                  <Link
                    key={link.name}
                    to={link.path}
                    onClick={() => setIsOpen(false)}
                    className={`block px-4 py-3 rounded-xl font-bold text-base ${
                      location.pathname === link.path
                        ? 'bg-primary text-white'
                        : 'text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    {link.name}
                  </Link>
                )
              )}
              <div className="pt-4">
                <Link to="/appointment" onClick={() => setIsOpen(false)} className="w-full btn-primary">
                  <Calendar size={20} />
                  Book Appointment
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
