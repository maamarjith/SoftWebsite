import React, { useState } from 'react';
import { motion } from 'motion/react';
import SectionHeading from '../components/SectionHeading';
import { Mail, Phone, MapPin, Send, MessageSquare, User, AtSign } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [status, setStatus] = useState<'idle' | 'sending' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    // Simulate API call
    setTimeout(() => {
      setStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setStatus('idle'), 3000);
    }, 1500);
  };

  const contactInfo = [
    { icon: Phone, title: "Call Us", content: "+1 (555) 000-0000", color: "bg-blue-500/10 text-blue-500" },
    { icon: Mail, title: "Email Us", content: "hello@amarsoft.com", color: "bg-purple-500/10 text-purple-500" },
    { icon: MapPin, title: "Visit Us", content: "123 Tech Avenue, Silicon Valley, CA", color: "bg-green-500/10 text-green-500" },
  ];

  return (
    <div className="pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading title="Let's Build Something Great" subtitle="Contact Us" centered />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Info */}
          <div className="lg:col-span-1 space-y-8">
            {contactInfo.map((info, index) => (
              <motion.div
                key={info.title}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass p-8 rounded-3xl flex items-start space-x-6"
              >
                <div className={`w-12 h-12 rounded-xl ${info.color} flex items-center justify-center shrink-0`}>
                  <info.icon size={24} />
                </div>
                <div>
                  <h4 className="font-display font-bold mb-1">{info.title}</h4>
                  <p className="text-white/50 text-sm">{info.content}</p>
                </div>
              </motion.div>
            ))}

            {/* Social Links */}
            <div className="glass p-8 rounded-3xl">
              <h4 className="font-display font-bold mb-6">Follow Our Journey</h4>
              <div className="flex space-x-4">
                {['Twitter', 'LinkedIn', 'GitHub', 'Instagram'].map(social => (
                  <a key={social} href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-primary transition-colors">
                    <span className="sr-only">{social}</span>
                    <div className="w-5 h-5 bg-white/20 rounded-sm"></div>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 glass p-10 md:p-12 rounded-[3rem]"
          >
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-white/60 ml-4 flex items-center">
                    <User size={14} className="mr-2" /> Full Name
                  </label>
                  <input
                    required
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="John Doe"
                    className="w-full glass px-6 py-4 rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-primary/50 transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-white/60 ml-4 flex items-center">
                    <AtSign size={14} className="mr-2" /> Email Address
                  </label>
                  <input
                    required
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="john@example.com"
                    className="w-full glass px-6 py-4 rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-primary/50 transition-all"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-white/60 ml-4 flex items-center">
                  <MessageSquare size={14} className="mr-2" /> Subject
                </label>
                <input
                  required
                  type="text"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  placeholder="How can we help?"
                  className="w-full glass px-6 py-4 rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-primary/50 transition-all"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-white/60 ml-4 flex items-center">
                  <Send size={14} className="mr-2" /> Message
                </label>
                <textarea
                  required
                  rows={6}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell us about your project..."
                  className="w-full glass px-6 py-4 rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-primary/50 transition-all resize-none"
                ></textarea>
              </div>

              <button
                disabled={status !== 'idle'}
                type="submit"
                className={`w-full btn-primary py-5 flex items-center justify-center text-lg ${status !== 'idle' ? 'opacity-70 cursor-not-allowed' : ''}`}
              >
                {status === 'sending' ? (
                  <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                ) : status === 'success' ? (
                  "Message Sent Successfully!"
                ) : (
                  <>
                    Send Message
                    <Send className="ml-2" size={20} />
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
