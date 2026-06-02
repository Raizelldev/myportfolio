import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown, Mail, MapPin } from 'lucide-react';
export function Hero() {
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({
      behavior: 'smooth'
    });
  };
  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({
      behavior: 'smooth'
    });
  };
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      
      {/* Background elements */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#6366f1]/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-[#64748b]/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 grid md:grid-cols-2 gap-12 items-center relative z-10">
        <motion.div
          initial={{
            opacity: 0,
            y: 30
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          transition={{
            duration: 0.8
          }}>
          
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white border border-[#e2e8f0] text-[#64748b] text-sm font-medium mb-6 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-[#6366f1] animate-pulse" />
            <span>Available for opportunities</span>
          </div>

          <h1 className="font-display text-[#0f172a] mb-6 leading-[0.95] tracking-tight">
            <span className="block text-5xl md:text-7xl font-bold">
              Roilan Jay A.
            </span>
            <span className="block text-6xl md:text-8xl font-bold italic text-[#6366f1] mt-1">
              Ocon<span className="text-[#64748b] not-italic">.</span>
            </span>
          </h1>

          <div className="flex flex-wrap items-center gap-3 mb-8">
            <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-[#e0e7ff] text-[#1e293b] text-sm font-medium">
              BS-Computer Science
            </span>
            <span className="inline-flex items-center text-[#64748b] text-sm">
              <MapPin size={16} className="mr-1.5 text-[#6366f1]" />
              Tandag City, Philippines
            </span>
          </div>

          <p className="text-lg text-[#64748b] mb-8 max-w-lg leading-relaxed">
            Aspiring Developer building efficient, user-centric web applications
            and exploring AI-assisted development.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <button
              onClick={scrollToProjects}
              className="px-7 py-3.5 bg-[#6366f1] hover:bg-[#4f46e5] text-white rounded-full font-medium transition-all flex items-center space-x-2 group shadow-md">
              
              <span>View Projects</span>
              <ArrowRight
                size={18}
                className="group-hover:translate-x-1 transition-transform" />
              
            </button>
            <button
              onClick={scrollToContact}
              className="px-7 py-3.5 bg-white border border-[#e2e8f0] hover:border-[#0f172a] text-[#0f172a] rounded-full font-medium transition-all flex items-center space-x-2 shadow-sm">
              
              <Mail size={18} />
              <span>Contact Me</span>
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={{
            opacity: 0,
            scale: 0.9
          }}
          animate={{
            opacity: 1,
            scale: 1
          }}
          transition={{
            duration: 0.8,
            delay: 0.2
          }}
          className="relative flex justify-center md:justify-end">
          
          <div className="relative w-72 h-72 md:w-96 md:h-96">
            {/* Decorative frame */}
            <div className="absolute inset-0 border-2 border-[#6366f1]/40 rounded-2xl rotate-6 transition-transform hover:rotate-12 duration-500" />
            <div className="absolute inset-0 border-2 border-[#64748b]/40 rounded-2xl -rotate-3 transition-transform hover:-rotate-6 duration-500" />

            {/* Image container */}
            <div className="absolute inset-0 rounded-2xl overflow-hidden bg-white warm-shadow z-10 border border-[#e2e8f0]">
              <img
                src="/ChatGPT_Image_May_23,_2026,_12_10_32_PM.png"
                alt="Roilan Jay A. Ocon"
                className="w-full h-full object-cover object-top" />
              
              <div className="absolute inset-0 bg-gradient-to-t from-[#f8fafc]/40 via-transparent to-transparent" />
            </div>
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{
          opacity: 0
        }}
        animate={{
          opacity: 1
        }}
        transition={{
          delay: 1.5,
          duration: 1
        }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center text-[#64748b]">
        
        <span className="text-xs uppercase tracking-[0.2em] mb-2 font-medium">
          Scroll
        </span>
        <motion.div
          animate={{
            y: [0, 10, 0]
          }}
          transition={{
            repeat: Infinity,
            duration: 2
          }}>
          
          <ChevronDown size={20} />
        </motion.div>
      </motion.div>
    </section>);

}