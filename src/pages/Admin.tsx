import React, { useState } from 'react';
import { motion } from 'motion/react';
import { LayoutDashboard, FileText, Briefcase, MessageSquare, LogOut, Plus, Edit, Trash2, User } from 'lucide-react';

const Admin = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [password, setPassword] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'admin123') {
      setIsLoggedIn(true);
    } else {
      alert('Invalid password');
    }
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass p-12 rounded-[3rem] w-full max-w-md text-center"
        >
          <div className="w-16 h-16 bg-brand-primary/20 rounded-2xl flex items-center justify-center mx-auto mb-8">
            <User className="text-brand-primary" size={32} />
          </div>
          <h2 className="text-3xl font-display font-bold mb-8">Admin Login</h2>
          <form onSubmit={handleLogin} className="space-y-6">
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter admin password"
              className="w-full glass px-6 py-4 rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-primary/50"
            />
            <button type="submit" className="w-full btn-primary py-4">Login</button>
          </form>
          <p className="mt-6 text-white/40 text-sm">Demo password: admin123</p>
        </motion.div>
      </div>
    );
  }

  const sidebarItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'blog', label: 'Blog Posts', icon: FileText },
    { id: 'projects', label: 'Projects', icon: Briefcase },
    { id: 'messages', label: 'Messages', icon: MessageSquare },
  ];

  return (
    <div className="pt-24 min-h-screen flex">
      {/* Sidebar */}
      <aside className="w-64 glass border-r border-white/5 hidden lg:block">
        <div className="p-8">
          <div className="space-y-2">
            {sidebarItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center space-x-4 px-4 py-3 rounded-xl transition-all ${
                  activeTab === item.id ? 'bg-brand-primary text-white' : 'text-white/50 hover:bg-white/5'
                }`}
              >
                <item.icon size={20} />
                <span className="font-medium text-sm">{item.label}</span>
              </button>
            ))}
          </div>
          <button
            onClick={() => setIsLoggedIn(false)}
            className="w-full flex items-center space-x-4 px-4 py-3 rounded-xl text-red-400 hover:bg-red-400/10 transition-all mt-20"
          >
            <LogOut size={20} />
            <span className="font-medium text-sm">Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-grow p-8 md:p-12">
        <div className="flex justify-between items-center mb-12">
          <h2 className="text-3xl font-display font-bold capitalize">{activeTab}</h2>
          {activeTab !== 'dashboard' && (
            <button className="btn-primary py-2 px-6 text-sm flex items-center">
              <Plus size={18} className="mr-2" /> Add New
            </button>
          )}
        </div>

        {activeTab === 'dashboard' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { label: 'Total Posts', value: '12', icon: FileText, color: 'text-blue-400' },
              { label: 'Total Projects', value: '24', icon: Briefcase, color: 'text-purple-400' },
              { label: 'New Messages', value: '5', icon: MessageSquare, color: 'text-green-400' },
            ].map((stat) => (
              <div key={stat.label} className="glass p-8 rounded-3xl">
                <div className={`w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center mb-6 ${stat.color}`}>
                  <stat.icon size={24} />
                </div>
                <div className="text-4xl font-display font-bold mb-2">{stat.value}</div>
                <div className="text-white/40 text-sm font-bold uppercase tracking-widest">{stat.label}</div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'blog' && (
          <div className="glass rounded-[2rem] overflow-hidden">
            <table className="w-full text-left">
              <thead className="bg-white/5">
                <tr>
                  <th className="px-8 py-4 text-sm font-bold text-white/60">Title</th>
                  <th className="px-8 py-4 text-sm font-bold text-white/60">Date</th>
                  <th className="px-8 py-4 text-sm font-bold text-white/60">Author</th>
                  <th className="px-8 py-4 text-sm font-bold text-white/60 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {[1, 2, 3].map((i) => (
                  <tr key={i} className="hover:bg-white/5 transition-colors">
                    <td className="px-8 py-6 font-medium">The Future of AI in Enterprise</td>
                    <td className="px-8 py-6 text-white/40 text-sm">March 15, 2026</td>
                    <td className="px-8 py-6 text-white/40 text-sm">Amar Jith</td>
                    <td className="px-8 py-6 text-right">
                      <div className="flex justify-end space-x-2">
                        <button className="p-2 hover:text-brand-primary transition-colors"><Edit size={18} /></button>
                        <button className="p-2 hover:text-red-400 transition-colors"><Trash2 size={18} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  );
};

export default Admin;
