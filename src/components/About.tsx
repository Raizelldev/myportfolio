import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, MapPin } from 'lucide-react';
export function About() {
  return (
    <section id="about" className="py-24 relative bg-[#f1f5f9]">
      <div className="container mx-auto px-6 md:px-12">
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
          className="mb-12">
          
          <div className="flex items-center space-x-4 mb-4">
            <span className="text-[#6366f1] text-sm tracking-[0.2em] uppercase font-medium">
              01 — Background
            </span>
            <div className="h-px bg-[#cbd5e1] flex-grow" />
          </div>
          <h2 className="font-display text-5xl md:text-6xl text-[#0f172a] font-medium">
            Back
            <span className="italic text-[#6366f1] font-normal">ground</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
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
            transition={{
              delay: 0.1
            }}>
            
            <p className="text-lg text-[#64748b] leading-relaxed mb-6">
              I am a Computer Science student passionate about building useful
              web applications and exploring AI-assisted development. Dedicated
              to continuous learning and creating efficient, user-centric
              software solutions.
            </p>
            <p className="text-lg text-[#64748b] leading-relaxed">
              My journey in tech is driven by a curiosity to understand how
              things work under the hood and a desire to build tools that make a
              positive impact. When I'm not coding, I'm usually exploring new
              frameworks or reading up on the latest in AI.
            </p>
          </motion.div>

          <motion.div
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
              delay: 0.2
            }}
            className="bg-white border border-[#e2e8f0] border-l-4 border-l-[#6366f1] rounded-2xl p-8 relative overflow-hidden group shadow-sm">
            
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#e0e7ff] rounded-bl-full transition-transform group-hover:scale-110" />

            <div className="flex items-center space-x-3 mb-6 relative z-10">
              <div className="text-[#6366f1]">
                <GraduationCap size={24} />
              </div>
              <h3 className="text-sm font-bold text-[#0f172a] uppercase tracking-[0.2em] font-sans">
                Education
              </h3>
            </div>

            <div className="space-y-4 relative z-10">
              <div>
                <h4 className="font-display text-2xl font-semibold text-[#0f172a] leading-tight">
                  North Eastern Mindanao State University
                </h4>
                <p className="text-[#64748b] font-medium mt-2 italic font-display text-lg">
                  Undergraduate • Computer Science
                </p>
              </div>

              <div className="flex items-center text-[#64748b] space-x-2 text-sm">
                <MapPin size={16} />
                <span>Tandag City, Surigao Del Sur, Philippines</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>);

}