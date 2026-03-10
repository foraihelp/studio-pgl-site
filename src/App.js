import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Layers, Box, Video, Move, Aperture, Mail, Instagram, Twitter } from 'lucide-react';

// --- NAVIGATION ---
const Navbar = () => (
  <nav className="fixed top-0 w-full z-50 bg-[#0F172A]/90 backdrop-blur-md border-b border-white/5 px-8 py-5 flex justify-between items-center text-white">
    <div className="text-2xl font-black tracking-tighter">
      STUDIO<span className="text-[#38BDF8]">PGL</span>
    </div>
    <div className="hidden md:flex gap-10 text-xs uppercase tracking-[0.2em] font-medium text-[#94A3B8]">
      <a href="#work" className="hover:text-[#38BDF8] transition-colors">Showreel</a>
      <a href="#services" className="hover:text-[#38BDF8] transition-colors">Services</a>
      <a href="#about" className="hover:text-[#38BDF8] transition-colors">Studio</a>
      <a href="#contact" className="px-5 py-2 border border-[#38BDF8] text-[#38BDF8] rounded-full hover:bg-[#38BDF8] hover:text-[#0F172A] transition-all">Hire Us</a>
    </div>
  </nav>
);

// --- HERO SECTION ---
const Hero = () => (
  <section className="relative h-screen flex flex-col justify-center items-center text-center px-6 bg-[#0F172A] overflow-hidden">
    {/* Background Glow */}
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#38BDF8]/10 rounded-full blur-[120px] pointer-events-none" />
    
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      <h1 className="text-7xl md:text-9xl font-extrabold text-white tracking-tighter leading-none mb-8">
        IMAGINE <br/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#38BDF8] to-white">EVERYTHING.</span>
      </h1>
      <p className="text-[#94A3B8] max-w-xl mx-auto text-lg md:text-xl font-light leading-relaxed mb-12">
        A boutique VFX & Animation house pushing the boundaries of photorealism and cinematic design.
      </p>
      <div className="flex flex-col md:flex-row gap-4 justify-center">
        <button className="px-10 py-4 bg-[#38BDF8] text-[#0F172A] font-bold rounded-full hover:shadow-[0_0_30px_rgba(56,189,248,0.4)] transition-all">
          Watch 2026 Reel
        </button>
        <button className="px-10 py-4 border border-white/10 text-white font-bold rounded-full hover:bg-white/5 transition-all">
          Our Projects
        </button>
      </div>
    </motion.div>
  </section>
);

// --- SERVICES SECTION ---
const Services = () => {
  const services = [
    { title: "VFX & Environments", icon: <Zap />, desc: "Digital world-building and seamless plate integration." },
    { title: "Character Animation", icon: <Box />, desc: "Advanced rigging and high-fidelity creature performance." },
    { title: "Cinematic Compositing", icon: <Layers />, desc: "Expert multi-pass 3D rendering and deep compositing." },
    { title: "Motion Design", icon: <Move />, desc: "Cutting-edge title sequences and abstract motion art." },
    { title: "Virtual Production", icon: <Video />, desc: "Real-time Unreal Engine workflows for LED volumes." },
    { title: "Tech-Vis", icon: <Aperture />, desc: "Pre-production planning and technical cinematography." },
  ];

  return (
    <section id="services" className="py-32 px-8 bg-[#0F172A]">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20">
          <h2 className="text-[#38BDF8] text-sm font-bold tracking-[0.3em] uppercase mb-4">Core Expertise</h2>
          <h3 className="text-4xl md:text-5xl font-bold text-white tracking-tight">Our Services.</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <motion.div 
              key={i} 
              whileHover={{ scale: 1.02 }}
              className="p-10 rounded-3xl border border-white/5 bg-[#1E293B]/10 hover:bg-[#1E293B]/30 transition-all cursor-default"
            >
              <div className="w-12 h-12 bg-[#38BDF8]/10 text-[#38BDF8] rounded-xl flex items-center justify-center mb-6">
                {s.icon}
              </div>
              <h4 className="text-xl font-bold text-white mb-3">{s.title}</h4>
              <p className="text-[#64748B] text-sm leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// --- MAIN LAYOUT ---
export default function App() {
  return (
    <div className="bg-[#0F172A] min-h-screen font-sans antialiased selection:bg-[#38BDF8] selection:text-[#0F172A]">
      <Navbar />
      <Hero />
      <Services />
      
      <footer className="py-20 border-t border-white/5 bg-[#0F172A]">
        <div className="max-w-7xl mx-auto px-8 flex flex-col md:flex-row justify-between items-center gap-10 text-[#94A3B8]">
          <div className="text-xl font-bold text-white tracking-tighter">
            STUDIO<span className="text-[#38BDF8]">PGL</span>
          </div>
          <p className="text-[10px] uppercase tracking-[0.4em]">
            © 2026 STUDIO PGL • LONDON • TOKYO • NYC
          </p>
        </div>
      </footer>
    </div>
  );
}