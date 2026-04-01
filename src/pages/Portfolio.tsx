import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import SectionHeading from '../components/SectionHeading';
import { ExternalLink, Github } from 'lucide-react';

const Portfolio = () => {
  const [filter, setFilter] = useState('All');

  const categories = ['All', 'Web', 'Mobile', 'AI', 'Cloud'];

  const projects = [
    { id: 1, title: "EcoTrack AI", category: "AI", image: "https://picsum.photos/seed/eco/800/600", tech: ["Python", "TensorFlow", "React"], desc: "AI-powered sustainability tracking platform for enterprises." },
    { id: 2, title: "FinStream", category: "Web", image: "https://picsum.photos/seed/fin/800/600", tech: ["Next.js", "Node.js", "PostgreSQL"], desc: "Real-time financial dashboard with predictive analytics." },
    { id: 3, title: "HealthSync", category: "Mobile", image: "https://picsum.photos/seed/health/800/600", tech: ["React Native", "Firebase"], desc: "Comprehensive health monitoring app for iOS and Android." },
    { id: 4, title: "CloudGuard", category: "Cloud", image: "https://picsum.photos/seed/cloud/800/600", tech: ["AWS", "Terraform", "Go"], desc: "Automated security compliance tool for cloud infrastructure." },
    { id: 5, title: "VibeChat", category: "Web", image: "https://picsum.photos/seed/chat/800/600", tech: ["Socket.io", "React", "Express"], desc: "Real-time collaborative workspace for creative teams." },
    { id: 6, title: "Visionary", category: "AI", image: "https://picsum.photos/seed/vision/800/600", tech: ["PyTorch", "OpenCV", "FastAPI"], desc: "Computer vision solution for industrial quality control." },
  ];

  const filteredProjects = filter === 'All' ? projects : projects.filter(p => p.category === filter);

  return (
    <div className="pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading title="Our Recent Work" subtitle="Portfolio" centered />

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                filter === cat ? 'bg-brand-primary text-white' : 'glass text-white/60 hover:bg-white/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="group relative glass rounded-[2rem] overflow-hidden"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#030303] via-[#030303]/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                  <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <span className="text-brand-primary text-xs font-bold uppercase tracking-widest mb-2 block">{project.category}</span>
                    <h3 className="text-2xl font-display font-bold mb-2">{project.title}</h3>
                    <p className="text-white/60 text-sm mb-6">{project.desc}</p>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.tech.map(t => (
                        <span key={t} className="text-[10px] px-2 py-1 rounded-md bg-white/10 text-white/80">{t}</span>
                      ))}
                    </div>
                    <div className="flex space-x-4">
                      <a href="#" className="w-10 h-10 rounded-full bg-brand-primary flex items-center justify-center hover:scale-110 transition-transform">
                        <ExternalLink size={18} />
                      </a>
                      <a href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:scale-110 transition-transform">
                        <Github size={18} />
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
};

export default Portfolio;
