import React from 'react';
import { ArrowUp } from 'lucide-react';
export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };
  return (
    <footer className="bg-[#f1f5f9] border-t border-[#cbd5e1] py-8 relative">
      <div className="container mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between">
        <div className="text-2xl font-display font-semibold italic tracking-tight mb-4 md:mb-0">
          <span className="text-[#0f172a]">RJAY</span>
          <span className="text-[#6366f1]">.</span>
        </div>

        <p className="text-[#64748b] text-sm text-center md:text-left mb-4 md:mb-0">
          © 2026 Roilan Jay A. Ocon. All rights reserved.
        </p>

        <button
          onClick={scrollToTop}
          className="p-3 bg-white border border-[#e2e8f0] hover:border-[#6366f1] text-[#64748b] hover:text-[#6366f1] rounded-lg transition-colors group shadow-sm"
          aria-label="Scroll to top">
          
          <ArrowUp
            size={20}
            className="group-hover:-translate-y-1 transition-transform" />
          
        </button>
      </div>
    </footer>);

}