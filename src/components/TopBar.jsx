import React from 'react';
import { Phone, Mail, Clock, Facebook, Instagram, Youtube, Twitter, Linkedin } from 'lucide-react';

const TopBar = () => (
  <div className="bg-primary text-white text-xs font-semibold hidden md:block border-b border-white/10 relative z-50">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-10">
      {/* Left: Timings */}
      <div className="flex items-center gap-6">
        <a href="tel:+919075390753" className="flex items-center gap-1.5 hover:text-accent transition-colors">
          <Phone size={12} />
          <span>+91-90753 90753</span>
        </a>
        <a href="mailto:contact@drjoshis.in" className="flex items-center gap-1.5 hover:text-accent transition-colors">
          <Mail size={12} />
          <span>contact@drjoshis.in</span>
        </a>
        <div className="flex items-center gap-1.5 text-white/60">
          <Clock size={12} />
          <span>9am – 8pm, Monday – Saturday</span>
        </div>
      </div>
      {/* Right: Social Icons */}
      <div className="flex items-center gap-3">
        {[
          { Icon: Facebook, href: 'https://www.facebook.com/drjoshiclinic' },
          { Icon: Instagram, href: 'https://www.instagram.com/drjoshisclinic/' },
          { Icon: Youtube, href: 'https://www.youtube.com/@dr.vyanketeshjoshi9848' },
          { Icon: Twitter, href: 'http://twitter.com/drjoshisclinic' },
          { Icon: Linkedin, href: 'http://linkedin.com/company/dr-joshi-s-holistic-multispecialty-clinic' },
        ].map(({ Icon, href }, i) => (
          <a key={i} href={href} target="_blank" rel="noopener noreferrer"
            className="w-6 h-6 bg-white/10 rounded flex items-center justify-center hover:bg-accent transition-all">
            <Icon size={12} />
          </a>
        ))}
      </div>
    </div>
  </div>
);

export default TopBar;
