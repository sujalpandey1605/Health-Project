import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Facebook, Instagram, Youtube, Linkedin, Twitter } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-white pt-20 pb-10 relative overflow-hidden">
      {/* Decorative BG */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-[120px] translate-x-1/3 -translate-y-1/3 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/3 rounded-full blur-[80px] -translate-x-1/2 translate-y-1/2 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

          {/* Brand Info */}
          <div className="space-y-6 lg:col-span-1">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-primary font-black text-2xl shadow-lg">J</div>
              <div className="flex flex-col">
                <span className="font-black text-xl tracking-tight text-white leading-none">Dr. Joshi's</span>
                <span className="text-[10px] uppercase tracking-[0.18em] text-accent font-bold leading-none mt-1">Holistic Multispecialty</span>
              </div>
            </Link>
            <p className="text-gray-300 leading-relaxed text-sm">
              Experience the power of Ayurvedic treatment in Mumbai based on your medical condition. We treat and nourish our bodies holistically while causing no side effects.
            </p>
            <div className="flex gap-3">
              {[
                { Icon: Facebook, href: 'https://www.facebook.com/drjoshiclinic' },
                { Icon: Instagram, href: 'https://www.instagram.com/drjoshisclinic/' },
                { Icon: Youtube, href: 'https://www.youtube.com/@dr.vyanketeshjoshi9848' },
                { Icon: Twitter, href: 'http://twitter.com/drjoshisclinic' },
                { Icon: Linkedin, href: 'http://linkedin.com/company/dr-joshi-s-holistic-multispecialty-clinic' },
              ].map(({ Icon, href }, i) => (
                <a key={i} href={href} target="_blank" rel="noopener noreferrer"
                  className="w-9 h-9 bg-white/10 rounded-xl flex items-center justify-center hover:bg-accent hover:scale-110 transition-all duration-300">
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-black uppercase tracking-[0.2em] mb-8 relative after:content-[''] after:absolute after:-bottom-3 after:left-0 after:w-10 after:h-0.5 after:bg-accent">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {[
                { label: 'Home', path: '/' },
                { label: 'About Us', path: '/about' },
                { label: 'Services', path: '/services' },
                { label: 'Testimonials', path: '/testimonials' },
                { label: 'FAQ', path: '/faq' },
                { label: 'Contact Us', path: '/contact' },
                { label: 'Blog', href: 'https://drjoshis.in/blogs/', external: true },
                { label: 'Franchise Partner', href: 'https://drjoshis.in/franchise-partner/', external: true },
              ].map((item) => (
                <li key={item.label}>
                  {item.external ? (
                    <a href={item.href} target="_blank" rel="noopener noreferrer"
                      className="text-gray-300 hover:text-white hover:translate-x-2 transition-all flex items-center gap-2 text-sm font-medium">
                      <span className="w-1.5 h-1.5 bg-accent rounded-full shrink-0" />
                      {item.label}
                    </a>
                  ) : (
                    <Link to={item.path}
                      className="text-gray-300 hover:text-white hover:translate-x-2 transition-all flex items-center gap-2 text-sm font-medium">
                      <span className="w-1.5 h-1.5 bg-accent rounded-full shrink-0" />
                      {item.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Branches */}
          <div>
            <h4 className="text-sm font-black uppercase tracking-[0.2em] mb-8 relative after:content-[''] after:absolute after:-bottom-3 after:left-0 after:w-10 after:h-0.5 after:bg-accent">
              Our Branches
            </h4>
            <ul className="space-y-3">
              {[
                { label: 'Borivali', href: 'https://drjoshis.in/services/ayurvedic-healing-center-in-borivali/' },
                { label: 'Dadar (Main Branch)', href: 'https://drjoshis.in/services/ayurvedic-healing-center-in-dadar/' },
                { label: 'Thane', href: 'https://drjoshis.in/services/ayurvedic-healing-center-in-thane/' },
                { label: 'Nashik', href: 'https://drjoshis.in/services/ayurvedic-healing-center-in-nashik/' },
                { label: 'Pune', href: 'https://drjoshis.in/services/ayurvedic-healing-center-in-pune/' },
              ].map((branch) => (
                <li key={branch.label}>
                  <a href={branch.href} target="_blank" rel="noopener noreferrer"
                    className="text-gray-300 hover:text-white transition-all flex items-center gap-2 text-sm font-medium">
                    <span className="w-1.5 h-1.5 bg-accent rounded-full shrink-0" />
                    Dr. Joshi's {branch.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-sm font-black uppercase tracking-[0.2em] mb-8 relative after:content-[''] after:absolute after:-bottom-3 after:left-0 after:w-10 after:h-0.5 after:bg-accent">
              Contact Details
            </h4>
            <div className="space-y-5">
              <a href="tel:9075390753" className="flex items-start gap-4 group">
                <div className="w-9 h-9 bg-white/10 rounded-xl flex items-center justify-center group-hover:bg-accent transition-all shrink-0">
                  <Phone size={16} />
                </div>
                <div>
                  <p className="text-[10px] text-gray-400 uppercase tracking-widest font-bold">Phone</p>
                  <p className="font-bold text-sm">+91 90753 90753</p>
                </div>
              </a>
              <a href="mailto:contact@drjoshis.in" className="flex items-start gap-4 group">
                <div className="w-9 h-9 bg-white/10 rounded-xl flex items-center justify-center group-hover:bg-accent transition-all shrink-0">
                  <Mail size={16} />
                </div>
                <div>
                  <p className="text-[10px] text-gray-400 uppercase tracking-widest font-bold">Email</p>
                  <p className="font-bold text-sm">contact@drjoshis.in</p>
                </div>
              </a>
              <a
                href="https://www.google.com/maps?q=Shop+no.+19,+Ground+floor,+Raoji+Sojpal+Building,+Gokhale+Rd,+Near+Kabutar+khana,+Dadar+West,+Mumbai,+Maharashtra+400028"
                target="_blank" rel="noopener noreferrer"
                className="flex items-start gap-4 group"
              >
                <div className="w-9 h-9 bg-white/10 rounded-xl flex items-center justify-center group-hover:bg-accent transition-all shrink-0 mt-0.5">
                  <MapPin size={16} />
                </div>
                <div>
                  <p className="text-[10px] text-gray-400 uppercase tracking-widest font-bold">Main Branch</p>
                  <p className="text-sm text-gray-300 leading-relaxed">Shop no. 19, Ground floor, Raoji Sojpal Building, Gokhale Rd, Near Kabutar khana, Dadar West, Mumbai, 400028</p>
                </div>
              </a>
            </div>
          </div>
        </div>

        {/* Divider & Copyright */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
          <p>© {currentYear} DR JOSHI'S HOLISTIC MULTI SPECIALTY CLINIC. All rights reserved.</p>
          <div className="flex gap-6 text-xs font-bold uppercase tracking-widest">
            <a href="https://drjoshis.in/franchise-partner/" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">Franchise Partner</a>
            <Link to="/contact" className="hover:text-accent transition-colors">Contact</Link>
            <Link to="/faq" className="hover:text-accent transition-colors">FAQ</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
