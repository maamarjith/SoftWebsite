import React from 'react';
import { motion } from 'motion/react';
import SectionHeading from '../components/SectionHeading';
import { Target, Eye, History, Users } from 'lucide-react';

const About = () => {
  const team = [
    { name: "Amar Jith", role: "Founder & CEO", image: "https://picsum.photos/seed/amar/400/500" },
    { name: "Jane Doe", role: "Head of Engineering", image: "https://picsum.photos/seed/jane/400/500" },
    { name: "John Smith", role: "Lead AI Architect", image: "https://picsum.photos/seed/john/400/500" },
    { name: "Alice Wang", role: "UX Design Director", image: "https://picsum.photos/seed/alice/400/500" },
  ];

  const timeline = [
    { year: "2020", title: "The Beginning", description: "AmarSoft was founded with a vision to simplify complex software engineering." },
    { year: "2022", title: "Global Expansion", description: "Opened offices in 3 countries and scaled our team to 20+ experts." },
    { year: "2024", title: "AI Revolution", description: "Launched our proprietary AI framework for enterprise automation." },
    { year: "2026", title: "The Future", description: "Continuing to build the next generation of intelligent software." },
  ];

  return (
    <div className="pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero */}
        <div className="mb-32">
          <SectionHeading title="Our Story & Vision" subtitle="About AmarSoft" />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6 text-white/60 text-lg leading-relaxed"
            >
              <p>
                Founded in 2020, AmarSoft has quickly become a leader in premium software development. We believe that technology should be an enabler, not a barrier. Our mission is to build software that is not only powerful but also intuitive and beautiful.
              </p>
              <p>
                We specialize in solving complex business problems through innovative engineering. Whether it's a high-performance web application, a custom AI model, or a scalable cloud infrastructure, we deliver excellence at every step.
              </p>
              <div className="grid grid-cols-2 gap-8 pt-8">
                <div className="glass p-6 rounded-2xl">
                  <Target className="text-brand-primary mb-4" size={32} />
                  <h4 className="font-display font-bold mb-2">Our Mission</h4>
                  <p className="text-sm">To empower businesses through intelligent technology.</p>
                </div>
                <div className="glass p-6 rounded-2xl">
                  <Eye className="text-brand-secondary mb-4" size={32} />
                  <h4 className="font-display font-bold mb-2">Our Vision</h4>
                  <p className="text-sm">To be the world's most trusted partner for software innovation.</p>
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-brand-primary/20 to-brand-secondary/20 rounded-[3rem] blur-3xl -z-10"></div>
              <img
                src="https://picsum.photos/seed/office/800/600"
                alt="Our Office"
                className="rounded-[3rem] shadow-2xl border border-white/10"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </div>
        </div>

        {/* Timeline */}
        <div className="mb-32">
          <SectionHeading title="Our Journey" subtitle="Timeline" centered />
          <div className="relative">
            <div className="absolute left-1/2 -translate-x-1/2 h-full w-px bg-white/10 hidden md:block"></div>
            <div className="space-y-12">
              {timeline.map((item, index) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className={`flex flex-col md:flex-row items-center ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
                >
                  <div className="md:w-1/2 px-8 text-center md:text-left">
                    <div className={`inline-block px-4 py-1 rounded-full glass text-brand-primary font-bold mb-4 ${index % 2 === 0 ? 'md:float-right' : ''}`}>
                      {item.year}
                    </div>
                    <h4 className={`text-2xl font-display font-bold mb-2 clear-both ${index % 2 === 0 ? 'md:text-right' : ''}`}>{item.title}</h4>
                    <p className={`text-white/50 ${index % 2 === 0 ? 'md:text-right' : ''}`}>{item.description}</p>
                  </div>
                  <div className="w-4 h-4 rounded-full bg-brand-primary border-4 border-[#030303] relative z-10 hidden md:block"></div>
                  <div className="md:w-1/2"></div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Team */}
        <div>
          <SectionHeading title="Meet the Experts" subtitle="Our Team" centered />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group"
              >
                <div className="relative overflow-hidden rounded-[2rem] mb-6 aspect-[4/5]">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#030303] via-transparent to-transparent opacity-60"></div>
                </div>
                <h4 className="text-xl font-display font-bold">{member.name}</h4>
                <p className="text-brand-primary text-sm font-medium">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
