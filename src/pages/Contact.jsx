import React from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Clock, Send, Facebook, Instagram, Youtube, Twitter, Linkedin, ChevronRight } from 'lucide-react';

const Contact = () => {
  const branches = [
    { name: "Dadar Main Branch", address: "Shop no. 19, Ground floor, Raoji Sojpal Building, Gokhale Rd, Near Kabutar khana, Dadar West, Mumbai, 400028" },
    { name: "Borivali Center", address: "Dr. Joshi's Healing Center, Borivali West, Mumbai" },
    { name: "Thane Branch", address: "Dr. Joshi's Holistic Clinic, Thane West, Maharashtra" },
    { name: "Nashik Center", address: "Dr. Joshi's Ayurveda, College Road, Nashik" },
    { name: "Pune Branch", address: "Dr. Joshi's Clinic, Deccan Gymkhana, Pune" }
  ];

  return (
    <div className="pt-36 min-h-screen relative">
      {/* Header */}
      <section className="bg-soft py-20 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <h1 className="text-4xl md:text-6xl font-bold text-primary mb-6">Contact Us</h1>
            <p className="text-xl text-gray-500 max-w-3xl mx-auto font-medium">
              We're here to help you start your healing journey. Reach out to any of our branches for professional Ayurvedic care.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-24 max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Contact Details Card */}
          <div className="lg:col-span-1 space-y-8">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-primary rounded-[2.5rem] p-10 text-white shadow-2xl relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-bl-full"></div>
              <h2 className="text-3xl font-bold mb-10">Get In Touch</h2>
              
              <div className="space-y-10">
                 <div className="flex gap-6 group">
                    <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center group-hover:bg-accent transition-colors shrink-0">
                       <Phone size={24} />
                    </div>
                    <div>
                        <p className="text-sm text-white/50 font-bold uppercase tracking-widest mb-1">Direct Call</p>
                        <p className="text-lg font-bold">90753 90753</p>
                    </div>
                 </div>

                 <div className="flex gap-6 group">
                    <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center group-hover:bg-accent transition-colors shrink-0">
                       <Mail size={24} />
                    </div>
                    <div>
                        <p className="text-sm text-white/50 font-bold uppercase tracking-widest mb-1">Email Us</p>
                        <p className="text-lg font-bold italic underline">contact@drjoshis.in</p>
                    </div>
                 </div>

                 <div className="flex gap-6 group">
                    <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center group-hover:bg-accent transition-colors shrink-0">
                       <Clock size={24} />
                    </div>
                    <div>
                        <p className="text-sm text-white/50 font-bold uppercase tracking-widest mb-1">Operation Hours</p>
                        <p className="text-lg font-bold">Mon - Sat: 9am - 8pm</p>
                    </div>
                 </div>
              </div>

              <div className="mt-16 pt-10 border-t border-white/10">
                 <p className="text-xs uppercase font-bold tracking-[0.3em] text-white/40 mb-6">Stay Connected</p>
                 <div className="flex gap-4">
                    {[Facebook, Instagram, Youtube, Twitter, Linkedin].map((Icon, i) => (
                      <a key={i} href="#" className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white hover:text-primary transition-all">
                        <Icon size={18} />
                      </a>
                    ))}
                 </div>
              </div>
            </motion.div>

            <motion.div 
               initial={{ opacity: 0, x: -30 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               transition={{ delay: 0.2 }}
               className="bg-soft p-10 rounded-[2.5rem] border border-gray-100"
            >
               <h3 className="text-2xl font-bold text-primary mb-6">Connect Overseas</h3>
               <p className="text-gray-500 leading-relaxed mb-6">
                 We provide online consultations for patients outside India. Our specialized logistics ensure organic Ayurvedic medicines reach you globally.
               </p>
               <a href="#" className="text-accent font-bold flex items-center gap-2 group hover:gap-4 transition-all uppercase text-xs tracking-widest">
                  Process Details <ChevronRight size={16} />
               </a>
            </motion.div>
          </div>

          {/* Contact form & Map */}
          <div className="lg:col-span-2 space-y-12">
             <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-white rounded-[2.5rem] p-10 shadow-xl border border-gray-100"
             >
                <h3 className="text-3xl font-bold text-primary mb-8">Send Us a Message</h3>
                <form className="grid md:grid-cols-2 gap-8">
                   <div className="space-y-4">
                      <label className="text-sm font-bold text-gray-600 block px-1">Full Name</label>
                      <input className="w-full bg-soft px-6 py-4 rounded-xl border border-transparent focus:border-accent focus:bg-white outline-none transition-all font-medium" placeholder="Your Name" />
                   </div>
                   <div className="space-y-4">
                      <label className="text-sm font-bold text-gray-600 block px-1">Email Address</label>
                      <input className="w-full bg-soft px-6 py-4 rounded-xl border border-transparent focus:border-accent focus:bg-white outline-none transition-all font-medium" placeholder="Email Address" />
                   </div>
                   <div className="space-y-4 md:col-span-2">
                      <label className="text-sm font-bold text-gray-600 block px-1">How can we help?</label>
                      <textarea rows="5" className="w-full bg-soft px-6 py-4 rounded-xl border border-transparent focus:border-accent focus:bg-white outline-none transition-all font-medium" placeholder="Describe your inquiry..."></textarea>
                   </div>
                   <div className="md:col-span-2">
                      <button className="btn-primary w-full py-5 group">
                         <Send size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                         Send Message
                      </button>
                   </div>
                </form>
             </motion.div>

             <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="grid md:grid-cols-2 gap-8"
             >
                {branches.map((branch, i) => (
                   <div key={i} className="bg-white p-8 rounded-3xl border border-gray-100 hover:border-accent/30 transition-all group">
                      <div className="w-12 h-12 bg-soft rounded-2xl flex items-center justify-center text-primary group-hover:bg-accent group-hover:text-white transition-colors mb-6 shadow-sm">
                         <MapPin size={24} />
                      </div>
                      <h4 className="text-xl font-bold text-primary mb-4">{branch.name}</h4>
                      <p className="text-sm text-gray-500 leading-relaxed font-medium">
                         {branch.address}
                      </p>
                      <a href="#" className="mt-6 inline-flex items-center gap-2 text-primary font-bold text-sm uppercase tracking-widest hover:gap-3 transition-all">
                        Directions <ChevronRight size={14} className="text-accent" />
                      </a>
                   </div>
                ))}
             </motion.div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="h-[500px] w-full bg-gray-200 mt-20 relative overflow-hidden grayscale hover:grayscale-0 transition-all duration-1000">
         <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3771.558316147455!2d72.83685327590835!3d19.017169453818318!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7ce0dff98f997%3A0xd87e946f750d83f9!2sDr%20Joshi&#39;s%20Holistic%20Multispecialty%20Clinic%20%7C%20Ayurvedic%20Doctor%20in%20Mumbai%20%7C%20Ayurvedic%20Treatment!5e0!3m2!1sen!2sin!4v1713374826543!5m2!1sen!2sin" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen="" 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
         ></iframe>
      </section>
    </div>
  );
};

export default Contact;

