import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
const navItems = [
'Home',
'About',
'Projects',
'Experience',
'Skills',
'Contact'];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('Home');
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      const sections = navItems.map((item) => item.toLowerCase());
      for (const section of sections.reverse()) {
        const el = document.getElementById(section);
        if (el && window.scrollY >= el.offsetTop - 100) {
          setActiveSection(section.charAt(0).toUpperCase() + section.slice(1));
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  const scrollTo = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id.toLowerCase());
    if (el) {
      window.scrollTo({
        top: el.offsetTop - 80,
        behavior: 'smooth'
      });
    }
  };
  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-[#f8fafc]/90 backdrop-blur-md border-b border-[#e2e8f0] py-4' : 'bg-transparent py-6'}`}>
      
      <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">
        <motion.div
          initial={{
            opacity: 0,
            x: -20
          }}
          animate={{
            opacity: 1,
            x: 0
          }}
          className="text-3xl font-display font-semibold italic tracking-tight cursor-pointer leading-none"
          onClick={() => scrollTo('Home')}>
          
          <span className="text-[#0f172a]">RJAY</span>
          <span className="text-[#6366f1]">.</span>
        </motion.div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-8">
          {navItems.map((item, i) =>
          <motion.button
            key={item}
            initial={{
              opacity: 0,
              y: -10
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            transition={{
              delay: i * 0.1
            }}
            onClick={() => scrollTo(item)}
            className={`text-sm font-medium transition-colors relative ${activeSection === item ? 'text-[#6366f1]' : 'text-[#64748b] hover:text-[#1e293b]'}`}>
            
              {item}
              {activeSection === item &&
            <motion.div
              layoutId="activeNav"
              className="absolute -bottom-2 left-0 right-0 h-0.5 bg-[#6366f1] rounded-full" />

            }
            </motion.button>
          )}
        </nav>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-[#0f172a]"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen &&
      <motion.div
        initial={{
          opacity: 0,
          height: 0
        }}
        animate={{
          opacity: 1,
          height: 'auto'
        }}
        className="md:hidden bg-[#f8fafc] border-b border-[#e2e8f0] px-6 py-4">
        
          <div className="flex flex-col space-y-4">
            {navItems.map((item) =>
          <button
            key={item}
            onClick={() => scrollTo(item)}
            className={`text-left text-lg font-medium ${activeSection === item ? 'text-[#6366f1]' : 'text-[#64748b]'}`}>
            
                {item}
              </button>
          )}
          </div>
        </motion.div>
      }
    </header>);

}