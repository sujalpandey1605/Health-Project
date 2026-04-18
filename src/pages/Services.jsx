import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ShieldCheck, HeartPulse, Sparkles, Award, Users, 
  Droplets, Brain, Activity, Zap, Wind, Calendar,
  ArrowRight, Search, Filter, Stethoscope, ChevronRight 
} from 'lucide-react';
import { Link } from 'react-router-dom';

const categories = ["All", "Chronic Care", "Detoxification", "Vitality", "Pain Relief"];

const services = [
  {
    icon: <ShieldCheck size={40} />,
    title: "Kidney Failure Treatment",
    category: "Chronic Care",
    desc: "Specialized Protocols for Chronic Kidney Disease (CKD) Stage 3-5. We focus on natural restoration of GFR and reduction of Dialysis frequency using proven Vedic pharmacology.",
    benefits: ["Creatinine Reduction", "GFR Improvement", "Dialysis Support"],
    accent: "bg-blue-600"
  },
  {
    icon: <HeartPulse size={40} />,
    title: "Cancer / Oncology Support",
    category: "Chronic Care",
    desc: "Complementary Ayurvedic care to enhance immune response and mitigate side effects of chemotherapy. We use advanced Medhya and Rasayana herbs for cellular healing.",
    benefits: ["Immunity Boosting", "Palliative Care", "Detox Support"],
    accent: "bg-rose-600"
  },
  {
    icon: <Droplets size={40} />,
    title: "Classical Panchakarma",
    category: "Detoxification",
    desc: "The gold standard of detoxification. Our clinical Panchakarma includes Vamana, Virechana, and authentic Basti therapies tailored to your specific Prakriti (Body Type).",
    benefits: ["Cellular Detox", "Metabolic Reset", "Mind-Body Balance"],
    accent: "bg-teal-600"
  },
  {
    icon: <Brain size={40} />,
    title: "Neurological Restoration",
    category: "Vitality",
    desc: "Targeted treatments for Parkinson's, Alzheimer's, and cognitive decline. We focus on neuro-regeneration using specialized Shirodhara and Medhya Ghrita protocols.",
    benefits: ["Motor Control", "Memory Support", "Neural Repair"],
    accent: "bg-indigo-600"
  },
  {
    icon: <Activity size={40} />,
    title: "Diabetes / CKD Care",
    category: "Chronic Care",
    desc: "Managing blood sugar levels while specifically protecting the kidneys and eyes from diabetic damage. A preventive approach for early-stage Type 2 Diabetes.",
    benefits: ["Sugar Stabilization", "Organ Protection", "Metabolic Control"],
    accent: "bg-amber-600"
  },
  {
    icon: <Wind size={40} />,
    title: "Arthritis & Spine Care",
    category: "Pain Relief",
    desc: "Advanced non-surgical management of Rheumatoid Arthritis, Spondylitis, and Slip Disc issues using Janu Basti and localized medicated oils.",
    benefits: ["Inflammation Control", "Mobility Restore", "Pain Management"],
    accent: "bg-orange-600"
  },
  {
    icon: <Zap size={40} />,
    title: "Hypertension Control",
    category: "Chronic Care",
    desc: "Holistic blood pressure management focusing on arterial health, stress reduction, and reduction of long-term dependency on chemical beta-blockers.",
    benefits: ["Cardiac Support", "Vascular Health", "Stress Relief"],
    accent: "bg-red-600"
  },
  {
    icon: <Users size={40} />,
    title: "Infertility & Vitality",
    category: "Vitality",
    desc: "Natural solutions for male and female reproductive health. We address the root cause of PCOD, sperm quality, and hormonal imbalances through Vajikarana.",
    benefits: ["Vitality Boost", "Hormonal Balance", "Reproductive Health"],
    accent: "bg-purple-600"
  },
  {
    icon: <Award size={40} />,
    title: "Organic Pharmacology",
    category: "All",
    desc: "We provide 100% pure, lab-tested Ayurvedic medicines prepared in the clinic using hand-picked herbs following traditional Vedic Shastra.",
    benefits: ["No Heavy Metals", "High Absorption", "Chemical Free"],
    accent: "bg-emerald-600"
  }
];

const Services = () => {
  const [activeTab, setActiveTab] = useState("All");

  const filteredServices = activeTab === "All" 
    ? services 
    : services.filter(s => s.category === activeTab);

  return (
    <div className="pt-36 min-h-screen pb-32 relative">
      {/* Premium Header */}
      <section className="bg-primary pt-32 pb-48 relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20">
           <div className="absolute top-0 right-0 w-1/3 h-full bg-accent skew-x-12 translate-x-1/2"></div>
           <div className="absolute bottom-0 left-0 w-1/3 h-full bg-accent-light -skew-x-12 -translate-x-1/2"></div>
        </div>
        <div className="container-wide relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-4xl"
          >
            <h4 className="text-accent font-black uppercase tracking-[0.4em] text-xs mb-8">Clinical Services Directory</h4>
            <h1 className="text-6xl md:text-8xl font-black text-white mb-10 tracking-tighter leading-tight">
              Evidence-Based <br /> <span className="text-accent">Holistic</span> Care
            </h1>
            <p className="text-2xl text-white/60 font-medium leading-relaxed max-w-2xl">
              Precision Ayurvedic treatments for the most challenging health conditions of the 21st century.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter & Grid Section */}
      <section className="container-wide -mt-24 relative z-20">
        <div className="glass-card mb-20 !p-8 flex flex-col md:flex-row justify-between items-center gap-8">
           <div className="flex flex-wrap gap-4 justify-center md:justify-start">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveTab(cat)}
                  className={`px-8 py-3.5 rounded-2xl font-black uppercase tracking-widest text-xs transition-all duration-500 active:scale-95 ${
                    activeTab === cat 
                    ? 'bg-primary text-white shadow-xl shadow-primary/20 translate-y-[-4px]' 
                    : 'bg-soft text-gray-500 hover:bg-gray-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
           </div>
           <div className="flex items-center gap-3 text-primary/40 font-black uppercase tracking-widest text-[10px]">
              <Filter size={14} /> Showing {filteredServices.length} Treatments
           </div>
        </div>

        <motion.div 
          layout
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-10"
        >
          <AnimatePresence mode="popLayout">
            {filteredServices.map((service, idx) => (
              <motion.div
                key={service.title}
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.6, delay: idx * 0.05 }}
                className="group bg-white rounded-[3rem] p-10 shadow-2xl border border-gray-100 flex flex-col hover:-translate-y-3 transition-all duration-700 hover:shadow-primary/10"
              >
                <div className={`${service.accent} w-20 h-20 rounded-[2rem] flex items-center justify-center text-white mb-10 shadow-xl group-hover:scale-110 group-hover:rotate-6 transition-all duration-500`}>
                  {service.icon}
                </div>
                
                <div className="flex-grow">
                  <div className="flex items-center gap-3 mb-4">
                     <span className="text-[10px] font-black uppercase tracking-[0.2em] text-accent py-1 px-3 bg-accent/10 rounded-full">
                       {service.category}
                     </span>
                  </div>
                  <h3 className="text-3xl font-black text-primary mb-6 leading-tight group-hover:text-accent transition-colors">{service.title}</h3>
                  <p className="text-gray-500 leading-[1.8] font-medium mb-10">
                    {service.desc}
                  </p>
                  
                  <div className="space-y-4 mb-12">
                     {service.benefits.map(benefit => (
                       <div key={benefit} className="flex items-center gap-3">
                          <div className="w-5 h-5 bg-accent/10 rounded-full flex items-center justify-center text-accent">
                             <ChevronRight size={12} strokeWidth={4} />
                          </div>
                          <span className="text-sm font-bold text-gray-600 tracking-tight">{benefit}</span>
                       </div>
                     ))}
                  </div>
                </div>

                <Link 
                  to="/appointment" 
                  className="mt-auto w-full py-5 border-2 border-primary/5 rounded-2xl flex items-center justify-center gap-3 font-black uppercase tracking-widest text-xs text-primary transition-all hover:bg-primary hover:text-white hover:border-primary active:scale-95"
                >
                  Consultation Request <Stethoscope size={18} />
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* Advanced Call to Action */}
      <section className="container-wide mt-32">
        <div className="bg-mesh border border-white shadow-2xl rounded-[4rem] p-16 md:p-24 flex flex-col md:flex-row items-center justify-between gap-12 relative overflow-hidden">
           <div className="absolute inset-0 bg-accent/5 pointer-events-none"></div>
           <div className="max-w-2xl relative z-10">
              <h2 className="text-4xl md:text-6xl font-black text-primary mb-8 leading-tight">Need a Comprehensive <br /> <span className="text-accent underline decoration-8 decoration-accent/10 underline-offset-8">Bio-Assessment?</span></h2>
              <p className="text-xl text-gray-500 font-medium leading-[1.8]">
                Our doctors provide deep 90-minute evaluations using Nadi Pariksha (Pulse Diagnosis) and modern clinical analysis.
              </p>
           </div>
           <motion.div 
             whileHover={{ scale: 1.05 }}
             className="relative z-10 shrink-0"
           >
              <Link to="/appointment" className="btn-primary !px-16 !py-8 text-xl">
                 Book Full Evaluation <ArrowRight size={24} />
              </Link>
           </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Services;

