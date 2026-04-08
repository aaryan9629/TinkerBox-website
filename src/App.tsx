import React, { useState, useEffect, useRef, type ReactNode, type MouseEvent } from 'react';
import { motion, useScroll, useTransform, AnimatePresence, useInView } from 'motion/react';
import { 
  Menu, X, ChevronRight, Play, QrCode, Box, 
  Eye, Zap, Shield, Leaf, Plus, Minus, 
  Instagram, Twitter, Facebook, Linkedin,
  ArrowRight, Star, FlaskConical, Settings, Activity, Magnet, Phone, Mail, User
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { cn } from './lib/utils';
import { KITS, TESTIMONIALS, FAQS, CATEGORIES } from './constants';

const IconMap: Record<string, any> = {
  Zap,
  FlaskConical,
  Settings,
  Activity,
  Magnet
};

// --- Components ---

const MagneticButton = ({ children, className, onClick }: { children: ReactNode, className?: string, onClick?: () => void }) => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const ref = useRef<HTMLButtonElement>(null);

  const handleMouseMove = (e: MouseEvent) => {
    if (!ref.current) return;
    const { clientX, clientY } = e;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const x = clientX - (left + width / 2);
    const y = clientY - (top + height / 2);
    setPosition({ x: x * 0.2, y: y * 0.2 });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  return (
    <motion.button
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: 'spring', stiffness: 200, damping: 20 }}
      className={cn("pill-button shadow-lg", className)}
      onClick={onClick}
    >
      {children}
    </motion.button>
  );
};

const Counter = ({ value, suffix = "" }: { value: number, suffix?: string }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = value;
      const duration = 2000;
      const increment = end / (duration / 16);
      
      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);
      return () => clearInterval(timer);
    }
  }, [isInView, value]);

  return <span ref={ref}>{count}{suffix}</span>;
};

const FAQItem: React.FC<{ question: string, answer: string }> = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-slate-100 py-6">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full items-center justify-between text-left font-display text-xl font-bold text-deep-slate"
      >
        {question}
        {isOpen ? <Minus className="text-bright-red" /> : <Plus className="text-bright-red" />}
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="overflow-hidden"
          >
            <p className="mt-4 text-slate-600 text-lg leading-relaxed">{answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const bgColor = useTransform(scrollYProgress, [0.15, 0.25], ['#FFFFFF', '#F9FBFA']);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSubscribe = () => {
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#00BAFF', '#FF3B30', '#662D91', '#F7941D']
    });
  };

  return (
    <motion.div style={{ backgroundColor: bgColor }} className="min-h-screen selection:bg-sky-blue/30">
      {/* Section 1: Sticky Navigation Bar */}
      <nav className={cn(
        "fixed top-0 z-50 w-full transition-all duration-300 px-6 py-4",
        isScrolled ? "glass-nav py-3 shadow-sm" : "bg-transparent"
      )}>
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-white text-deep-slate overflow-hidden shadow-sm">
              <img 
                src="/IMG-20260406-WA0028.jpg" 
                alt="Logo" 
                className="h-full w-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <span className="font-display text-2xl font-bold tracking-tight text-deep-slate">TinkerBox</span>
          </div>
          
          <div className="hidden items-center gap-10 md:flex">
            {['How it Works', 'The Kits', 'Why TinkerBox'].map((item) => (
              <a key={item} href={`#${item.toLowerCase().replace(/\s+/g, '-')}`} className="text-sm font-bold text-deep-slate/80 hover:text-sky-blue transition-colors">
                {item}
              </a>
            ))}
          </div>

          <a href="#shop-by-category">
            <button className="pill-button bg-bright-red shadow-bright-red/20">
              Start Tinkering
            </button>
          </a>
        </div>
      </nav>

      {/* Section 2: Hero Section (Split Screen) */}
      <section className="relative flex min-h-screen items-center px-6 pt-20">
        <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-2 lg:items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-sky-blue/10 px-5 py-2 text-sm font-bold text-sky-blue">
              <Star size={18} fill="currentColor" />
              <span>Inspiring the next generation of creators</span>
            </div>
            <h1 className="font-display text-5xl font-bold leading-[1.1] text-deep-slate md:text-7xl">
              Hands-on learning, <span className="text-bright-red">delivered</span> to your door.
            </h1>
            <p className="mt-8 text-xl text-slate-600 md:text-2xl leading-relaxed max-w-xl">
              Monthly DIY kits designed by experts to spark curiosity and build confidence in STEM.
            </p>
            <div className="mt-12 flex flex-wrap gap-5">
              <MagneticButton 
                className="bg-sky-blue px-10 py-5 text-lg shadow-sky-blue/30"
                onClick={() => document.getElementById('shop-by-category')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Get Started
              </MagneticButton>
              <a href="#the-kits">
                <button className="rounded-full border-2 border-slate-200 bg-white px-10 py-5 text-lg font-bold text-deep-slate hover:border-sky-blue transition-all">
                  See All Kits
                </button>
              </a>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative"
          >
            <div className="overflow-hidden rounded-[32px] shadow-2xl">
              <img 
                src="/top image tinkerbox.webp" 
                alt="Child building project" 
                className="h-full w-full object-cover aspect-[4/5]"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Floating Badge */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-10 -left-10 rounded-3xl bg-white p-8 shadow-2xl border border-slate-50 max-w-[240px]"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-bright-orange text-white">
                  <Play size={24} fill="currentColor" />
                </div>
                <p className="font-display font-bold text-deep-slate">Video Guides</p>
              </div>
              <p className="text-sm text-slate-500">Step-by-step 3D tutorials for every project.</p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Section: Shop by Category Bar */}
      <section id="shop-by-category" className="py-20 px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto max-w-7xl text-center mb-12"
        >
          <h2 className="text-3xl font-bold text-deep-slate">Shop by Category</h2>
        </motion.div>
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-wrap justify-center gap-10 md:gap-20">
            {CATEGORIES.map((cat, i) => {
              const Icon = IconMap[cat.icon];
              return (
                <motion.button
                  key={cat.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ scale: 1.1, y: -5 }}
                  whileTap={{ scale: 0.95 }}
                  className="group flex flex-col items-center gap-4"
                >
                  <div className={cn(
                    "flex h-24 w-24 items-center justify-center rounded-full text-white shadow-xl transition-all duration-500 group-hover:rotate-6 group-hover:shadow-2xl",
                    cat.color
                  )}>
                    <Icon size={40} />
                  </div>
                  <span className="font-display font-bold text-deep-slate group-hover:text-sky-blue transition-colors">{cat.name}</span>
                </motion.button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 4: How It Works */}
      <section id="how-it-works" className="py-20 px-6 bg-slate-50/30">
        <div className="mx-auto max-w-7xl">
          <div className="mb-20 text-center">
            <h2 className="text-4xl font-bold md:text-5xl">The 3-Step Journey</h2>
            <p className="mt-4 text-slate-500 text-lg">Fun, simple, and incredibly rewarding.</p>
          </div>

          <div className="relative grid gap-12 md:grid-cols-3">
            {/* Progress Line */}
            <div className="absolute top-1/2 left-0 hidden h-1 w-full -translate-y-1/2 bg-slate-200 md:block">
              <motion.div 
                initial={{ width: 0 }}
                whileInView={{ width: '100%' }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, ease: "easeInOut" }}
                className="h-full bg-indigo-600"
              />
            </div>

            {[
              { step: 1, title: 'Receive Box', desc: 'A curated kit with premium materials delivered monthly.', icon: Box, color: 'bg-indigo-600/10 text-indigo-600' },
              { step: 2, title: 'Scan & Watch', desc: 'Scan the QR code for immersive 3D video tutorials.', icon: Eye, color: 'bg-emerald-600/10 text-emerald-600' },
              { step: 3, title: 'Build & Learn', desc: 'Follow along and build real-world STEM projects.', icon: Zap, color: 'bg-rose-600/10 text-rose-600' }
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                whileHover={{ y: -10 }}
                className="kiwi-card relative z-10 p-10"
              >
                <div className={cn("mb-6 flex h-20 w-20 items-center justify-center rounded-3xl", item.color)}>
                  <item.icon size={40} />
                </div>
                <div className="absolute -top-4 -right-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-deep-slate text-white font-bold text-xl shadow-lg">
                  {item.step}
                </div>
                <h3 className="text-2xl font-bold">{item.title}</h3>
                <p className="mt-4 text-slate-500 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: The Context (Pain Point) */}
      <section className="py-16 px-6 bg-slate-50/50 overflow-hidden">
        <div className="mx-auto max-w-4xl text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-4xl font-bold md:text-6xl text-deep-slate leading-tight"
          >
            <span className="relative inline-block">
              <span className="text-indigo-600">
                <Counter value={60} suffix="%" />
              </span>
              <motion.svg
                initial={{ pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.5 }}
                className="absolute -bottom-4 left-0 w-full"
                viewBox="0 0 100 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M5 15C20 5 35 25 50 15C65 5 80 25 95 15"
                  stroke="#4F46E5"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </motion.svg>
            </span> of students lose interest in STEM because it’s stuck in a textbook.
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.8 }}
            className="mt-14 text-2xl text-slate-500 font-medium"
          >
            We’re bringing it to life with hands-on discovery.
          </motion.p>
        </div>
      </section>

      {/* Section 5: Subscriptions for All! */}
      <section id="the-kits" className="py-20 px-6">
        <div className="mx-auto max-w-7xl">
          <div className="mb-20 flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div>
              <h2 className="text-4xl font-bold md:text-5xl">Subscriptions for All!</h2>
              <p className="mt-4 text-slate-500 text-lg">Explore our most popular subscription categories.</p>
            </div>
            <button className="text-sky-blue font-bold flex items-center gap-2 hover:gap-3 transition-all text-lg">
              View All Kits <ChevronRight size={24} />
            </button>
          </div>

          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {KITS.map((kit, i) => (
              <motion.div
                key={kit.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -15 }}
                className="kiwi-card group overflow-hidden"
              >
                <div className="relative aspect-[4/5] overflow-hidden">
                  <img 
                    src={kit.image} 
                    alt={kit.title} 
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-deep-slate/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className={cn("absolute top-4 left-4 rounded-full px-4 py-1.5 text-xs font-bold text-white shadow-lg", kit.color)}>
                    {kit.category}
                  </div>
                </div>
                
                <div className="p-8">
                  <div className="mb-4 flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Age {kit.age}
                    </span>
                    <span className="text-xs font-bold text-sky-blue">
                      {kit.difficulty}
                    </span>
                  </div>
                  <h3 className="text-2xl font-bold mb-3">{kit.title}</h3>
                  <p className="text-slate-500 line-clamp-2 mb-8 leading-relaxed">{kit.description}</p>
                  
                  <button className={cn("w-full rounded-full py-3 font-display font-bold text-white shadow-lg transition-transform hover:scale-[1.02]", kit.color)}>
                    Learn More
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 6: The "TinkerBox Edge" (UVP) */}
      <section id="why-tinkerbox" className="py-20 px-6 bg-white">
        <div className="mx-auto max-w-7xl">
          <div className="mb-20 text-center">
            <h2 className="text-4xl font-bold md:text-5xl">The TinkerBox Edge</h2>
            <p className="mt-4 text-slate-500 text-lg">Why thousands of parents trust us with their child's future.</p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {[
              { title: 'Modular Design', desc: 'Endless reassembly for infinite learning.', icon: Box, color: 'text-indigo-600' },
              { title: 'Premium Materials', desc: 'Durable, high-quality components.', icon: Shield, color: 'text-emerald-600' },
              { title: 'QR Video Guides', desc: 'Step-by-step 3D visual learning.', icon: Play, color: 'text-rose-600' },
              { title: 'Eco-Friendly', desc: 'Responsibly sourced & sustainable.', icon: Leaf, color: 'text-sky-600' }
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="kiwi-card p-10 text-center group hover:border-sky-blue/30 transition-colors"
              >
                <div className={cn("mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-[24px] bg-slate-50 transition-all duration-500 group-hover:scale-110", item.color)}>
                  <item.icon size={40} />
                </div>
                <h3 className="text-xl font-bold text-deep-slate">{item.title}</h3>
                <p className="mt-3 text-slate-500 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 7: Testimonials */}
      <section id="testimonials" className="py-20 px-6 bg-indigo-50/30">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 text-center">
            <h2 className="text-4xl font-bold md:text-5xl">Loved by Parents & Kids</h2>
            <p className="mt-4 text-slate-500 text-lg">Real stories from our growing community of tinkerers.</p>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {TESTIMONIALS.map((t, i) => (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -5 }}
                className="kiwi-card p-10 bg-white/80 backdrop-blur-sm border-indigo-100/50"
              >
                <div className="flex items-center gap-4 mb-6">
                  <img src={t.avatar} alt={t.name} className="h-14 w-14 rounded-full border-2 border-indigo-600/20" referrerPolicy="no-referrer" />
                  <div>
                    <h4 className="font-bold text-deep-slate">{t.name}</h4>
                    <p className="text-sm text-slate-400 font-medium">{t.role}</p>
                  </div>
                </div>
                <p className="text-lg text-slate-600 italic leading-relaxed">"{t.text}"</p>
                <div className="mt-6 flex gap-1 text-indigo-600">
                  {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />) }
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 8: FAQ */}
      <section id="faq" className="py-20 px-6 bg-white">
        <div className="mx-auto max-w-3xl">
          <div className="mb-16 text-center">
            <h2 className="text-4xl font-bold md:text-5xl">Common Questions</h2>
            <p className="mt-4 text-slate-500 text-lg">Everything you need to know about TinkerBox.</p>
          </div>
          <div className="space-y-4">
            {FAQS.map((faq, i) => (
              <FAQItem key={i} question={faq.question} answer={faq.answer} />
            ))}
          </div>
        </div>
      </section>

      {/* Section 9: Final CTA */}
      <section className="px-6 py-16">
        <motion.div 
          whileHover={{ scale: 1.01 }}
          className="relative mx-auto max-w-7xl overflow-hidden rounded-[40px] p-12 text-center text-white md:p-24 shadow-2xl"
        >
          {/* Background Image with Overlay for Contrast */}
          <div className="absolute inset-0 z-0">
            <img 
              src="/tinkerbox back.jpeg" 
              alt="Background" 
              className="h-full w-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-indigo-900/60 backdrop-blur-[2px]" />
          </div>

          <div className="relative z-10">
            <h2 className="font-display text-4xl font-bold md:text-6xl">Become a Tinkerer today!</h2>
            <p className="mt-8 text-xl opacity-90 md:text-2xl max-w-2xl mx-auto">Your first box ships in 24 hours. Join the future of STEM today.</p>
            <div className="mt-14">
              <button 
                onClick={() => {
                  handleSubscribe();
                  setTimeout(() => {
                    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                  }, 800);
                }}
                className="rounded-full bg-white px-12 py-5 text-xl font-bold text-indigo-600 shadow-2xl hover:scale-105 transition-transform active:scale-95"
              >
                Subscribe Now
              </button>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Section: Get in Touch */}
      <section id="contact" className="py-20 px-6 bg-slate-50/50">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-16 lg:grid-cols-2">
            <div>
              <h4 className="mb-4 font-display font-bold text-sky-blue uppercase tracking-widest text-sm">Get in Touch</h4>
              <h2 className="text-4xl font-bold md:text-6xl text-deep-slate leading-tight mb-8">
                Let's Connect and Learn!
              </h2>
              <p className="text-xl text-slate-500 leading-relaxed mb-12">
                Have questions about our kits or subscriptions? Our team is here to help you start your STEM journey.
              </p>
              
              <div className="space-y-8">
                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="flex items-center gap-6"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white shadow-sm text-sky-blue">
                    <Instagram size={28} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-400 uppercase tracking-wider">Instagram</p>
                    <p className="text-xl font-bold text-deep-slate">@tinkerboxedu.in</p>
                  </div>
                </motion.div>
                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 }}
                  className="flex items-center gap-6"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white shadow-sm text-sky-blue">
                    <Phone size={28} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-400 uppercase tracking-wider">Call Us</p>
                    <p className="text-xl font-bold text-deep-slate">+91 9911130700</p>
                  </div>
                </motion.div>
              </div>
            </div>

            <div className="kiwi-card p-10 md:p-12">
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-deep-slate uppercase tracking-wider ml-1">Name</label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                    <input 
                      type="text" 
                      placeholder="Your full name"
                      className="w-full rounded-2xl border-2 border-slate-100 bg-slate-50 py-4 pl-12 pr-4 outline-none focus:border-sky-blue transition-all"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-deep-slate uppercase tracking-wider ml-1">Email</label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                    <input 
                      type="email" 
                      placeholder="your@email.com"
                      className="w-full rounded-2xl border-2 border-slate-100 bg-slate-50 py-4 pl-12 pr-4 outline-none focus:border-sky-blue transition-all"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-deep-slate uppercase tracking-wider ml-1">Contact Number</label>
                  <div className="relative">
                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                    <input 
                      type="tel" 
                      placeholder="+91 9911130700"
                      className="w-full rounded-2xl border-2 border-slate-100 bg-slate-50 py-4 pl-12 pr-4 outline-none focus:border-sky-blue transition-all"
                    />
                  </div>
                </div>
                <button 
                  className="w-full rounded-full bg-sky-blue py-5 text-lg font-bold text-white shadow-lg shadow-sky-blue/30 hover:scale-[1.02] active:scale-95 transition-all"
                  onClick={handleSubscribe}
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Section 10: Footer */}
      <footer className="bg-white px-6 pt-24 pb-12 border-t border-slate-100">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-16 md:grid-cols-2 lg:grid-cols-4">
            <div>
              <div className="flex items-center gap-3 mb-8">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-deep-slate overflow-hidden shadow-sm">
                  <img src="/IMG-20260406-WA0028.jpg" alt="Logo" className="h-full w-full object-contain p-1" referrerPolicy="no-referrer" />
                </div>
                <span className="font-display text-2xl font-bold text-deep-slate">TinkerBox</span>
              </div>
              <p className="text-slate-500 text-lg leading-relaxed">
                Empowering the next generation of creators through hands-on STEM exploration.
              </p>
              <div className="mt-10 flex gap-5">
                {[Instagram, Twitter, Facebook, Linkedin].map((Icon, i) => (
                  <a key={i} href="#" className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-50 text-slate-400 transition-all hover:bg-sky-blue hover:text-white shadow-sm">
                    <Icon size={22} />
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h4 className="mb-8 font-display font-bold text-deep-slate uppercase tracking-widest text-sm">Company</h4>
              <ul className="space-y-5 text-slate-500 text-lg">
                <li><a href="#" className="hover:text-sky-blue transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-sky-blue transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-sky-blue transition-colors">Press Kit</a></li>
                <li><a href="#" className="hover:text-sky-blue transition-colors">Contact</a></li>
              </ul>
            </div>

            <div>
              <h4 className="mb-8 font-display font-bold text-deep-slate uppercase tracking-widest text-sm">Products</h4>
              <ul className="space-y-5 text-slate-500 text-lg">
                <li><a href="#" className="hover:text-sky-blue transition-colors">Robotics Kits</a></li>
                <li><a href="#" className="hover:text-sky-blue transition-colors">Chemistry Kits</a></li>
                <li><a href="#" className="hover:text-sky-blue transition-colors">Engineering Kits</a></li>
                <li><a href="#" className="hover:text-sky-blue transition-colors">Gift a Box</a></li>
              </ul>
            </div>

            <div>
              <h4 className="mb-8 font-display font-bold text-deep-slate uppercase tracking-widest text-sm">Support</h4>
              <ul className="space-y-5 text-slate-500 text-lg">
                <li><a href="#" className="hover:text-sky-blue transition-colors">Shipping Policy</a></li>
                <li><a href="#" className="hover:text-sky-blue transition-colors">Return Policy</a></li>
                <li><a href="#" className="hover:text-sky-blue transition-colors">Safety Guide</a></li>
                <li><a href="#" className="hover:text-sky-blue transition-colors">FAQ</a></li>
              </ul>
            </div>
          </div>

          <div className="mt-24 border-t border-slate-100 pt-12 flex flex-col md:flex-row justify-between items-center gap-8">
            <p className="text-slate-400 font-medium">
              © 2024 TinkerBox. Proudly incubated at <span className="font-bold text-deep-slate">PEC Chandigarh</span>.
            </p>
            <div className="flex gap-10 text-slate-400 font-medium">
              <a href="#" className="hover:text-slate-600">Privacy Policy</a>
              <a href="#" className="hover:text-slate-600">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </motion.div>
  );
}
