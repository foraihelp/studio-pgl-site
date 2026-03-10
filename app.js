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
      <div className="flex flex-col md:flex-row gap