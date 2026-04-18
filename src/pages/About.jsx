import React from 'react';
import { motion } from 'framer-motion';
import { 
  Award, Target, Eye, Calendar, Sparkles, 
  Heart, Users, MapPin, CheckCircle2, Star,
  ShieldCheck, Quote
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

const About = () => {
  const achievements = [
    { label: 'Patient Recoveries', value: '12k+' },
    { label: 'Clinical Expertise', value: '15+ Yrs' },
    { label: 'Awards Won', value: '24+' },
    { label: 'Global Reach', value: '18 Countries' }
  ];

  return (
    <div className="pt-36 min-h-screen bg-soft pb-20 relative">
      {/* Dynamic Header */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden bg-primary">
        <div className="absolute inset-0 z-0 scale-110">
           <img 
            src="https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=2070&auto=format&fit=crop" 
            className="w-full h-full object-cover opacity-20" 
            alt="Clinic Background" 
           />
           <div className="absolute inset-0 bg-gradient-to-b from-primary/50 via-primary to-primary"></div>
        </div>
        <div className="container-wide relative z-10 text-center">
          <FadeIn>
            <h4 className="text-accent font-black uppercase tracking-[0.4em] text-sm mb-6">Our Legacy</h4>
            <h1 className="text-6xl md:text-8xl font-black text-white mb-8 tracking-tighter">Defining Modern <br /> <span className="text-accent">Ayurvedic</span> Care</h1>
            <p className="text-xl text-white/60 max-w-3xl mx-auto font-medium leading-relaxed">
              Dr. Vyankatesh Joshi has spent over a decade perfecting natural protocols for conditions once deemed incurable.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Main Profile Section */}
      <section className="container-wide -mt-32 relative z-20">
        <div className="grid lg:grid-cols-12 gap-16">
          {/* Sticky Sidebar Profile */}
          <div className="lg:col-span-5 h-fit lg:sticky lg:top-32">
            <FadeIn y={0} x={-50}>
              <div className="relative rounded-[3rem] overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.3)] border-[16px] border-white bg-white group">
                <img 
                  src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=1964&auto=format&fit=crop" 
                  alt="Dr. Vyankatesh Joshi" 
                  className="w-full aspect-[4/5] object-cover transition-transform duration-1000 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary via-transparent to-transparent opacity-40"></div>
                
                {/* Float Badge */}
                <div className="absolute bottom-10 left-10 right-10 glass-card !p-8 border-white/30 text-white backdrop-blur-md">
                   <div className="flex items-center gap-4">
                      <div className="w-14 h-14 bg-accent rounded-2xl flex items-center justify-center shadow-xl">
                         <Award size={32} />
                      </div>
                      <div>
                         <h4 className="text-2xl font-black text-primary">Dr. V. Joshi</h4>
                         <p className="text-xs font-black uppercase tracking-widest text-primary/60">Lead Consultant & Founder</p>
                      </div>
                   </div>
                </div>
              </div>

              {/* Achievements Grid */}
              <div className="grid grid-cols-2 gap-4 mt-8">
                {achievements.map((item, i) => (
                  <div key={i} className="bg-white p-6 rounded-3xl shadow-xl flex flex-col items-center justify-center text-center border border-gray-100">
                    <p className="text-4xl font-black text-primary mb-1">{item.value}</p>
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{item.label}</p>
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>

          {/* Content Area */}
          <div className="lg:col-span-7 pt-12 lg:pt-32">
            <FadeIn y={20} x={0}>
              <h2 className="text-5xl font-black text-primary mb-10 leading-tight">A Life Dedicated to <br /> <span className="text-accent underline underline-offset-8 decoration-8 decoration-accent/10">Holistic Recovery</span></h2>
              <div className="space-y-8 text-lg text-gray-500 font-medium leading-[2]">
                <p>
                  Welcome to Dr. Joshi's Holistic Multispeciality Clinic. Our journey began with a single mission: to provide authentic, evidence-based Ayurvedic care that addresses the source of human suffering rather than just masking the symptoms.
                </p>
                <div className="bg-white p-10 rounded-[2.5rem] border-l-[8px] border-accent shadow-xl my-16 relative">
                   <Quote className="absolute top-6 right-8 text-accent/10 w-24 h-24" />
                   <p className="text-2xl font-bold text-primary italic leading-relaxed relative z-10">
                     "The best part about Ayurveda is that it treats and nourishes our bodies holistically while causing no long-term side effects."
                   </p>
                   <p className="mt-6 text-sm font-black text-accent uppercase tracking-[0.3em]">— Dr. Vyankatesh Joshi</p>
                </div>
                <p>
                  Over the past 15 years, we have specialized in the most challenging health frontiers—Chronic Kidney Disease (CKD), Oncology support, and complex Neurological conditions. By integrating ancient Vedic methodology with a modern clinical approach, we have restored thousands of lives globally.
                </p>
              </div>

              {/* Vision & Mission Cards */}
              <div className="grid md:grid-cols-2 gap-8 mt-20">
                <div className="p-10 rounded-[2.5rem] bg-primary text-white shadow-2xl relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-bl-full group-hover:scale-110 transition-transform"></div>
                  <Target size={48} className="text-accent mb-8" />
                  <h3 className="text-2xl font-black mb-4 tracking-tight">Our Vision</h3>
                  <p className="text-white/70 leading-relaxed font-medium">To lead the global paradigm shift towards natural, preventive, and curative holistic healthcare.</p>
                </div>
                <div className="p-10 rounded-[2.5rem] bg-white text-primary border border-gray-100 shadow-2xl relative overflow-hidden group">
                   <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-bl-full group-hover:scale-110 transition-transform"></div>
                   <Eye size={48} className="text-accent mb-8" />
                   <h3 className="text-2xl font-black mb-4 tracking-tight">Our Mission</h3>
                   <p className="text-gray-500 leading-relaxed font-medium">To provide the highest standard of personalized Ayurvedic medicine through rigorous research and compassion.</p>
                </div>
              </div>

              {/* Timeline Re-imagined */}
              <div className="mt-32">
                 <h3 className="text-3xl font-black text-primary mb-16 underline decoration-accent/20 decoration-8 underline-offset-8">The Journey of Excellence</h3>
                 <div className="space-y-12">
                   {[
                     { y: '2009', t: 'The Vision Born', d: 'Clinic established in Mumbai with a focus on surgical Ayurveda and chronic care.' },
                     { y: '2014', t: 'CKD Specialization', d: 'Launched the dedicated Renal Recovery wing focusing on reducing dialysis frequency.' },
                     { y: '2019', t: 'Global Outreach', d: 'Established our online consultation framework reaching patients in 18 countries.' },
                     { y: '2024', t: 'Platinum Standard', d: 'Integrating advanced diagnostic tracking with 100% organic Vedic pharmacology.' }
                   ].map((item, i) => (
                     <div key={i} className="flex gap-10 group">
                        <div className="flex flex-col items-center">
                           <div className="w-16 h-16 rounded-2xl bg-white shadow-lg flex items-center justify-center text-primary font-black text-xl group-hover:bg-primary group-hover:text-white transition-all">
                              {item.y}
                           </div>
                           <div className="w-1 flex-grow bg-accent/10 mt-4 h-full rounded-full"></div>
                        </div>
                        <div className="pb-12">
                           <h4 className="text-2xl font-black text-primary mb-3">{item.t}</h4>
                           <p className="text-lg text-gray-500 font-medium leading-relaxed max-w-xl">{item.d}</p>
                        </div>
                     </div>
                   ))}
                 </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Trust & Certifications */}
      <section className="section-padding container-wide mt-20">
         <div className="glass-card flex flex-col items-center text-center !p-16">
            <h4 className="text-accent font-black uppercase tracking-[0.4em] text-xs mb-8">Credibility & Trust</h4>
            <h2 className="text-4xl md:text-5xl font-black text-primary mb-12">Certified & Authorized Excellence</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-12 w-full opacity-60">
               {[
                 { i: <ShieldCheck size={40} />, t: 'Ayush Certified' },
                 { i: <Award size={40} />, t: 'GMP Standard' },
                 { i: <CheckCircle2 size={40} />, t: 'NABL Tested' },
                 { i: <Users size={40} />, t: 'ISO 9001:2015' }
               ].map((cert, j) => (
                 <div key={j} className="flex flex-col items-center gap-4 group hover:opacity-100 transition-opacity">
                    <div className="text-primary group-hover:text-accent transition-colors">{cert.i}</div>
                    <p className="font-black text-primary text-sm uppercase tracking-widest">{cert.t}</p>
                 </div>
               ))}
            </div>
         </div>
      </section>
    </div>
  );
};

export default About;

