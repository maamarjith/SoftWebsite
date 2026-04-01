const API_BASE = '/api';

export const api = {
  async getServices() {
    const res = await fetch(`${API_BASE}/services`);
    return res.json();
  },
  async getProjects() {
    const res = await fetch(`${API_BASE}/projects`);
    return res.json();
  },
  async getBlogs() {
    const res = await fetch(`${API_BASE}/blogs`);
    return res.json();
  },
  async sendMessage(data: any) {
    const res = await fetch(`${API_BASE}/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return res.json();
  },
  async login(password: string) {
    const res = await fetch(`${API_BASE}/admin/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password }),
    });
    if (!res.ok) throw new Error('Invalid credentials');
    return res.json();
  },
  async getAdminMessages(token: string) {
    const res = await fetch(`${API_BASE}/admin/messages`, {
      headers: { 'Authorization': `Bearer ${token}` },
    });
    return res.json();
  }
};
