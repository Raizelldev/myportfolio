import React from 'react';
import { motion } from 'framer-motion';
type ExperienceItem = {
  role: string;
  company: string;
  location?: string;
  date: string;
  dotColor: string;
};
const experiences: ExperienceItem[] = [
{
  role: 'Part-time Graphic Designer',
  company: 'Association of Computer Science Students',
  date: '2024-2025',
  dotColor: '#6366f1'
},
{
  role: 'Part- time Web Developer',
  company: 'Online Freelance Projects',
  location: 'Tandag City',
  date: '2025-2026',
  dotColor: '#0284c7'
}];

export function Experience() {
  return (
    <section id="experience" className="py-24 relative bg-[#f8fafc]">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-3 gap-12 items-start">
          {/* Left: Heading */}
          <motion.div
            initial={{
              opacity: 0,
              y: 20
            }}
            whileInView={{
              opacity: 1,
              y: 0
            }}
            viewport={{
              once: true
            }}
            className="md:col-span-1">
            
            <div className="flex items-center space-x-3 mb-4">
              <div className="h-px bg-[#6366f1] w-8" />
              <span className="text-[#6366f1] text-sm tracking-[0.2em] uppercase font-medium">
                03 — Part-Time Experience
              </span>
            </div>
            <h2 className="font-display text-6xl md:text-7xl font-bold text-[#0f172a] leading-none">
              Exp
              <span className="italic text-[#6366f1] font-bold">erience</span>
            </h2>
          </motion.div>

          {/* Right: Timeline */}
          <div className="md:col-span-2 relative pt-2">
            {/* Vertical line connecting dots */}
            <div className="absolute left-[5px] top-4 bottom-8 w-px bg-[#e2e8f0]" />

            <div className="space-y-12">
              {experiences.map((exp, index) =>
              <motion.div
                key={index}
                initial={{
                  opacity: 0,
                  x: 20
                }}
                whileInView={{
                  opacity: 1,
                  x: 0
                }}
                viewport={{
                  once: true
                }}
                transition={{
                  delay: index * 0.15
                }}
                className="relative grid grid-cols-[auto_1fr] gap-6 md:gap-10 items-start">
                
                  {/* Date column with dot */}
                  <div className="flex items-center space-x-3 pt-1 min-w-[120px]">
                    <span
                    className="w-2.5 h-2.5 rounded-full ring-4 ring-[#f8fafc] shrink-0"
                    style={{
                      backgroundColor: exp.dotColor
                    }} />
                  
                    <span className="text-[#64748b] font-medium text-sm whitespace-nowrap">
                      {exp.date}
                    </span>
                  </div>

                  {/* Content column */}
                  <div>
                    <h3 className="font-sans text-xl font-bold text-[#0f172a] mb-1">
                      {exp.role}
                    </h3>
                    <p className="text-[#64748b] leading-relaxed">
                      {exp.company}
                    </p>
                    {exp.location &&
                  <p className="text-[#94a3b8] text-sm mt-1">
                        {exp.location}
                      </p>
                  }
                  </div>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>);

}