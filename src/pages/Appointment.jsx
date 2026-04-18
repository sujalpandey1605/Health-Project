import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Calendar, Clock, User, Phone, MessageSquare, 
  CheckCircle, ArrowRight, Sparkles, MapPin,
  ShieldCheck, AlertCircle, Loader2, Mail
} from 'lucide-react';

const FadeIn = ({ children, delay = 0, x = 0, y = 30 }) => (
  <motion.div
    initial={{ opacity: 0, x, y }}
    whileInView={{ opacity: 1, x: 0, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.8, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
  >
    {children}
  </motion.div>
);

const Appointment = () => {
  const [formState, setFormState] = useState({
    name: '',
    phone: '',
    email: '',
    date: '',
    branch: '',
    service: '',
    message: ''
  });
  
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    // Simulate high-end processing
    setTimeout(() => {
      setLoading(false);
      setIsSubmitted(true);
    }, 2000);
  };

  const handleChange = (e) => {
    setFormState({ ...formState, [e.target.name]: e.target.value });
  };

  return (
    <div className="pt-36 min-h-screen bg-mesh pb-32 relative">
      <div className="container-wide py-20">
        <div className="grid lg:grid-cols-12 gap-20 items-stretch">
          
          {/* Information Column */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <FadeIn x={-30} y={0}>
              <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary/5 text-primary rounded-full text-xs font-black uppercase tracking-[0.2em] mb-8 border border-primary/10">
                <Calendar size={14} className="text-accent" />
                <span>Secure Clinical Booking</span>
              </div>
              <h1 className="text-5xl md:text-7xl font-black text-primary mb-10 leading-tight tracking-tighter">
                Start Your <br /> <span className="text-gradient">Recovery</span> Today.
              </h1>
              <p className="text-xl text-gray-500 mb-12 leading-relaxed font-medium">
                Our patient coordination team will verify your details and coordinate a specialized consultation window with our senior physicians.
              </p>

              <div className="space-y-10 mb-20 lg:mb-0">
                 {[
                   { icon: <Clock size={28} />, title: 'Flexible Windows', desc: 'Consultations available 9am - 8pm, Mon to Sat.', tag: 'Active' },
                   { icon: <Phone size={28} />, title: 'Direct Line', desc: '+91 90753 90753 for urgent coordination.', tag: 'Fast' },
                   { icon: <ShieldCheck size={28} />, title: 'Data Privacy', desc: 'Secure medical records management following HIPAA.', tag: 'Secure' }
                 ].map((item, i) => (
                   <div key={i} className="flex gap-8 group">
                      <div className="w-16 h-16 bg-white rounded-3xl shadow-xl flex items-center justify-center text-accent group-hover:bg-primary group-hover:text-white transition-all duration-500 shrink-0 border border-gray-50">
                         {item.icon}
                      </div>
                      <div>
                         <div className="flex items-center gap-3 mb-2">
                           <h4 className="font-black text-primary text-xl">{item.title}</h4>
                           <span className="text-[10px] font-black uppercase tracking-widest text-accent bg-accent/10 px-2 py-0.5 rounded-md">{item.tag}</span>
                         </div>
                         <p className="text-gray-500 font-medium">{item.desc}</p>
                      </div>
                   </div>
                 ))}
              </div>
            </FadeIn>
          </div>

          {/* Form Column */}
          <div className="lg:col-span-7">
            <FadeIn x={30} y={0} delay={0.2}>
              <div className="glass-card relative border-white/50 overflow-hidden">
                {/* Visual Accent */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-accent/10 rounded-bl-[10rem] -mr-12 -mt-12 pointer-events-none"></div>
                
                <h3 className="text-4xl font-black text-primary mb-12 relative z-10">Consultation Request</h3>
                
                <form onSubmit={handleSubmit} className="space-y-10 relative z-10">
                  <div className="grid md:grid-cols-2 gap-10">
                    <div className="space-y-4">
                      <label className="text-xs font-black text-primary uppercase tracking-[0.2em] ml-1">Patient Name</label>
                      <div className="relative group">
                        <User className="absolute left-5 top-1/2 -translate-y-1/2 text-primary/20 group-focus-within:text-accent transition-colors" size={18} />
                        <input 
                          required 
                          name="name" 
                          autoComplete="name"
                          onChange={handleChange}
                          className="w-full pl-14 pr-6 py-5 rounded-[1.5rem] bg-soft border-2 border-transparent focus:border-accent focus:bg-white focus:shadow-2xl focus:shadow-accent/5 outline-none transition-all font-bold text-primary placeholder:text-gray-300"
                          placeholder="Full Name" 
                        />
                      </div>
                    </div>
                    <div className="space-y-4">
                      <label className="text-xs font-black text-primary uppercase tracking-[0.2em] ml-1">Phone Number</label>
                      <div className="relative group">
                        <Phone className="absolute left-5 top-1/2 -translate-y-1/2 text-primary/20 group-focus-within:text-accent transition-colors" size={18} />
                        <input 
                          required 
                          type="tel"
                          name="phone"
                          autoComplete="tel"
                          onChange={handleChange}
                          className="w-full pl-14 pr-6 py-5 rounded-[1.5rem] bg-soft border-2 border-transparent focus:border-accent focus:bg-white focus:shadow-2xl focus:shadow-accent/5 outline-none transition-all font-bold text-primary placeholder:text-gray-300"
                          placeholder="+91 00000 00000" 
                        />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <label className="text-xs font-black text-primary uppercase tracking-[0.2em] ml-1">Email Address</label>
                    <div className="relative group">
                      <Mail className="absolute left-5 top-1/2 -translate-y-1/2 text-primary/20 group-focus-within:text-accent transition-colors" size={18} />
                      <input 
                        required 
                        type="email"
                        name="email"
                        autoComplete="email"
                        onChange={handleChange}
                        className="w-full pl-14 pr-6 py-5 rounded-[1.5rem] bg-soft border-2 border-transparent focus:border-accent focus:bg-white focus:shadow-2xl focus:shadow-accent/5 outline-none transition-all font-bold text-primary placeholder:text-gray-300"
                        placeholder="patient@example.com" 
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-10">
                    <div className="space-y-4">
                      <label className="text-xs font-black text-primary uppercase tracking-[0.2em] ml-1">Preferred Branch</label>
                      <div className="relative group">
                        <MapPin className="absolute left-5 top-1/2 -translate-y-1/2 text-primary/20 group-focus-within:text-accent transition-colors" size={18} />
                        <select 
                          required 
                          name="branch"
                          onChange={handleChange}
                          className="w-full pl-14 pr-6 py-5 rounded-[1.5rem] bg-soft border-2 border-transparent focus:border-accent focus:bg-white focus:shadow-2xl focus:shadow-accent/5 outline-none transition-all font-bold text-primary appearance-none"
                        >
                          <option value="">Select Location</option>
                          <option>Dadar (Main Branch)</option>
                          <option>Borivali Center</option>
                          <option>Thane Branch</option>
                          <option>Pune Center</option>
                          <option>Overseas / Online</option>
                        </select>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <label className="text-xs font-black text-primary uppercase tracking-[0.2em] ml-1">Requested Area</label>
                      <div className="relative group">
                        <Stethoscope className="absolute left-5 top-1/2 -translate-y-1/2 text-primary/20 group-focus-within:text-accent transition-colors" size={18} />
                        <select 
                          required 
                          name="service"
                          onChange={handleChange}
                          className="w-full pl-14 pr-6 py-5 rounded-[1.5rem] bg-soft border-2 border-transparent focus:border-accent focus:bg-white focus:shadow-2xl focus:shadow-accent/5 outline-none transition-all font-bold text-primary appearance-none text-sm md:text-base"
                        >
                          <option value="">Primary Concern</option>
                          <option>Kidney Care / CKD</option>
                          <option>Oncology / Cancer Support</option>
                          <option>Neurological / Parkinson's</option>
                          <option>Panchakarma Detox</option>
                          <option>Joints & Spine Relief</option>
                          <option>General Consultation</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <label className="text-xs font-black text-primary uppercase tracking-[0.2em] ml-1">Case Summary (Optional)</label>
                    <div className="relative group">
                      <MessageSquare className="absolute left-5 top-6 text-primary/20 group-focus-within:text-accent transition-colors" size={18} />
                      <textarea 
                        name="message"
                        onChange={handleChange}
                        rows="4" 
                        className="w-full pl-14 pr-6 py-6 rounded-[1.5rem] bg-soft border-2 border-transparent focus:border-accent focus:bg-white focus:shadow-2xl focus:shadow-accent/5 outline-none transition-all font-bold text-primary placeholder:text-gray-300"
                        placeholder="Briefly describe symptoms or medical history..."
                      ></textarea>
                    </div>
                  </div>

                  <button 
                    disabled={loading}
                    className="w-full btn-primary !py-6 group"
                  >
                    {loading ? (
                      <Loader2 className="w-8 h-8 animate-spin" />
                    ) : (
                      <>
                        <Sparkles size={20} className="group-hover:rotate-[30deg] transition-transform duration-500" />
                        Initialize Booking Protocol
                      </>
                    )}
                  </button>

                  <p className="text-center text-[10px] text-gray-400 font-bold uppercase tracking-widest leading-loose">
                    By submitting, you agree to our <u>Privacy Policy</u> and authorize our coordination team to contact you.
                  </p>
                </form>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isSubmitted && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-primary/60 backdrop-blur-xl flex items-center justify-center p-4"
          >
            <motion.div 
              initial={{ scale: 0.8, y: 40 }}
              animate={{ scale: 1, y: 0 }}
              className="bg-white rounded-[4rem] p-16 max-w-xl w-full text-center shadow-[0_50px_100px_rgba(0,0,0,0.5)] border border-primary/5"
            >
              <div className="w-24 h-24 bg-accent rounded-[2rem] flex items-center justify-center text-white mx-auto mb-10 shadow-2xl shadow-accent/40 animate-bounce">
                <CheckCircle size={48} />
              </div>
              <h2 className="text-5xl font-black text-primary mb-6 tracking-tight">Request Logged</h2>
              <p className="text-xl text-gray-500 mb-12 leading-relaxed font-medium">
                Thank you for your trust, <span className="text-accent font-bold uppercase text-sm tracking-widest">{formState.name}</span>. A clinical coordinator will reach you within **24 business hours**.
              </p>
              <button 
                onClick={() => setIsSubmitted(false)}
                className="w-full btn-primary !py-6 text-lg"
              >
                Close Gateway
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// Internal icon for select fields
const Stethoscope = ({ size, className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M4.8 2.3A.3.3 0 1 0 5 2a.3.3 0 0 0-.2.3Z"/><path d="M10 22v-2"/><path d="M7 10v4a5 5 0 0 0 10 0v-4"/><path d="M2 10V6a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v4"/><path d="M14.8 2.3a.3.3 0 1 0 .2-.3.3.3 0 0 0-.2.3Z"/><circle cx="12" cy="10" r="3"/></svg>
);

export default Appointment;

