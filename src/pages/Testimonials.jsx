import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Star, Quote, Heart, CheckCircle2, MessageCircle, Play, ArrowRight, TrendingUp } from 'lucide-react';

const testimonials = [
  {
    name: "Sanjay Das",
    condition: "Kidney Failure",
    summary: "Significant Creatinine Reduction",
    text: "I was highly concerned about my kidney health. After just 2 sessions with Dr. Joshi, I feel much better. The holistic approach and natural herbs have worked wonders for me. Highly recommend for any renal issues.",
    rating: 5,
    tag: "Renal"
  },
  {
    name: "Shaileja Patil",
    condition: "Spine & Joint",
    summary: "Mobility Restored without Surgery",
    text: "The Chronic pain in my spine was unbearable. Dr. Joshi's diagnosis and specific lifestyle changes along with Ayurvedic medicines provided significant relief that modern medicine couldn't achieve.",
    rating: 5,
    tag: "Pain"
  },
  {
    name: "Lakshman Sawant",
    condition: "Neurological",
    summary: "Immunity Boost & Vitality",
    text: "Suffering from chronic weakness and low energy for months. The immunity-boosting protocols here are incredible. I feel rejuvenated and active again. Authentic Ayurveda at its best.",
    rating: 5,
    tag: "Neurological"
  },
  {
    name: "Meera Nair",
    condition: "Full Detox",
    summary: "Panchakarma Transformation",
    text: "The Panchakarma experience was life-changing. The staff is professional, the environment is peaceful, and the detox process left me feeling light and energetic. Truly a holistic center.",
    rating: 5,
    tag: "Detox"
  },
  {
    name: "Rajesh Khanna",
    condition: "Hypertension",
    summary: "Natural BP Stabilization",
    text: "Managed my high blood pressure naturally without heavy chemical dependencies. Dr. Joshi's guidance on diet and yoga along with herbs is very effective.",
    rating: 5,
    tag: "Chronic"
  },
  {
    name: "Anita Desai",
    condition: "Skin Care",
    summary: "Psoriasis Control",
    text: "Cleared my long-standing eczema. The blood purification herbs and specialized oils worked perfectly. Very grateful to the entire team at Dr. Joshi's clinic.",
    rating: 5,
    tag: "Skin"
  }
];

const Testimonials = () => {
  const [filter, setFilter] = useState("All");
  const categories = ["All", "Renal", "Pain", "Neurological", "Detox", "Chronic"];

  const filtered = filter === "All" ? testimonials : testimonials.filter(t => t.tag === filter);

  return (
    <div className="pt-36 min-h-screen bg-soft pb-32 relative">
      {/* Dynamic Header */}
      <section className="bg-primary pt-32 pb-48 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/4 h-full bg-accent/10 -rotate-12 translate-x-1/2"></div>
        <div className="container-wide relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h4 className="text-accent font-black uppercase tracking-[0.4em] text-xs mb-8">Voices of Recovery</h4>
            <h1 className="text-6xl md:text-8xl font-black text-white mb-10 tracking-tighter leading-tight">Trusted By <br /> <span className="text-accent">Thousands</span> Worldwide</h1>
            <p className="text-2xl text-white/50 font-medium max-w-2xl mx-auto leading-relaxed">
              Discover why patients from 18 countries choose our holistic clinical methodologies.
            </p>
            
            <div className="mt-20 flex flex-wrap justify-center gap-10">
               <div className="flex items-center gap-4 group">
                  <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center text-accent group-hover:bg-white group-hover:text-primary transition-all">
                     <TrendingUp size={32} />
                  </div>
                  <div className="text-left font-display">
                     <p className="text-4xl font-black text-white leading-none mb-1">98%</p>
                     <p className="text-[10px] text-white/40 uppercase font-black tracking-widest">Success Rate</p>
                  </div>
               </div>
               <div className="flex items-center gap-4 group">
                  <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center text-accent group-hover:bg-white group-hover:text-primary transition-all">
                     <Heart fill="currentColor" size={32} />
                  </div>
                  <div className="text-left font-display">
                     <p className="text-4xl font-black text-white leading-none mb-1">5,000+</p>
                     <p className="text-[10px] text-white/40 uppercase font-black tracking-widest">Happy Patients</p>
                  </div>
               </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Grid Section */}
      <section className="container-wide -mt-24 relative z-20">
         {/* Filter Strip */}
         <div className="glass-card mb-16 !p-8 overflow-x-auto scrollbar-hide">
            <div className="flex gap-4 min-w-max">
               {categories.map(cat => (
                 <button
                    key={cat}
                    onClick={() => setFilter(cat)}
                    className={`px-8 py-3 rounded-2xl font-black text-xs uppercase tracking-widest transition-all duration-500 active:scale-95 ${
                      filter === cat ? 'bg-primary text-white shadow-xl' : 'bg-soft text-gray-500 hover:bg-gray-200'
                    }`}
                 >
                   {cat}
                 </button>
               ))}
            </div>
         </div>

         <motion.div 
            layout
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-10"
         >
           <AnimatePresence mode="popLayout">
           {filtered.map((item, idx) => (
             <motion.div
               key={item.name}
               layout
               initial={{ opacity: 0, scale: 0.9 }}
               animate={{ opacity: 1, scale: 1 }}
               exit={{ opacity: 0, scale: 0.8 }}
               transition={{ duration: 0.6 }}
               className="glass-card flex flex-col relative group hover:z-10"
             >
               <div className="absolute top-10 right-10 text-primary/5 group-hover:scale-110 transition-transform">
                  <Quote size={80} fill="currentColor" />
               </div>
               
               <div className="flex gap-1 text-amber-500 mb-8">
                 {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
               </div>

               <p className="text-[10px] font-black uppercase tracking-[0.3em] text-accent mb-3">{item.summary}</p>
               <p className="text-xl text-primary font-bold leading-relaxed mb-auto italic relative z-10 italic">
                 "{item.text}"
               </p>

               <div className="mt-12 flex items-center gap-5 border-t border-gray-100 pt-10">
                 <div className="w-16 h-16 bg-gradient-to-br from-primary to-primary-light rounded-2xl flex items-center justify-center text-white font-black text-2xl shadow-xl">
                   {item.name[0]}
                 </div>
                <div>
                  <h4 className="font-black text-primary text-xl leading-none mb-2">{item.name}</h4>
                  <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest">{item.condition}</p>
                </div>
              </div>

              <div className="absolute bottom-6 right-10 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                 <CheckCircle2 size={14} className="text-green-500" />
                 <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">Verified Case</span>
              </div>
             </motion.div>
           ))}
           </AnimatePresence>
         </motion.div>
      </section>

      {/* Video Testimonials Section */}
      <section className="section-padding bg-white mt-32">
         <div className="container-wide">
            <div className="flex justify-between items-end mb-16 gap-10">
               <div className="max-w-xl">
                  <h4 className="text-accent font-black uppercase tracking-[0.4em] text-xs mb-6">Visual Proof</h4>
                  <h2 className="text-5xl font-black text-primary leading-tight">Cinematic Success Stories</h2>
               </div>
               <a href="https://www.youtube.com/@dr.vyanketeshjoshi9848" target="_blank" rel="noopener noreferrer" className="btn-secondary !py-4 group">
                  Visit Channel <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
               </a>
            </div>

            <div className="grid md:grid-cols-2 gap-12">
               {[
                 { t: "Chronic Kidney Failure Recovery", du: "12:45", id: "1" },
                 { t: "Holistic Cancer Support Journey", du: "15:20", id: "2" }
               ].map(vid => (
                 <motion.div 
                   key={vid.id}
                   whileHover={{ y: -10 }}
                   className="relative group rounded-[3rem] overflow-hidden shadow-2xl aspect-video bg-gray-100"
                 >
                    <img 
                      src={`https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=2070&auto=format&fit=crop`} 
                      className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-110" 
                      alt="Thumbnail" 
                    />
                    <div className="absolute inset-0 bg-primary/40 flex items-center justify-center group-hover:bg-primary/50 transition-colors">
                       <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-2xl scale-90 group-hover:scale-100 transition-transform duration-500">
                          <Play fill="currentColor" size={32} className="text-primary ml-2" />
                       </div>
                    </div>
                    <div className="absolute bottom-10 left-10">
                       <span className="bg-accent text-white px-3 py-1 rounded-md text-[10px] font-black uppercase tracking-widest mb-4 inline-block">{vid.du} MIN</span>
                       <h3 className="text-2xl font-black text-white">{vid.t}</h3>
                    </div>
                 </motion.div>
               ))}
            </div>
         </div>
      </section>
    </div>
  );
};

export default Testimonials;

