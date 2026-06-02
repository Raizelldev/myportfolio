import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Facebook, MapPin, Phone } from 'lucide-react';
export function Contact() {
  const contactMethods = [
  {
    icon: <Mail size={24} />,
    label: 'Email',
    value: 'oconroilanjayy@gmail.com',
    href: 'mailto:oconroilanjayy@gmail.com',
    
  },
  {
    icon: <Facebook size={24} />,
    label: 'Facebook',
    value: 'Roilan Jay',
    href: 'https://facebook.com'
  },
  {
    icon: <Phone size={24} />,
    label: 'Phone',
    value: '09469427166',
    href: 'tel:09469427166'
  },
  {
    icon: <MapPin size={24} />,
    label: 'Location',
    value: 'Tandag City, Philippines',
    href: null
  }];

  return (
    <section id="contact" className="py-24 relative bg-[#f1f5f9]">
      <div className="container mx-auto px-6 md:px-12 max-w-5xl">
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
          className="mb-16 text-center">
          
          <div className="flex items-center justify-center space-x-4 mb-4">
            <div className="h-px bg-[#cbd5e1] w-12" />
            <span className="text-[#6366f1] text-sm tracking-[0.2em] uppercase font-medium">
              05 — Connect
            </span>
            <div className="h-px bg-[#cbd5e1] w-12" />
          </div>
          <h2 className="font-display text-5xl md:text-6xl text-[#0f172a] font-medium">
            Get In{' '}
            <span className="italic text-[#6366f1] font-normal">Touch</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{
              opacity: 0,
              x: -20
            }}
            whileInView={{
              opacity: 1,
              x: 0
            }}
            viewport={{
              once: true
            }}>
            
            <h3 className="font-display text-3xl font-semibold text-[#0f172a] mb-4 leading-tight">
              Let's build something{' '}
              <span className="italic text-[#6366f1]">together.</span>
            </h3>
            <p className="text-[#64748b] mb-8 leading-relaxed">
              I'm currently looking for new opportunities, internships, or
              freelance projects. Whether you have a question or just want to
              say hi, I'll try my best to get back to you!
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {contactMethods.map((method, index) => {
                const Content = () =>
                <>
                    <div className="text-[#6366f1] mb-3">{method.icon}</div>
                    <h4 className="text-xs font-medium text-[#64748b] mb-1 uppercase tracking-wider">
                      {method.label}
                    </h4>
                    <p className="text-sm text-[#0f172a] font-medium truncate">
                      {method.value}
                    </p>
                  </>;

                const className =
                'bg-white border border-[#e2e8f0] p-6 rounded-xl hover:border-[#6366f1]/50 transition-colors flex flex-col items-start shadow-sm';
                return method.href ?
                <a
                  key={index}
                  href={method.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={className}>
                  
                    <Content />
                  </a> :

                <div key={index} className={className}>
                    <Content />
                  </div>;

              })}
            </div>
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
            className="bg-white border border-[#e2e8f0] p-8 rounded-2xl shadow-sm">
            
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label
                  htmlFor="name"
                  className="block text-xs font-medium text-[#64748b] mb-2 uppercase tracking-wider">
                  
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  className="w-full bg-[#f8fafc] border border-[#e2e8f0] rounded-lg px-4 py-3 text-[#0f172a] focus:outline-none focus:border-[#6366f1] transition-colors"
                  placeholder="John Doe" />
                
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="block text-xs font-medium text-[#64748b] mb-2 uppercase tracking-wider">
                  
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  className="w-full bg-[#f8fafc] border border-[#e2e8f0] rounded-lg px-4 py-3 text-[#0f172a] focus:outline-none focus:border-[#6366f1] transition-colors"
                  placeholder="john@example.com" />
                
              </div>
              <div>
                <label
                  htmlFor="message"
                  className="block text-xs font-medium text-[#64748b] mb-2 uppercase tracking-wider">
                  
                  Message
                </label>
                <textarea
                  id="message"
                  rows={4}
                  className="w-full bg-[#f8fafc] border border-[#e2e8f0] rounded-lg px-4 py-3 text-[#0f172a] focus:outline-none focus:border-[#6366f1] transition-colors resize-none"
                  placeholder="Hello Roilan...">
                </textarea>
              </div>
              <button
                type="submit"
                className="w-full bg-[#6366f1] hover:bg-[#4f46e5] text-white font-medium py-3 rounded-lg transition-colors shadow-sm">
                
                Send Message
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>);

}