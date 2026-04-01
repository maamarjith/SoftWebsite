import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Code2, Globe, Smartphone, Cpu, Cloud, Settings, CheckCircle2, Star, Users, Briefcase, Trophy } from 'lucide-react';
import { Link } from 'react-router-dom';
import SectionHeading from '../components/SectionHeading';

const Home = () => {
  const services = [
    { title: "Web Development", description: "Modern, scalable web applications built with React, Angular, and Node.js.", icon: Globe, color: "from-blue-500 to-cyan-500" },
    { title: "Mobile Apps", description: "Native and cross-platform mobile solutions for iOS and Android.", icon: Smartphone, color: "from-purple-500 to-pink-500" },
    { title: "AI & Machine Learning", description: "Custom AI models and data analytics to power your business intelligence.", icon: Cpu, color: "from-orange-500 to-red-500" },
    { title: "Cloud Solutions", description: "Secure cloud infrastructure, migration, and serverless architecture.", icon: Cloud, color: "from-green-500 to-emerald-500" },
  ];

  const stats = [
    { label: "Projects Completed", value: "250+", icon: Briefcase },
    { label: "Happy Clients", value: "120+", icon: Users },
    { label: "Success Rate", value: "99%", icon: Trophy },
    { label: "Team Experts", value: "45+", icon: Settings },
  ];

  const testimonials = [
    { name: "Sarah Johnson", role: "CEO at TechFlow", content: "AmarSoft transformed our legacy systems into a modern cloud-native platform. Their expertise in AI is unmatched.", avatar: "https://picsum.photos/seed/sarah/100/100" },
    { name: "Michael Chen", role: "CTO at InnovateX", content: "The mobile app they built for us has seen a 40% increase in user engagement. Truly a premium partner.", avatar: "https://picsum.photos/seed/michael/100/100" },
  ];

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/4 -left-20 w-96 h-96 bg-brand-primary/20 rounded-full blur-[120px] animate-pulse-slow"></div>
          <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-brand-secondary/20 rounded-full blur-[120px] animate-pulse-slow delay-1000"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="inline-flex items-center space-x-2 px-4 py-2 rounded-full glass mb-8"
            >
              <span className="w-2 h-2 bg-brand-primary rounded-full animate-pulse"></span>
              <span className="text-xs font-bold tracking-widest uppercase text-white/70">Next-Gen Software Solutions</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-6xl md:text-8xl font-display font-bold tracking-tight mb-8 leading-[0.9]"
            >
              Building <span className="text-gradient">Intelligent</span> Software for Tomorrow
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-xl text-white/60 mb-12 leading-relaxed max-w-2xl"
            >
              We empower businesses with cutting-edge technology, from custom AI solutions to scalable cloud infrastructure. Your vision, our engineering.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6"
            >
              <Link to="/contact" className="btn-primary flex items-center justify-center group">
                Get Started
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
              </Link>
              <Link to="/services" className="btn-secondary flex items-center justify-center">
                View Services
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Floating Code Snippet / Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="hidden lg:block absolute right-0 top-1/2 -translate-y-1/2 w-1/3"
        >
          <div className="glass p-6 rounded-2xl border-l-4 border-l-brand-primary transform rotate-6 hover:rotate-0 transition-transform duration-500">
            <div className="flex space-x-2 mb-4">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
            </div>
            <pre className="font-mono text-sm text-brand-primary/80 leading-relaxed">
              <code>{`const AmarSoft = {
  mission: "Innovate",
  tech: ["AI", "Cloud", "Web"],
  build: (vision) => {
    return future(vision);
  }
};

AmarSoft.build("Success");`}</code>
            </pre>
          </div>
        </motion.div>
      </section>

      {/* Services Preview */}
      <section className="py-32 bg-[#050505]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Our Core Expertise" subtitle="What We Do" />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass p-8 rounded-3xl group hover:bg-white/10 transition-all duration-500"
              >
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  <service.icon className="text-white" size={28} />
                </div>
                <h3 className="text-xl font-display font-bold mb-4">{service.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed mb-6">
                  {service.description}
                </p>
                <Link to="/services" className="text-brand-primary text-sm font-bold flex items-center group/link">
                  Learn More
                  <ArrowRight className="ml-2 group-hover/link:translate-x-1 transition-transform" size={16} />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-32 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-12">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-6">
                  <stat.icon className="text-brand-primary" size={24} />
                </div>
                <div className="text-4xl md:text-5xl font-display font-bold mb-2">{stat.value}</div>
                <div className="text-white/40 text-sm uppercase tracking-widest font-bold">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-32 bg-[#050505]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Trusted by Industry Leaders" subtitle="Testimonials" centered />
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonials.map((t, index) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="glass p-10 rounded-3xl relative"
              >
                <Star className="text-brand-primary absolute top-10 right-10 opacity-20" size={40} />
                <p className="text-xl text-white/80 italic mb-8 leading-relaxed">
                  "{t.content}"
                </p>
                <div className="flex items-center space-x-4">
                  <img src={t.avatar} alt={t.name} className="w-14 h-14 rounded-full object-cover border-2 border-brand-primary/30" referrerPolicy="no-referrer" />
                  <div>
                    <h4 className="font-display font-bold">{t.name}</h4>
                    <p className="text-white/40 text-sm">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="glass p-12 md:p-20 rounded-[3rem] text-center relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-brand-primary/10 to-brand-secondary/10 -z-10"></div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-6xl font-display font-bold mb-8"
            >
              Ready to Build the <span className="text-gradient">Future</span>?
            </motion.h2>
            <p className="text-white/60 text-lg mb-12 max-w-2xl mx-auto leading-relaxed">
              Join dozens of successful companies that have scaled their business with AmarSoft's premium software solutions.
            </p>
            <Link to="/contact" className="btn-primary inline-flex items-center">
              Start Your Project
              <ArrowRight className="ml-2" size={20} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
