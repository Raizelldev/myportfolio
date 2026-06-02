import React from 'react';
import { motion } from 'framer-motion';
import { Wrench, Lightbulb } from 'lucide-react';
type SkillCategory = {
  title: string;
  icon: React.ReactNode;
  skills: string[];
  display?: 'list' | 'tags';
};
const skillCategories: SkillCategory[] = [
{
  title: 'Tools',
  icon: <Wrench size={24} />,
  skills: ['Git & GitHub', 'VS Code', 'Figma', 'Canva', 'Vercel']
},
{
  title: 'Development & Creative',
  icon: <Lightbulb size={24} />,
  skills: [
  'AI-Assisted Development Tools',
  'AI-Assisted Web Development',
  'Video Editing',
  'Graphic Design'],

  display: 'tags'
}];

export function Skills() {
  return (
    <section id="skills" className="py-24 relative bg-[#f8fafc]">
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
          className="mb-16">
          
          <div className="flex items-center space-x-4 mb-4">
            <span className="text-[#6366f1] text-sm tracking-[0.2em] uppercase font-medium">
              04 — Expertise
            </span>
            <div className="h-px bg-[#e2e8f0] flex-grow" />
          </div>
          <h2 className="font-display text-5xl md:text-6xl text-[#0f172a] font-medium">
            Skills &{' '}
            <span className="italic text-[#6366f1] font-normal">
              Capabilities
            </span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) =>
          <motion.div
            key={index}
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
              delay: index * 0.1
            }}
            className="bg-white border border-[#e2e8f0] rounded-2xl p-6 hover:border-[#6366f1]/50 transition-colors group shadow-sm">
            
              <div className="w-12 h-12 bg-[#e0e7ff] rounded-xl flex items-center justify-center text-[#6366f1] mb-6 group-hover:scale-110 transition-transform">
                {category.icon}
              </div>
              <h3 className="font-display text-2xl font-semibold text-[#0f172a] mb-4">
                {category.title}
              </h3>

              {category.display === 'tags' ?
            <div className="flex flex-wrap gap-2 pt-2 border-t border-[#e2e8f0]">
                  {category.skills.map((skill, i) =>
              <span
                key={i}
                className="inline-block px-3 py-1.5 mt-2 text-sm text-[#1e293b] bg-[#f8fafc] border border-[#e2e8f0] rounded-md hover:border-[#6366f1]/40 transition-colors">
                
                      {skill}
                    </span>
              )}
                </div> :

            <ul className="space-y-3">
                  {category.skills.map((skill, i) =>
              <li key={i} className="flex items-center text-[#64748b]">
                      <span className="w-1.5 h-1.5 bg-[#6366f1] rounded-full mr-3 opacity-70" />
                      {skill}
                    </li>
              )}
                </ul>
            }
            </motion.div>
          )}
        </div>
      </div>
    </section>);

}