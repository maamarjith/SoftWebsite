import React from 'react';
import { Link } from 'react-router-dom';
import { Code2, Github, Twitter, Linkedin, Mail, MapPin, Phone } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-[#050505] border-t border-white/5 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-brand-primary to-brand-secondary rounded-lg flex items-center justify-center">
                <Code2 className="text-white" size={24} />
              </div>
              <span className="text-2xl font-display font-bold tracking-tight">
                Amar<span className="text-brand-primary">Soft</span>
              </span>
            </Link>
            <p className="text-white/50 text-sm leading-relaxed">
              Building intelligent software solutions for tomorrow. We specialize in AI, Cloud, and Enterprise applications.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:text-brand-primary transition-colors">
                <Github size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:text-brand-primary transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:text-brand-primary transition-colors">
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-display font-bold mb-6">Quick Links</h4>
            <ul className="space-y-4">
              <li><Link to="/about" className="text-white/50 hover:text-brand-primary transition-colors text-sm">About Us</Link></li>
              <li><Link to="/services" className="text-white/50 hover:text-brand-primary transition-colors text-sm">Services</Link></li>
              <li><Link to="/portfolio" className="text-white/50 hover:text-brand-primary transition-colors text-sm">Portfolio</Link></li>
              <li><Link to="/blog" className="text-white/50 hover:text-brand-primary transition-colors text-sm">Blog</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-display font-bold mb-6">Services</h4>
            <ul className="space-y-4">
              <li><Link to="/services" className="text-white/50 hover:text-brand-primary transition-colors text-sm">Web Development</Link></li>
              <li><Link to="/services" className="text-white/50 hover:text-brand-primary transition-colors text-sm">AI & Machine Learning</Link></li>
              <li><Link to="/services" className="text-white/50 hover:text-brand-primary transition-colors text-sm">Cloud Solutions</Link></li>
              <li><Link to="/services" className="text-white/50 hover:text-brand-primary transition-colors text-sm">Mobile Apps</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-display font-bold mb-6">Contact Info</h4>
            <ul className="space-y-4">
              <li className="flex items-center space-x-3 text-sm text-white/50">
                <MapPin size={18} className="text-brand-primary" />
                <span>123 Tech Avenue, Silicon Valley, CA</span>
              </li>
              <li className="flex items-center space-x-3 text-sm text-white/50">
                <Phone size={18} className="text-brand-primary" />
                <span>+1 (555) 000-0000</span>
              </li>
              <li className="flex items-center space-x-3 text-sm text-white/50">
                <Mail size={18} className="text-brand-primary" />
                <span>hello@amarsoft.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-white/30 text-xs">
            © 2026 AmarSoft. All rights reserved.
          </p>
          <div className="flex space-x-8">
            <a href="#" className="text-white/30 hover:text-white transition-colors text-xs">Privacy Policy</a>
            <a href="#" className="text-white/30 hover:text-white transition-colors text-xs">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
