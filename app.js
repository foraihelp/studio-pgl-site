import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Layers, Box, Video, Move, Aperture, ChevronRight } from 'lucide-react';

// --- COMPONENTS ---

const Navbar = () => (
  <nav className="fixed top-0 w-full z-50 bg-[#0F172A]/80 backdrop-blur-md border-b border-white/5 px-8 py-4 flex justify-between items-center">
    <div className="text-xl font-bold tracking-tighter text-white">
      STUDIO<span className="text-[#38BDF8]">PGL</span>
    </div>
    <div className="hidden md:flex gap-8 text-sm uppercase tracking-widest text-[#94A3B8]">
      <a href="#work" className="hover:text-white transition-colors">Work</a>
      <a href="#services" className="hover:text-white transition-colors">Services</a>
      <a href="#about" className="hover:text-white transition-colors">About</a>
      <a href="#contact" className="text-[#38BDF8]">Contact</a>
    </div>
  </nav>
);

const Hero = () => (
  <section className="h-screen flex flex-col justify-center items-center text-center px-6 bg-[#0F172A]">
    <motion.h1 
      initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
      className="text-6xl md:text-8xl font-bold text-white tracking-tighter mb-6"
    >
      Crafting Digital <br/> <span className="text-[#38BDF8]">Realities.</span>
    </motion.h1>
    <motion.p 
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
      className="text-[#94A3B8] max-w-2xl text-lg mb-10"
    >
      A premier VFX and Animation powerhouse dedicated to high-fidelity storytelling and technical innovation.
    </motion.p>
    <button className="px-8 py-4 bg-[#38BDF8] text-[#0F172A] font-bold rounded-full hover:bg-white transition-all">
      View Showreel
    </button>
  </section>
);

const Services = () => {
  const list = [
    { title: "VFX", icon: <Zap />, desc: "High-end digital integration and environment builds." },
    { title: "3D Animation", icon: <Box />, desc: "Character rigging and cinematic movement." },
    { title: "Compositing", icon: <Layers />, desc: "Photorealistic multi-pass rendering." },
    { title: "Motion Graphics", icon: <Move />, desc: "Dynamic design and title sequences." },
    { title: "Virtual Production", icon: <Video />, desc: "Real-time LED volume integration." },
    { title: "Color Grading", icon: <Aperture />, desc: "Professional finishing for cinematic tone." },
  ];

  return (
    <section id="services" className="py