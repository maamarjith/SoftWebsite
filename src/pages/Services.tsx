import React from 'react';
import { motion } from 'motion/react';
import SectionHeading from '../components/SectionHeading';
import { Globe, Smartphone, Cpu, Cloud, Settings, Shield, Zap, BarChart } from 'lucide-react';

const Services = () => {
  const services = [
    {
      title: "Web Development",
      icon: Globe,
      description: "We build high-performance, responsive web applications using modern frameworks like React, Angular, and Next.js.",
      features: ["Single Page Applications", "E-commerce Solutions", "Progressive Web Apps", "Custom CMS Development"],
      color: "from-blue-500 to-cyan-500"
    },
    {
      title: "AI & Machine Learning",
      icon: Cpu,
      description: "Leverage the power of AI to automate processes and gain deep insights from your data.",
      features: ["Natural Language Processing", "Computer Vision", "Predictive Analytics", "Custom LLM Integration"],
      color: "from-purple-500 to-pink-500"
    },
    {
      title: "Cloud Infrastructure",
      icon: Cloud,
      description: "Scalable and secure cloud solutions tailored to your business needs on AWS, Azure, or GCP.",
      features: ["Cloud Migration", "Serverless Architecture", "Kubernetes & Docker", "Cloud Security Audits"],
      color: "from-green-500 to-emerald-500"
    },
    {
      title: "Mobile App Development",
      icon: Smartphone,
      description: "Native and cross-platform mobile apps that provide seamless user experiences.",
      features: ["iOS & Android Apps", "React Native / Flutter", "Mobile UI/UX Design", "App Store Optimization"],
      color: "from-orange-500 to-red-500"
    },
    {
      title: "DevOps & Automation",
      icon: Settings,
      description: "Streamline your development lifecycle with automated CI/CD pipelines and IaC.",
      features: ["CI/CD Implementation", "Infrastructure as Code", "Monitoring & Logging", "Performance Optimization"],
      color: "from-indigo-500 to-blue-500"
    },
    {
      title: "Cybersecurity",
      icon: Shield,
      description: "Protect your digital assets with our comprehensive security services.",
      features: ["Penetration Testing", "Security Compliance", "Identity Management", "Threat Detection"],
      color: "from-red-500 to-rose-500"
    }
  ];

  return (
    <div className="pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading title="Comprehensive Tech Solutions" subtitle="Our Services" centered />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass p-10 rounded-[2.5rem] group hover:bg-white/10 transition-all duration-500"
            >
              <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-8 group-hover:scale-110 transition-transform`}>
                <service.icon className="text-white" size={32} />
              </div>
              <h3 className="text-2xl font-display font-bold mb-4">{service.title}</h3>
              <p className="text-white/50 text-sm leading-relaxed mb-8">
                {service.description}
              </p>
              <ul className="space-y-3">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-center text-sm text-white/70">
                    <Zap size={14} className="text-brand-primary mr-2" />
                    {feature}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Process Section */}
        <div className="mt-40">
          <SectionHeading title="How We Work" subtitle="Our Process" centered />
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: "01", title: "Discovery", desc: "We dive deep into your business goals and requirements." },
              { step: "02", title: "Strategy", desc: "Creating a detailed roadmap and architecture for success." },
              { step: "03", title: "Development", desc: "Agile development with regular updates and feedback." },
              { step: "04", title: "Deployment", desc: "Rigorous testing followed by a smooth product launch." },
            ].map((item, index) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-6xl font-display font-bold text-white/5 mb-4">{item.step}</div>
                <h4 className="text-xl font-display font-bold mb-2">{item.title}</h4>
                <p className="text-white/40 text-sm">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Services;
