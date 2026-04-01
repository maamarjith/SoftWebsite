import React from 'react';
import { motion } from 'motion/react';
import SectionHeading from '../components/SectionHeading';
import { Calendar, User, ArrowRight, Search } from 'lucide-react';
import { Link } from 'react-router-dom';

const Blog = () => {
  const posts = [
    { id: 1, title: "The Future of AI in Enterprise Software", excerpt: "How generative AI is reshaping the way businesses operate and automate complex workflows.", author: "Amar Jith", date: "March 15, 2026", image: "https://picsum.photos/seed/ai-future/800/500", category: "AI & ML" },
    { id: 2, title: "Scaling Cloud Infrastructure for 2026", excerpt: "Best practices for building resilient, multi-cloud architectures that scale with your growth.", author: "Jane Doe", date: "March 10, 2026", image: "https://picsum.photos/seed/cloud-scale/800/500", category: "Cloud" },
    { id: 3, title: "Mastering Modern Web Development", excerpt: "Why performance and accessibility are the key drivers for user retention in the modern web.", author: "John Smith", date: "March 5, 2026", image: "https://picsum.photos/seed/web-dev/800/500", category: "Web" },
    { id: 4, title: "The Rise of Low-Code for Rapid Prototyping", excerpt: "Exploring the balance between custom engineering and low-code speed for startups.", author: "Alice Wang", date: "February 28, 2026", image: "https://picsum.photos/seed/low-code/800/500", category: "Trends" },
  ];

  return (
    <div className="pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading title="Insights & Innovations" subtitle="Our Blog" centered />

        {/* Search & Categories */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-16 space-y-6 md:space-y-0">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" size={20} />
            <input
              type="text"
              placeholder="Search articles..."
              className="w-full glass pl-12 pr-4 py-3 rounded-full focus:outline-none focus:ring-2 focus:ring-brand-primary/50 text-sm"
            />
          </div>
          <div className="flex space-x-4 overflow-x-auto pb-2 w-full md:w-auto">
            {['All', 'AI & ML', 'Cloud', 'Web', 'Trends'].map(cat => (
              <button key={cat} className="px-6 py-2 rounded-full glass text-sm hover:bg-white/10 transition-colors whitespace-nowrap">
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Featured Post */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass rounded-[3rem] overflow-hidden mb-20 group"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2">
            <div className="aspect-[16/9] lg:aspect-auto overflow-hidden">
              <img
                src={posts[0].image}
                alt={posts[0].title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="p-12 flex flex-col justify-center">
              <span className="text-brand-primary text-xs font-bold uppercase tracking-widest mb-4 block">{posts[0].category}</span>
              <h3 className="text-4xl font-display font-bold mb-6 group-hover:text-brand-primary transition-colors">{posts[0].title}</h3>
              <p className="text-white/50 text-lg mb-8 leading-relaxed">{posts[0].excerpt}</p>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 rounded-full bg-brand-primary/20 flex items-center justify-center">
                    <User size={20} className="text-brand-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-bold">{posts[0].author}</p>
                    <p className="text-xs text-white/40">{posts[0].date}</p>
                  </div>
                </div>
                <Link to={`/blog/${posts[0].id}`} className="btn-primary py-2 px-6 text-sm">Read More</Link>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.slice(1).map((post, index) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass rounded-[2rem] overflow-hidden group"
            >
              <div className="aspect-[16/9] overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-8">
                <span className="text-brand-primary text-xs font-bold uppercase tracking-widest mb-4 block">{post.category}</span>
                <h4 className="text-xl font-display font-bold mb-4 group-hover:text-brand-primary transition-colors line-clamp-2">{post.title}</h4>
                <p className="text-white/50 text-sm mb-8 line-clamp-3">{post.excerpt}</p>
                <div className="flex items-center justify-between pt-6 border-t border-white/5">
                  <div className="flex items-center space-x-3">
                    <Calendar size={14} className="text-white/40" />
                    <span className="text-xs text-white/40">{post.date}</span>
                  </div>
                  <Link to={`/blog/${post.id}`} className="text-brand-primary text-sm font-bold flex items-center group/link">
                    Read
                    <ArrowRight className="ml-1 group-hover/link:translate-x-1 transition-transform" size={16} />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Blog;
