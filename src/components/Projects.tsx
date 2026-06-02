import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Code2, Palette } from 'lucide-react';
type Project = {
  type: 'web' | 'graphic';
  title: string;
  category: string;
  date: string;
  description: string;
  link: string;
  theme: 'gold' | 'sage';
  image?: string;
};
const projects: Project[] = [
{
  type: 'web',
  title: "Tevor's BarberShop",
  category: 'BOOKING SYSTEM',
  date: 'May 30, 2026',
  description:
  'A comprehensive booking system designed to streamline appointments and manage barbershop operations efficiently.',
  link: 'https://tevor.vercel.app/',
  theme: 'gold',
  image: "/tevor.png"
},
{
  type: 'web',
  title: 'MindBalance',
  category: 'SELF AWARENESS',
  date: 'February 02, 2026',
  description:
  'A self-awareness web application focused on mental well-being and personal tracking.',
  link: 'https://mindbalancev2.vercel.app/',
  theme: 'sage',
  image: "/mind.png"
},
{
  type: 'graphic',
  title: 'CITE Recruitment',
  category: 'POSTER DESIGN',
  date: 'April 15, 2026',
  description:
  'Promotional poster for the BS Computer Science program at NEMSU, highlighting career opportunities and the curriculum.',
  link: '#',
  theme: 'gold',
  image: "/image.png"

},
{
  type: 'graphic',
  title: 'Good Friday Service',
  category: 'EVENT POSTER',
  date: 'March 28, 2026',
  description:
  'A solemn poster designed for the Good Friday service at San Nicolas De Tolentino, Rosario, Tandag City.',
  link: '#',
  theme: 'sage',
  image: "/image1.png"

},
{
  type: 'graphic',
  title: 'Green Strategy',
  category: 'ENVIRONMENTAL CAMPAIGN',
  date: 'January 12, 2026',
  description:
  'Environmental awareness campaign poster promoting eco-friendly practices and sustainable living.',
  link: '#',
  theme: 'sage',
  image: "/image2.png"

}];

export function Projects() {
  return (
    <section id="projects" className="py-24 relative bg-[#f8fafc]">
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
              02 — Selected Work
            </span>
            <div className="h-px bg-[#e2e8f0] flex-grow" />
          </div>
          <h2 className="font-display text-5xl md:text-6xl text-[#0f172a] font-medium">
            Featured{' '}
            <span className="italic text-[#6366f1] font-normal">Projects</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => {
            const isGold = project.theme === 'gold';
            const Icon = project.type === 'graphic' ? Palette : Code2;
            return (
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
                  delay: index * 0.08
                }}
                className={`border rounded-2xl p-6 transition-all duration-300 group hover:-translate-y-1 shadow-sm hover:shadow-lg flex flex-col ${isGold ? 'bg-[#f0f4ff] border-[#e0e7ff]' : 'bg-white border-[#e2e8f0]'}`}>
                
                {/* Image preview for graphic projects */}
                {project.image &&
                <div className="relative rounded-xl overflow-hidden mb-5 aspect-[3/4] bg-[#f1f5f9]">
                    <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  
                  </div>
                }

                <div className="flex justify-between items-start mb-5">
                  <div
                    className={`p-2.5 rounded-xl ${isGold ? 'bg-[#e0e7ff] text-[#6366f1]' : 'bg-[#e0f2fe] text-[#0284c7]'}`}>
                    
                    <Icon size={20} strokeWidth={2} />
                  </div>
                  <div className="px-3 py-1 rounded-full border border-[#e2e8f0] bg-white text-[#64748b] text-xs font-medium">
                    {project.date}
                  </div>
                </div>

                <div
                  className={`text-xs font-bold tracking-[0.15em] mb-2 ${isGold ? 'text-[#6366f1]' : 'text-[#0284c7]'}`}>
                  
                  {project.category}
                </div>

                <h3 className="font-display text-2xl font-semibold text-[#0f172a] mb-3 leading-tight">
                  {project.title}
                </h3>

                <p className="text-[#64748b] mb-6 leading-relaxed text-sm flex-grow">
                  {project.description}
                </p>

                <div className="pt-4 border-t border-[#e2e8f0]">
                  <a
                    href={project.link}
                    className="inline-flex items-center space-x-2 text-[#0f172a] font-medium hover:text-[#6366f1] transition-colors text-sm">
                    
                    <span>View Project</span>
                    <ExternalLink size={14} />
                  </a>
                </div>
              </motion.div>);

          })}
        </div>
      </div>
    </section>);

}