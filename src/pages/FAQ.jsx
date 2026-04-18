import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ShieldCheck, HeartPulse, Activity, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

const faqs = {
  'Kidney Disease': {
    icon: <ShieldCheck size={28} />,
    color: 'bg-blue-600',
    questions: [
      {
        q: 'Is chronic kidney disease completely curable?',
        a: 'Yes, through our holistic Ayurvedic approach, CKD can be significantly reversed especially in Stages 3, 4, and even early Stage 5. We focus on restoring GFR levels, reducing creatinine, and regenerating nephron function using time-tested Vedic formulations. Pathological improvements are typically visible from the 3rd month of treatment.'
      },
      {
        q: 'Do I have to continue my allopathic medicines along with holistic organic treatment?',
        a: 'In the initial phase, we recommend continuing your allopathic medicines under your existing doctor\'s supervision. As your parameters improve with our treatment, your allopathic medicines can be gradually tapered and eventually reduced or stopped under proper medical guidance.'
      },
      {
        q: 'Can dialysis be avoided?',
        a: 'Yes. Many of our patients who were on the verge of starting dialysis have successfully avoided it altogether. Our protocol works to restore kidney function to the point where dialysis becomes unnecessary, provided treatment is started early enough.'
      },
      {
        q: 'Can dialysis be stopped?',
        a: 'In cases where dialysis has already started, we have helped numerous patients reduce their dialysis frequency and, in many cases, stop it entirely. Results depend on the stage of kidney damage and overall patient health.'
      },
      {
        q: 'Can I avoid a kidney transplant?',
        a: 'Our treatment has helped many patients avoid transplant. By improving the functional capacity of the existing kidneys through deep cellular restoration, transplant can often be avoided entirely with consistent treatment.'
      },
      {
        q: 'Is the cure permanent?',
        a: 'Our treatment addresses the root cause of kidney disease, not just the symptoms. By correcting the underlying metabolic imbalance, the results are long-lasting. With proper lifestyle maintenance, most patients sustain their improvements indefinitely.'
      },
      {
        q: 'When will I be able to see the results?',
        a: 'Most patients begin to notice measurable improvements in creatinine, BUN, and GFR levels within 60-90 days of starting the treatment. Symptomatic relief such as reduced fatigue and swelling often begins within the first 3-4 weeks.'
      },
      {
        q: 'Are there any side effects?',
        a: 'No. All our medicines are 100% organic, handcrafted from original Vedic formulas using hand-picked herbs. They are free from heavy metals, chemicals, and steroids, meaning there are no harmful side effects whatsoever.'
      },
      {
        q: 'Why should I opt for holistic organic treatment for CKD?',
        a: 'Unlike conventional medicine which primarily manages symptoms, our holistic approach targets the root cause. We combine Vedic pharmacology with dietary corrections and lifestyle guidance to provide a comprehensive cure rather than lifetime dependency on dialysis or medication.'
      },
    ]
  },
  'Cancer': {
    icon: <HeartPulse size={28} />,
    color: 'bg-rose-600',
    questions: [
      {
        q: 'Is cancer completely curable?',
        a: 'Cancer in Stage 1, 2, and 3 has shown complete curability through our holistic Ayurvedic protocols. Even in Stage 4, significant improvement in quality of life, pain reduction, and enhanced immunity is consistently achieved. Our treatments work at the DNA level to normalize cancerous cell behavior.'
      },
      {
        q: 'At what stages of cancer is the treatment effective?',
        a: 'Our treatment is effective across all stages. Stages 1-3 are aimed at complete remission. In Stage 4, the focus shifts to improving life quality, managing pain, boosting immunity, and significantly extending life span. We have documented successful recoveries across multiple cancer types.'
      },
      {
        q: 'Does the treatment have any side effects?',
        a: 'None whatsoever. Our Ayurvedic protocols use purely organic Medhya and Rasayana herbs that are body-healing and immune-strengthening. Unlike chemotherapy or radiation, our treatments have zero toxic side effects.'
      },
      {
        q: 'What if I have been suggested chemotherapy or radiation?',
        a: 'Our treatment works excellently as a complementary therapy alongside chemo/radiation. It helps reduce their side effects, strengthen immunity, and accelerate recovery. Many patients have also chosen our holistic protocol as a standalone alternative, especially when conventional therapy has failed or is refused.'
      },
      {
        q: 'How effective is the treatment?',
        a: 'We have a documented success rate of over 98% for improved patient outcomes. Complete remission is achieved in early-stage patients, while advanced-stage cases see dramatic improvements in well-being, immunity, and longevity.'
      },
      {
        q: 'What type of cancers can be treated?',
        a: 'We treat all types of cancer including Lung, Breast, Colon, Pancreatic, Prostate, Blood, Brain, Ovarian, Cervical, Stomach, Liver, and Throat cancer. Our formulas are customized based on the specific organ and stage of cancer.'
      },
      {
        q: 'How long will the treatment be for?',
        a: 'Treatment duration depends on the stage and type of cancer. Typically, Stage 1-2 patients undergo 6-12 months of treatment. Stages 3-4 may require 12-24 months. All protocols are entirely individualized based on clinical parameters.'
      },
      {
        q: 'Are there any success stories for cancer?',
        a: 'Yes, we have over 5,000+ documented cancer recovery cases. Our YouTube channel features cinematic patient stories across kidney cancer, blood cancer, oral cancer, and breast cancer. These are real, verified recoveries, not staged testimonials.'
      },
    ]
  },
  'Diabetes': {
    icon: <Activity size={28} />,
    color: 'bg-amber-600',
    questions: [
      {
        q: 'Is diabetes completely curable?',
        a: 'Type 2 Diabetes is highly manageable and in many cases fully reversible through our organic Ayurvedic protocol. We address the root metabolic imbalance (insulin resistance and pancreatic dysfunction) rather than just controlling blood sugar numbers.'
      },
      {
        q: 'For how long do I have to take the treatment?',
        a: 'For Type 2 Diabetes, most patients see significant improvement within 4-6 months. Patients who have had diabetes for many years typically require 12-18 months of treatment for complete metabolic restoration.'
      },
      {
        q: 'Why should I go for holistic organic treatment?',
        a: 'Conventional diabetes management only controls symptoms while requiring lifelong medication dependency. Our treatment reverses the underlying insulin resistance and restores pancreatic health, freeing patients from permanent allopathic dependence.'
      },
      {
        q: 'What are the side effects?',
        a: 'There are zero side effects. Our medicines are made from 100% organic herbs with no synthetic compounds, heavy metals, or steroids. They are safe for long-term use and body-strengthening.'
      },
      {
        q: 'How does this treatment safeguard my future health?',
        a: 'Diabetes is a gateway disease leading to kidney failure, vision loss, neuropathy, and cardiovascular disease. Our treatment not only reverses diabetes but provides comprehensive organ protection to prevent these long-term complications.'
      },
      {
        q: 'In how much time can I see the results?',
        a: 'Initial improvements in fasting and post-prandial blood sugar levels are visible within 30-45 days. HbA1c improvements are measurable by the 3rd month. Complete metabolic normalization typically occurs within 6-12 months.'
      },
      {
        q: 'Do I have to continue with other medicines for diabetes?',
        a: 'In the initial phase, yes. As your blood sugar levels normalize through our treatment, your existing allopathic medicines can be gradually tapered under medical supervision. The goal is zero dependency on synthetic drugs.'
      },
      {
        q: 'What about my other health problems along with diabetes?',
        a: 'Ayurvedic treatment takes a whole-body approach. Our protocol for diabetes simultaneously strengthens your kidneys, liver, heart, and nervous system, addressing comorbidities as part of the overall healing protocol.'
      },
    ]
  }
};

const FAQItem = ({ q, a, isOpen, onToggle }) => (
  <div className={`border rounded-3xl overflow-hidden transition-all duration-500 ${isOpen ? 'border-accent/40 shadow-xl shadow-accent/5' : 'border-gray-100 hover:border-accent/20'}`}>
    <button
      onClick={onToggle}
      className="w-full flex items-center justify-between gap-4 p-8 text-left group"
    >
      <span className={`text-lg font-bold leading-tight transition-colors ${isOpen ? 'text-accent' : 'text-primary group-hover:text-accent'}`}>{q}</span>
      <motion.div
        animate={{ rotate: isOpen ? 180 : 0 }}
        transition={{ duration: 0.3 }}
        className={`shrink-0 w-10 h-10 rounded-2xl flex items-center justify-center transition-colors ${isOpen ? 'bg-accent text-white' : 'bg-soft text-primary'}`}
      >
        <ChevronDown size={20} />
      </motion.div>
    </button>
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.4, ease: [0.04, 0.62, 0.23, 0.98] }}
        >
          <div className="px-8 pb-8 text-gray-500 leading-relaxed font-medium border-t border-gray-100 pt-6">
            {a}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  </div>
);

const FAQ = () => {
  const [openItem, setOpenItem] = useState(null);
  const [activeCategory, setActiveCategory] = useState('Kidney Disease');

  const handleToggle = (id) => setOpenItem(openItem === id ? null : id);
  const categories = Object.keys(faqs);

  return (
    <div className="pt-36 min-h-screen bg-soft pb-32 relative">
      {/* Hero Header */}
      <section className="bg-primary pt-28 pb-44 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-1/3 h-full bg-accent skew-x-12 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-1/4 h-full bg-accent-light -skew-x-12 -translate-x-1/2" />
        </div>
        <div className="container-wide relative z-10 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <h4 className="text-accent font-black uppercase tracking-[0.4em] text-xs mb-8">Patient Education</h4>
            <h1 className="text-5xl md:text-7xl font-black text-white mb-8 tracking-tighter leading-tight">
              Frequently Asked <br /> <span className="text-accent">Questions</span>
            </h1>
            <p className="text-xl text-white/60 font-medium max-w-3xl mx-auto leading-relaxed">
              We offer answers to the most common questions about our Ayurvedic treatments for Kidney Disease, Cancer & Diabetes.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Category Tabs */}
      <section className="container-wide -mt-20 relative z-20">
        <div className="glass-card !p-6 mb-16 flex flex-wrap gap-4 justify-center">
          {categories.map(cat => {
            const { icon, color } = faqs[cat];
            return (
              <button
                key={cat}
                onClick={() => { setActiveCategory(cat); setOpenItem(null); }}
                className={`flex items-center gap-3 px-8 py-4 rounded-2xl font-black text-sm transition-all duration-500 active:scale-95 ${
                  activeCategory === cat
                    ? 'bg-primary text-white shadow-xl shadow-primary/20 -translate-y-1'
                    : 'bg-soft text-gray-500 hover:bg-gray-200'
                }`}
              >
                <span className={`${color} text-white p-1.5 rounded-xl`}>{icon}</span>
                {cat}
              </button>
            );
          })}
        </div>

        {/* FAQ Accordion */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="space-y-4"
          >
            {faqs[activeCategory].questions.map((item, idx) => {
              const id = `${activeCategory}-${idx}`;
              return (
                <FAQItem
                  key={id}
                  q={item.q}
                  a={item.a}
                  isOpen={openItem === id}
                  onToggle={() => handleToggle(id)}
                />
              );
            })}
          </motion.div>
        </AnimatePresence>
      </section>

      {/* CTA Section */}
      <section className="container-wide mt-24">
        <div className="bg-primary rounded-[3rem] p-16 text-center text-white relative overflow-hidden shadow-2xl shadow-primary/20">
          <div className="absolute top-0 left-0 w-64 h-64 bg-accent/20 rounded-full blur-[100px] -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-80 h-80 bg-accent/10 rounded-full blur-[100px] translate-x-1/3 translate-y-1/3" />
          <Sparkles className="text-accent w-12 h-12 mx-auto mb-6 relative z-10 animate-pulse" />
          <h2 className="text-4xl md:text-5xl font-black mb-6 relative z-10 leading-tight">
            Still Have Questions?
          </h2>
          <p className="text-xl text-white/70 mb-10 max-w-xl mx-auto font-medium relative z-10">
            Speak directly with our clinical team. We're here to help guide your healing journey.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center relative z-10">
            <Link to="/appointment" className="bg-white text-primary px-10 py-5 rounded-2xl font-black hover:bg-gray-100 transition-all hover:-translate-y-1 shadow-xl text-lg">
              Book Free Consultation
            </Link>
            <a href="https://wa.me/919075390753" target="_blank" rel="noopener noreferrer"
              className="border-2 border-white/20 text-white px-10 py-5 rounded-2xl font-black hover:bg-white/10 transition-all text-lg">
              WhatsApp Us Now
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default FAQ;

