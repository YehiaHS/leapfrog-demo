import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useInView } from 'framer-motion';

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${isScrolled ? 'bg-black/90 backdrop-blur-md py-4' : 'bg-transparent py-8'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-[#00FF66] rounded-full flex items-center justify-center overflow-hidden">
             {/* Abstract Frog/Leap Logo */}
            <svg viewBox="0 0 100 100" className="w-6 h-6 fill-black">
              <path d="M20 80 Q 50 20 80 80" stroke="black" strokeWidth="8" fill="transparent" />
              <circle cx="80" cy="80" r="10" />
            </svg>
          </div>
          <span className="text-2xl font-black tracking-tighter text-white uppercase italic">Leapfrog</span>
        </div>
        <div className="hidden md:flex gap-8 items-center text-sm font-bold uppercase tracking-widest text-white/70">
          {['Services', 'About', 'Clients', 'Contact'].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-[#00FF66] transition-colors">{item}</a>
          ))}
          <button className="bg-[#00FF66] text-black px-6 py-2 rounded-full font-black hover:scale-105 transition-transform">Get Started</button>
        </div>
      </div>
    </nav>
  );
};

const Hero = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);

  return (
    <section className="relative h-screen flex items-center overflow-hidden bg-[#0a0a0a]">
      {/* Background Decorative Elements */}
      <motion.div style={{ y: y1 }} className="absolute -top-20 -right-20 w-[600px] h-[600px] bg-[#00FF66]/10 rounded-full blur-[120px]" />
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10" />
      
      <div className="container mx-auto px-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="max-w-4xl"
        >
          <h2 className="text-[#00FF66] font-mono font-bold tracking-[0.3em] uppercase mb-4 text-lg">Ideas That Work</h2>
          <h1 className="text-7xl md:text-9xl font-black text-white leading-none tracking-tighter mb-8 italic">
            ONE JUMP <br />
            <span className="text-transparent border-t-2 border-b-2 border-white/20 px-4 inline-block mt-2" style={{ WebkitTextStroke: '2px white' }}>AHEAD</span>
          </h1>
          <p className="text-xl text-white/50 max-w-xl leading-relaxed mb-10 font-light">
            We are a group of passionate & creative collaborators delivering exceptional brand experiences across Africa, Middle East & GCC.
          </p>
          <div className="flex gap-6">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              className="bg-white text-black px-10 py-5 rounded-full font-black uppercase text-sm tracking-widest"
            >
              Explore Services
            </motion.button>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              className="border-2 border-white/20 text-white px-10 py-5 rounded-full font-black uppercase text-sm tracking-widest"
            >
              Our Work
            </motion.button>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4">
        <span className="text-white/20 font-mono text-xs uppercase tracking-[0.5em] vertical-text">Scroll to explore</span>
        <div className="w-[1px] h-20 bg-gradient-to-b from-transparent via-[#00FF66] to-transparent" />
      </div>
    </section>
  );
};

const ServiceCard = ({ title, desc, index, details }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div 
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: index * 0.1 }}
      className="group relative bg-[#111] p-10 border border-white/5 hover:border-[#00FF66]/30 transition-all duration-500 overflow-hidden"
    >
      <div className="absolute top-0 right-0 p-6 text-6xl font-black text-white/5 group-hover:text-[#00FF66]/10 transition-colors">
        {String(index + 1).padStart(2, '0')}
      </div>
      <h3 className="text-3xl font-black text-white mb-6 uppercase italic group-hover:text-[#00FF66] transition-colors tracking-tighter">
        {title}
      </h3>
      <p className="text-white/40 leading-relaxed mb-8 group-hover:text-white/60 transition-colors">
        {desc}
      </p>
      <ul className="flex flex-wrap gap-2">
        {details.map((item, i) => (
          <li key={i} className="text-[10px] font-bold uppercase tracking-widest px-3 py-1 bg-white/5 text-white/30 rounded-full border border-white/10 group-hover:border-[#00FF66]/20 group-hover:text-[#00FF66]/50">
            {item}
          </li>
        ))}
      </ul>
      <div className="mt-8 pt-8 border-t border-white/5 flex justify-end">
        <button className="text-[#00FF66] font-black uppercase text-xs tracking-widest flex items-center gap-2 group-hover:translate-x-2 transition-transform">
          Learn More <span className="text-lg">→</span>
        </button>
      </div>
    </motion.div>
  );
};

const Services = () => {
  const servicesData = [
    {
      title: "Fabrication",
      desc: "Experienced exhibition stand & event contractor. We design & create quality from consultation to installation.",
      details: ["Booth Construction", "AV", "Project Management", "Retail Displays"]
    },
    {
      title: "Event Management",
      desc: "Creating exceptional events. From Gala Dinners to Hybrid Events, our imagination makes possibilities limitless.",
      details: ["Corporate Events", "Gala Dinners", "Product Launches", "Conferences"]
    },
    {
      title: "Marketing",
      desc: "Integrated campaigns utilizing ATL & BTL delivery methods to ensure user experiences that build brands.",
      details: ["Strategy", "Outdoor", "Digital", "Identity Development"]
    },
    {
      title: "Activations",
      desc: "Brand Activations that allow consumers to experience creative interactive long-term brand bonds.",
      details: ["Mall", "Exhibition", "Event", "Interactive"]
    },
    {
      title: "Internal Branding",
      desc: "Connecting strategy with creativity, building your brand from the inside out to align what you say with what you do.",
      details: ["Office", "Instore", "Factory", "Strategy"]
    },
    {
      title: "Content Creation",
      desc: "Good content is telling your story well. Distinctive & innovative corporate documentaries and commercials.",
      details: ["TVC", "Animation", "Photography", "Documentaries"]
    }
  ];

  return (
    <section id="services" className="bg-[#0a0a0a] py-32 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="max-w-2xl">
            <h2 className="text-[#00FF66] font-mono font-bold tracking-[0.3em] uppercase mb-4">What We Do</h2>
            <h3 className="text-6xl md:text-8xl font-black text-white tracking-tighter italic leading-none">
              LIMITLESS <br /> POSSIBILITIES.
            </h3>
          </div>
          <p className="text-white/30 max-w-sm text-right font-light">
            We provide a unique range of fully integrated services across the region, listening to your needs to deliver creative solutions.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {servicesData.map((service, i) => (
            <ServiceCard key={i} index={i} {...service} />
          ))}
        </div>
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="bg-[#0f0f0f] py-32 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/dark-matter.png')] opacity-50" />
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="relative">
            <div className="aspect-[4/5] bg-[#1a1a1a] rounded-2xl overflow-hidden border border-white/10 relative">
              <img 
                src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=1000" 
                alt="Rob Bannochie" 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
              />
              <div className="absolute bottom-0 left-0 w-full p-8 bg-gradient-to-t from-black to-transparent">
                 <h4 className="text-3xl font-black text-white italic uppercase tracking-tighter">Rob Bannochie</h4>
                 <p className="text-[#00FF66] font-mono text-sm font-bold uppercase tracking-widest">Leapfrog CEO</p>
              </div>
            </div>
            <div className="absolute -top-10 -left-10 w-40 h-40 border-l-4 border-t-4 border-[#00FF66]/20" />
            <div className="absolute -bottom-10 -right-10 w-40 h-40 border-r-4 border-b-4 border-[#00FF66]/20" />
          </div>
          <div>
            <h2 className="text-[#00FF66] font-mono font-bold tracking-[0.3em] uppercase mb-4">Our Legacy</h2>
            <h3 className="text-5xl font-black text-white tracking-tighter mb-8 italic">Since 1999, <br /> Shaping the Region.</h3>
            <div className="space-y-6 text-white/50 text-lg leading-relaxed font-light">
              <p>In 2005, Leapfrog was born to offer a wide range of Creative Solutions. From our Dubai hub in 2010 to our Saudi Arabian hub in Riyadh in 2023, we've expanded our reach to serve you better.</p>
              <p>In 2018, we partnered with Jiuzhou Planning to become part of their international network, ensuring our ideas truly work on a global scale while maintaining our local expertise.</p>
            </div>
            <div className="mt-12 grid grid-cols-2 gap-8">
              {[
                { label: 'Founded', val: '2005' },
                { label: 'Hubs', val: 'Egypt, Dubai, Riyadh' },
                { label: 'Partners', val: 'Jiuzhou Planning' },
                { label: 'Impact', val: 'Across MEA' }
              ].map((stat, i) => (
                <div key={i} className="border-l border-white/10 pl-6">
                  <div className="text-white/30 text-xs font-bold uppercase tracking-widest mb-1">{stat.label}</div>
                  <div className="text-white font-black italic text-xl tracking-tighter">{stat.val}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Clients = () => {
  const clients = ["TikTok", "Yahoo", "SAP", "IBM", "ExxonMobil", "AMD", "Adobe", "Honda", "MSN", "Schindler", "Twitter", "Epson", "Red Hat", "Roche", "P&G", "GE Healthcare"];
  
  return (
    <section id="clients" className="bg-[#0a0a0a] py-32 border-y border-white/5">
      <div className="container mx-auto px-6 mb-20 text-center">
        <h2 className="text-[#00FF66] font-mono font-bold tracking-[0.3em] uppercase mb-4">Trust</h2>
        <h3 className="text-5xl md:text-7xl font-black text-white tracking-tighter italic">GLOBAL GIANTS.</h3>
      </div>
      <div className="flex overflow-hidden relative">
        <div className="flex animate-marquee whitespace-nowrap gap-20 py-10">
          {[...clients, ...clients].map((client, i) => (
            <span key={i} className="text-4xl md:text-6xl font-black text-white/10 hover:text-[#00FF66] transition-colors cursor-default uppercase italic tracking-tighter">
              {client}
            </span>
          ))}
        </div>
        <div className="absolute inset-y-0 left-0 w-40 bg-gradient-to-r from-[#0a0a0a] to-transparent z-10" />
        <div className="absolute inset-y-0 right-0 w-40 bg-gradient-to-l from-[#0a0a0a] to-transparent z-10" />
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="bg-[#0a0a0a] py-32 relative">
       <div className="container mx-auto px-6">
         <div className="bg-[#111] p-12 md:p-20 rounded-[4rem] border border-white/5 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-[#00FF66]/5 rounded-full blur-[100px] -mr-40 -mt-40" />
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-20">
              <div>
                <h2 className="text-[#00FF66] font-mono font-bold tracking-[0.3em] uppercase mb-4">Contact Us</h2>
                <h3 className="text-6xl font-black text-white tracking-tighter italic mb-8">LET'S CREATE <br /> GREAT.</h3>
                <p className="text-white/40 text-xl font-light leading-relaxed mb-12">
                  Be one jump ahead of the competition. Tell us about your project and let's bring your ideas to life.
                </p>
                <div className="space-y-6">
                  <div className="flex items-center gap-6">
                    <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center text-[#00FF66]">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                    </div>
                    <div>
                      <div className="text-white/30 text-xs font-bold uppercase tracking-widest">Call Us</div>
                      <div className="text-white font-bold">+20 123 456 7890</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-6">
                    <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center text-[#00FF66]">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
                    </div>
                    <div>
                      <div className="text-white/30 text-xs font-bold uppercase tracking-widest">Email Us</div>
                      <div className="text-white font-bold">hello@leapfrog.com.eg</div>
                    </div>
                  </div>
                </div>
              </div>
              <form className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-white/30 ml-4">Full Name</label>
                    <input type="text" className="w-full bg-white/5 border border-white/10 rounded-full px-8 py-4 text-white focus:outline-none focus:border-[#00FF66]/50 transition-colors" placeholder="John Doe" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-white/30 ml-4">Email Address</label>
                    <input type="email" className="w-full bg-white/5 border border-white/10 rounded-full px-8 py-4 text-white focus:outline-none focus:border-[#00FF66]/50 transition-colors" placeholder="john@example.com" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-white/30 ml-4">Message</label>
                  <textarea className="w-full bg-white/5 border border-white/10 rounded-[2rem] px-8 py-6 text-white focus:outline-none focus:border-[#00FF66]/50 transition-colors h-40" placeholder="Tell us about your project..." />
                </div>
                <button className="w-full bg-[#00FF66] text-black font-black uppercase tracking-widest py-6 rounded-full hover:scale-[1.02] transition-transform">
                  Send Message
                </button>
              </form>
            </div>
         </div>
       </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-[#0a0a0a] py-20 border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-10">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-[#00FF66] rounded-full flex items-center justify-center overflow-hidden">
               <svg viewBox="0 0 100 100" className="w-4 h-4 fill-black">
                <path d="M20 80 Q 50 20 80 80" stroke="black" strokeWidth="8" fill="transparent" />
                <circle cx="80" cy="80" r="10" />
              </svg>
            </div>
            <span className="text-xl font-black tracking-tighter text-white uppercase italic">Leapfrog</span>
          </div>
          <div className="flex gap-10 text-xs font-bold uppercase tracking-[0.2em] text-white/30">
            <a href="#" className="hover:text-white transition-colors">Instagram</a>
            <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
            <a href="#" className="hover:text-white transition-colors">Vimeo</a>
          </div>
          <p className="text-white/20 text-[10px] uppercase font-bold tracking-widest">
            © 2026 Leapfrog Advertising Agency. Ideas That Work.
          </p>
        </div>
      </div>
    </footer>
  );
};

const LeapfrogLandingPage = () => {
  return (
    <div className="bg-[#0a0a0a] font-sans selection:bg-[#00FF66] selection:text-black antialiased">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;700;900&display=swap');
        
        body {
          font-family: 'Inter', sans-serif;
        }

        .vertical-text {
          writing-mode: vertical-rl;
        }

        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }

        .animate-marquee {
          animation: marquee 30s linear infinite;
        }

        ::-webkit-scrollbar {
          width: 8px;
        }
        ::-webkit-scrollbar-track {
          background: #0a0a0a;
        }
        ::-webkit-scrollbar-thumb {
          background: #1a1a1a;
          border-radius: 10px;
        }
        ::-webkit-scrollbar-thumb:hover {
          background: #00FF66;
        }
      `}</style>
      
      <Navbar />
      <Hero />
      <Services />
      <About />
      <Clients />
      <Contact />
      <Footer />
    </div>
  );
};

export default LeapfrogLandingPage;
