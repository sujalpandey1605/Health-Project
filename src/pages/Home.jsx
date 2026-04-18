import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  ChevronRight, ShieldCheck, HeartPulse, Sparkles, Award,
  Users, ArrowRight, Play, Calendar, Star, MousePointer2,
  CheckCircle2, Phone, BookOpen, TrendingUp, Globe, MessageCircle
} from 'lucide-react';

const FadeIn = ({ children, delay = 0, direction = 'up' }) => (
  <motion.div
    initial={{
      opacity: 0,
      y: direction === 'up' ? 40 : direction === 'down' ? -40 : 0,
      x: direction === 'left' ? 40 : direction === 'right' ? -40 : 0
    }}
    whileInView={{ opacity: 1, y: 0, x: 0 }}
    viewport={{ once: true, margin: '-80px' }}
    transition={{ duration: 0.8, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
  >
    {children}
  </motion.div>
);

const StatCard = ({ value, label, icon }) => (
  <motion.div
    whileHover={{ y: -6, scale: 1.02 }}
    className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-3xl p-8 text-center flex flex-col items-center gap-2"
  >
    <div className="text-accent mb-1">{icon}</div>
    <p className="text-4xl md:text-5xl font-black text-white leading-none">{value}</p>
    <p className="text-[11px] font-black uppercase tracking-[0.2em] text-white/50">{label}</p>
  </motion.div>
);

const expertise = [
  { title: 'Kidney Failure & CKD', color: 'bg-blue-600', shadowColor: 'shadow-blue-600/30', icon: <ShieldCheck size={32} />, desc: 'Specialized management for CKD Stage 3, 4 & 5 to reduce Creatinine levels naturally. Dialysis avoidance & GFR restoration.' },
  { title: 'Cancer / Oncology Support', color: 'bg-rose-600', shadowColor: 'shadow-rose-600/30', icon: <HeartPulse size={32} />, desc: 'Holistic healing protocols to improve immunity and manage side effects of chemo/radiation. All cancer types treated.' },
  { title: 'Classical Panchakarma', color: 'bg-teal-600', shadowColor: 'shadow-teal-600/30', icon: <Sparkles size={32} />, desc: 'Deep cellular detoxification through traditional Vamana, Virechana and Basti therapies customized to your Prakriti.' },
  { title: 'Neurological Restoration', color: 'bg-indigo-600', shadowColor: 'shadow-indigo-600/30', icon: <MousePointer2 size={32} />, desc: "Natural solutions for Parkinson's, Alzheimer's, cognitive decline via Shirodhara & Medhya Ghrita protocols." },
  { title: 'Infertility & Vitality', color: 'bg-purple-600', shadowColor: 'shadow-purple-600/30', icon: <Users size={32} />, desc: 'Ayurvedic vitality treatments for PCOD, sperm quality, hormonal balance and reproductive health via Vajikarana.' },
  { title: 'Joint & Spine Care', color: 'bg-orange-600', shadowColor: 'shadow-orange-600/30', icon: <Award size={32} />, desc: 'Advanced non-surgical relief for Arthritis, Spondylitis and Slip Disc using Janu Basti and localized medicated oils.' },
];

const testimonials = [
  { name: 'Sanjay Das', condition: 'Kidney | 02 Sessions', text: 'I was highly concerned about my kidney health. After just 2 sessions with Dr. Joshi, I feel much better. The holistic approach and natural herbs have worked wonders for me. Highly recommend for any renal issues.', tag: 'Kidney' },
  { name: 'Shaileja Patil', condition: 'Joint & Spine | 02 Sessions', text: 'The chronic pain in my spine was unbearable. Dr. Joshi\'s diagnosis and lifestyle changes along with Ayurvedic medicines provided significant relief that modern medicine couldn\'t achieve.', tag: 'Spine' },
  { name: 'Lakshman Sawant', condition: 'Weakness | 02 Sessions', text: 'Suffering from chronic weakness and low energy for months. The immunity-boosting protocols here are incredible. I feel rejuvenated and active again. Authentic Ayurveda at its best.', tag: 'Vitality' },
];

const faqs = [
  { q: 'What is the basic component of your treatment?', a: 'Our treatment uses 100% natural organic herbs and remedies, free from harmful chemicals and side effects, following traditional Vedic pharmacology.' },
  { q: 'Does your Ayurvedic center treat cancer?', a: 'Yes. We specialize in Ayurvedic oncology support for all types and stages of cancer, helping patients improve immunity, quality of life, and achieve remission.' },
  { q: 'Why is Ayurvedic treatment important?', a: 'Ayurveda treats the root cause of disease — not just symptoms. It nourishes the body holistically while causing no long-term side effects, with proven results over 5,000 years.' },
  { q: 'What are the advantages over conventional medicine?', a: 'Ayurveda treats root causes instead of masking symptoms, has zero chemical side effects, reduces medication dependency, and provides comprehensive whole-body healing.' },
  { q: 'Is treatment difficult to undergo?', a: 'Not at all. Our treatments are designed for comfort. Panchakarma sessions are deeply relaxing, and our medicines are easy to take. We also offer online consultations for overseas patients.' },
];

const blogs = [
  { title: 'Top Natural Remedies for Chronic Kidney Disease (CKD)', url: 'https://drjoshis.in/top-natural-remedies-for-chronic-kidney-diseaseckd-ayurvedic-kidney-treatment/', cat: 'Kidney' },
  { title: 'Ayurvedic Cure after Kidney Stone Surgery: Tips for Recovery', url: 'https://drjoshis.in/ayurvedic-cure-after-kidney-stone-surgery-tips-for-recovery-and-prevention/', cat: 'Kidney' },
  { title: 'Top Myths About Ayurvedic Cancer Treatment', url: 'https://drjoshis.in/top-myths-about-ayurvedic-cancer-treatment/', cat: 'Cancer' },
  { title: '5 Ayurvedic Herbs for Treating and Preventing Cancer', url: 'https://drjoshis.in/5-ayurvedic-herbs-for-treating-and-preventing-cancer/', cat: 'Cancer' },
  { title: 'Is Ayurvedic Kidney Treatment Safe and Effective?', url: 'https://drjoshis.in/is-ayurvedic-kidney-treatment-safe-and-effective/', cat: 'Kidney' },
  { title: 'Hypertension (High Blood Pressure): Yet Another Silent Killer', url: 'https://drjoshis.in/hypertension-high-blood-pressure-yet-another-silent-killer/', cat: 'Health' },
];

const catColors = { Kidney: 'bg-blue-100 text-blue-700', Cancer: 'bg-rose-100 text-rose-700', Health: 'bg-teal-100 text-teal-700' };

const Home = () => {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '28%']);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const springY = useSpring(y, { stiffness: 100, damping: 30 });

  return (
    <div className="bg-mesh min-h-screen relative">

      {/* ─── HERO ─── */}
      <section ref={heroRef} className="relative min-h-screen flex items-center pt-28 overflow-hidden">
        <div className="container-wide grid lg:grid-cols-2 gap-16 items-center relative z-10">
          <motion.div style={{ opacity }}>
            <FadeIn direction="right">
              <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-accent/10 text-accent rounded-full text-xs font-black uppercase tracking-[0.2em] mb-8 border border-accent/20">
                <Sparkles size={14} className="animate-pulse" />
                <span>Excellence in Ayurveda Since 2009</span>
              </div>
              <h1 className="text-5xl lg:text-7xl font-black text-primary leading-[1.05] mb-8 tracking-tighter">
                Heal Naturally with <span className="text-gradient">Ayurvedic</span> Treatments
              </h1>
              <p className="text-xl text-gray-500 mb-12 leading-relaxed max-w-xl font-medium">
                The best part about Ayurveda is that it treats and nourishes our bodies holistically while causing <span className="text-primary font-bold">no side effects</span>. Experience world-class care with <span className="text-primary font-bold">Dr. Vyankatesh Joshi</span>.
              </p>

              <div className="flex flex-col sm:flex-row gap-5 mb-14">
                <Link to="/appointment" className="btn-primary group">
                  <span className="relative z-10 flex items-center gap-3">
                    Book Appointment <Calendar size={20} className="group-hover:rotate-12 transition-transform" />
                  </span>
                </Link>
                <Link to="/services" className="btn-secondary group">
                  View Treatments <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>

              {/* Trust Badges */}
              <div className="flex flex-wrap items-center gap-8">
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4].map((i) => (
                    <motion.div key={i} whileHover={{ y: -5, zIndex: 10 }} className="w-12 h-12 rounded-2xl border-4 border-white bg-gray-200 overflow-hidden shadow-lg cursor-pointer">
                      <img src={`https://i.pravatar.cc/150?u=${i + 50}`} alt="Patient" />
                    </motion.div>
                  ))}
                </div>
                <div>
                  <div className="flex gap-1 text-amber-500 mb-1">
                    {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
                  </div>
                  <p className="text-sm font-black text-primary">Trusted by 12,000+ Patients</p>
                  <p className="text-xs text-gray-400 font-medium">Patients from 18 Countries</p>
                </div>
                <div className="flex gap-4">
                  {[{ label: 'Ayush', sub: 'Certified' }, { label: 'GMP', sub: 'Standard' }, { label: 'ISO', sub: '9001:2015' }].map((b) => (
                    <div key={b.label} className="text-center">
                      <p className="font-black text-primary text-sm">{b.label}</p>
                      <p className="text-[9px] text-gray-400 uppercase tracking-widest font-bold">{b.sub}</p>
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>
          </motion.div>

          {/* Hero Image */}
          <motion.div className="relative lg:h-[780px] flex items-center justify-center" style={{ y: springY, scale }}>
            <FadeIn direction="left" delay={0.2}>
              <div className="relative z-10 w-full max-w-[480px] aspect-[4/5] rounded-[4rem] overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.25)] border-[12px] border-white group">
                <img
                  src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=2040&auto=format&fit=crop"
                  alt="Ayurvedic Wellness"
                  className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-transparent to-transparent opacity-60" />
              </div>

              <motion.div animate={{ y: [0, -18, 0] }} transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -right-12 top-[18%] glass-card p-6 !rounded-[2rem] max-w-[210px]">
                <div className="w-10 h-10 bg-accent rounded-xl flex items-center justify-center text-white mb-3 shadow-xl shadow-accent/30">
                  <ShieldCheck size={20} />
                </div>
                <p className="font-black text-primary text-sm uppercase tracking-wide mb-1">100% Organic</p>
                <p className="text-xs text-gray-500 leading-relaxed font-medium">Handcrafted from original Vedic formulas. Zero side effects.</p>
              </motion.div>

              <motion.div animate={{ y: [0, 18, 0] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                className="absolute -left-14 bottom-[15%] glass-card p-7 !rounded-[2rem] flex flex-col items-center">
                <div className="p-4 bg-primary rounded-full text-white mb-3 shadow-2xl relative">
                  <Play fill="currentColor" size={22} className="ml-1" />
                  <div className="absolute inset-0 rounded-full border-4 border-primary animate-ping opacity-20" />
                </div>
                <p className="text-[10px] uppercase font-black text-gray-400 tracking-widest">Watch Stories</p>
                <p className="text-[9px] text-gray-300 font-bold mt-0.5">5,000+ Recoveries</p>
              </motion.div>
            </FadeIn>
          </motion.div>
        </div>
      </section>

      {/* ─── STATS STRIP ─── */}
      <section className="bg-primary py-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary-dark via-primary to-primary-light opacity-50" />
        <div className="container-wide relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <StatCard value="12,000+" label="Patient Recoveries" icon={<Heart fill="currentColor" size={28} />} />
            <StatCard value="15+ Yrs" label="Clinical Expertise" icon={<Award size={28} />} />
            <StatCard value="18" label="Countries Served" icon={<Globe size={28} />} />
            <StatCard value="98%" label="Patient Satisfaction" icon={<TrendingUp size={28} />} />
          </div>
        </div>
      </section>

      {/* ─── EXPERTISE / SERVICES OVERVIEW ─── */}
      <section className="section-padding bg-white relative">
        <div className="container-wide">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <div className="max-w-2xl">
              <FadeIn direction="up">
                <h4 className="text-accent font-black uppercase tracking-[0.3em] text-xs mb-4">Our Expertise</h4>
                <h2 className="text-4xl md:text-5xl font-black text-primary leading-tight">Advanced Care for<br />Modern Ailments</h2>
              </FadeIn>
            </div>
            <FadeIn direction="up" delay={0.2}>
              <Link to="/services" className="group flex items-center gap-3 text-primary font-black uppercase tracking-widest text-xs py-4 border-b-2 border-primary/10 hover:border-accent transition-all">
                All Services <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
              </Link>
            </FadeIn>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {expertise.map((item, idx) => (
              <FadeIn key={idx} delay={idx * 0.08}>
                <div className="group glass-card !p-0 overflow-hidden h-full hover:-translate-y-3 transition-all duration-700">
                  <div className="p-9">
                    <div className={`${item.color} w-16 h-16 rounded-[1.5rem] flex items-center justify-center text-white mb-8 group-hover:scale-110 transition-transform duration-500 shadow-xl ${item.shadowColor}`}>
                      {item.icon}
                    </div>
                    <h3 className="text-xl font-black text-primary mb-4 leading-tight group-hover:text-accent transition-colors">{item.title}</h3>
                    <p className="text-gray-500 leading-relaxed font-medium mb-8 text-sm">{item.desc}</p>
                    <Link to="/services" className="text-xs font-black uppercase tracking-widest text-primary flex items-center gap-2 group-hover:gap-4 transition-all">
                      Learn More <ChevronRight size={14} className="text-accent" />
                    </Link>
                  </div>
                  <div className={`h-1.5 w-0 group-hover:w-full transition-all duration-700 ${item.color}`} />
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ─── HOLISTIC PHILOSOPHY ─── */}
      <section className="section-padding relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/5 -skew-x-12 translate-x-1/2" />
        <div className="container-wide">
          <div className="lg:flex gap-28 items-center">
            <div className="lg:w-1/2 mb-16 lg:mb-0 relative">
              <FadeIn direction="right">
                <div className="relative">
                  <div className="aspect-square rounded-[4rem] overflow-hidden shadow-2xl border-[16px] border-white">
                    <img src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=2080&auto=format&fit=crop" alt="Personalized Care" className="w-full h-full object-cover" />
                  </div>
                  <div className="absolute -bottom-10 -right-10 bg-accent p-10 rounded-[3rem] shadow-2xl border-8 border-white animate-float">
                    <p className="text-4xl font-black text-white mb-1">98%</p>
                    <p className="text-[10px] font-black text-white/80 uppercase tracking-[0.2em]">Patient Satisfaction</p>
                  </div>
                </div>
              </FadeIn>
            </div>
            <div className="lg:w-1/2">
              <FadeIn direction="left">
                <h4 className="text-accent font-black uppercase tracking-[0.3em] text-xs mb-6">Holistic Clinic for Ayurvedic Kidney & Cancer Treatment</h4>
                <h2 className="text-4xl md:text-5xl font-black text-primary mb-10 leading-tight">Authentic Ayurveda <br />Meets Modern Care</h2>
                <div className="space-y-8">
                  {[
                    { t: 'Root Cause Therapy', d: 'We go beyond symptoms to treat the fundamental metabolic imbalance using proven Vedic insights.' },
                    { t: '100% Natural Pharmacology', d: 'All medicines are handcrafted from organic herbs — zero chemicals, steroids, or heavy metals.' },
                    { t: 'Overseas Patients Welcome', d: 'Available around your near city. Online consultations with global medicine delivery to 18 countries.' },
                  ].map((item, i) => (
                    <div key={i} className="flex gap-5">
                      <div className="w-11 h-11 rounded-2xl bg-white shadow-xl flex items-center justify-center text-accent shrink-0 border border-gray-100">
                        <CheckCircle2 size={20} />
                      </div>
                      <div>
                        <h5 className="text-lg font-black text-primary mb-1.5">{item.t}</h5>
                        <p className="text-gray-500 font-medium leading-relaxed">{item.d}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-12 flex flex-col sm:flex-row gap-4">
                  <Link to="/about" className="btn-primary">Explore Our Methodology</Link>
                  <a href="tel:+919075390753" className="btn-secondary group">
                    <Phone size={18} className="group-hover:text-accent transition-colors" />
                    Call Now: 90753 90753
                  </a>
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* ─── TESTIMONIALS ─── */}
      <section className="section-padding bg-white">
        <div className="container-wide">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <FadeIn direction="up">
              <h4 className="text-accent font-black uppercase tracking-[0.3em] text-xs mb-4">Voices of Recovery</h4>
              <h2 className="text-4xl md:text-5xl font-black text-primary leading-tight">Real Patients, <br />Real Results</h2>
            </FadeIn>
            <FadeIn direction="up" delay={0.2}>
              <Link to="/testimonials" className="group flex items-center gap-3 text-primary font-black uppercase tracking-widest text-xs border-b-2 border-primary/10 hover:border-accent transition-all py-3">
                All Testimonials <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
              </Link>
            </FadeIn>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <motion.div whileHover={{ y: -8 }} className="glass-card relative group overflow-hidden flex flex-col">
                  <div className="flex gap-1 text-amber-500 mb-6">
                    {[...Array(5)].map((_, j) => <Star key={j} size={14} fill="currentColor" />)}
                  </div>
                  <p className="text-primary font-bold leading-relaxed italic mb-8 flex-grow">"{t.text}"</p>
                  <div className="flex items-center gap-4 border-t border-gray-100 pt-6 mt-auto">
                    <div className="w-12 h-12 bg-gradient-to-br from-primary to-primary-light rounded-2xl flex items-center justify-center text-white font-black text-lg shadow-xl">
                      {t.name[0]}
                    </div>
                    <div>
                      <h4 className="font-black text-primary">{t.name}</h4>
                      <p className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">{t.condition}</p>
                    </div>
                    <div className="ml-auto">
                      <CheckCircle2 size={16} className="text-green-500" />
                    </div>
                  </div>
                </motion.div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FAQ PREVIEW ─── */}
      <section className="section-padding bg-soft">
        <div className="container-wide">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <FadeIn direction="up">
              <h4 className="text-accent font-black uppercase tracking-[0.3em] text-xs mb-4">Answers to Your Questions</h4>
              <h2 className="text-4xl md:text-5xl font-black text-primary leading-tight">Your Ayurvedic<br />Care Questions</h2>
            </FadeIn>
            <FadeIn direction="up" delay={0.2}>
              <Link to="/faq" className="group flex items-center gap-3 text-primary font-black uppercase tracking-widest text-xs border-b-2 border-primary/10 hover:border-accent transition-all py-3">
                All FAQs <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
              </Link>
            </FadeIn>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {faqs.map((item, i) => (
              <FadeIn key={i} delay={i * 0.07}>
                <Link to="/faq" className="block bg-white rounded-3xl p-8 border border-gray-100 hover:border-accent/30 hover:shadow-xl hover:shadow-accent/5 transition-all group">
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 bg-accent/10 rounded-xl flex items-center justify-center text-accent shrink-0 mt-0.5 group-hover:bg-accent group-hover:text-white transition-colors">
                      <MessageCircle size={16} />
                    </div>
                    <div>
                      <h4 className="font-black text-primary mb-2 leading-tight group-hover:text-accent transition-colors">{item.q}</h4>
                      <p className="text-sm text-gray-500 font-medium leading-relaxed line-clamp-2">{item.a}</p>
                    </div>
                  </div>
                </Link>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ─── BLOG / NEWS ─── */}
      <section className="section-padding bg-white">
        <div className="container-wide">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <FadeIn direction="up">
              <h4 className="text-accent font-black uppercase tracking-[0.3em] text-xs mb-4">Knowledge Hub</h4>
              <h2 className="text-4xl md:text-5xl font-black text-primary leading-tight">Latest News<br />& Articles</h2>
            </FadeIn>
            <FadeIn direction="up" delay={0.2}>
              <a href="https://drjoshis.in/blogs/" target="_blank" rel="noopener noreferrer" className="group flex items-center gap-3 text-primary font-black uppercase tracking-widest text-xs border-b-2 border-primary/10 hover:border-accent transition-all py-3">
                All News <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
              </a>
            </FadeIn>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogs.map((b, i) => (
              <FadeIn key={i} delay={i * 0.07}>
                <motion.a
                  href={b.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -6 }}
                  className="block bg-white rounded-3xl overflow-hidden border border-gray-100 hover:border-accent/30 hover:shadow-xl hover:shadow-accent/5 transition-all group"
                >
                  <div className="h-2 bg-gradient-to-r from-primary to-accent" />
                  <div className="p-8">
                    <span className={`text-xs font-black uppercase tracking-widest px-3 py-1 rounded-full mb-4 inline-block ${catColors[b.cat] || 'bg-gray-100 text-gray-600'}`}>
                      {b.cat}
                    </span>
                    <h3 className="font-black text-primary leading-tight group-hover:text-accent transition-colors line-clamp-2">
                      {b.title}
                    </h3>
                    <div className="flex items-center gap-2 mt-5 text-xs font-black uppercase tracking-widest text-primary/40">
                      <BookOpen size={14} />
                      Read Article <ArrowRight size={12} className="ml-auto group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </motion.a>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FINAL CTA ─── */}
      <section className="container-wide pb-28 pt-8">
        <FadeIn direction="up">
          <div className="bg-primary rounded-[4rem] overflow-hidden p-14 md:p-20 text-center text-white relative shadow-2xl shadow-primary/20">
            <div className="absolute top-0 left-0 w-64 h-64 bg-accent/20 rounded-full blur-[100px] -translate-x-1/2 -translate-y-1/2" />
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/10 rounded-full blur-[120px] translate-x-1/3 translate-y-1/3" />
            <h2 className="text-4xl md:text-6xl font-black mb-8 leading-tight relative z-10">
              Fight Against Disease! <br /><span className="text-accent">Improve Your Health</span> the Holistic Way.
            </h2>
            <p className="text-xl text-white/70 mb-14 max-w-2xl mx-auto font-medium leading-relaxed relative z-10">
              Schedule a comprehensive evaluation today and discover how our personalized Ayurvedic protocol can restore your vitality permanently.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center relative z-10">
              <Link to="/appointment" className="bg-white text-primary px-10 py-5 rounded-2xl font-black shadow-2xl hover:bg-gray-100 hover:-translate-y-2 transition-all text-base">
                Book Appointment Now
              </Link>
              <Link to="/contact" className="border-2 border-white/30 text-white px-10 py-5 rounded-2xl font-black hover:bg-white/10 hover:border-white transition-all text-base">
                Join Overseas Waiting List
              </Link>
            </div>
          </div>
        </FadeIn>
      </section>
    </div>
  );
};

// Re-exporting missing Heart icon
const Heart = ({ fill, size, ...props }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill={fill || 'none'} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
  </svg>
);

export default Home;

