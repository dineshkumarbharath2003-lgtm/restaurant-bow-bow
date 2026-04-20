import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAdminStore } from '../../store/useAdminStore';
import { Lock, Mail, Loader2 } from 'lucide-react';

export default function AdminLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [isRegister, setIsRegister] = useState(false);
  
  const { setAdminInfo, adminInfo } = useAdminStore();
  const navigate = useNavigate();

  // Redirect if already logged in
  if (adminInfo) {
    navigate('/admin');
    return null;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const endpoint = isRegister ? 'register' : 'login';
      const { data } = await axios.post(`http://localhost:5000/api/admin/${endpoint}`, { email, password });
      setAdminInfo(data);
      navigate('/admin');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Connection to backend failed. Make sure the server is running!');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-neutral-900 font-poppins relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-vibrant-orange/20 rounded-full blur-[100px]" />
      <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-golden-yellow/20 rounded-full blur-[100px]" />

      <div className="relative z-10 w-full max-w-md bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-3xl shadow-2xl">
        <div className="text-center mb-10">
          <h1 className="text-5xl font-bebas tracking-widest text-vibrant-orange uppercase">BOW-BOW</h1>
          <p className="text-neutral-400 mt-2">Secure Admin Portal</p>
          
          <div className="flex bg-deep-charcoal/30 mt-6 p-1 rounded-xl">
            <button 
              onClick={() => setIsRegister(false)}
              className={`flex-1 py-2 text-sm font-semibold transition-all rounded-lg ${!isRegister ? 'bg-vibrant-orange text-white' : 'text-neutral-400'}`}
            >
              Sign In
            </button>
            <button 
              onClick={() => setIsRegister(true)}
              className={`flex-1 py-2 text-sm font-semibold transition-all rounded-lg ${isRegister ? 'bg-vibrant-orange text-white' : 'text-neutral-400'}`}
            >
              Setup First Admin
            </button>
          </div>
        </div>

        {error && (
          <div className="bg-red-500/10 border border-red-500/50 text-red-500 px-4 py-3 rounded-xl mb-6 text-sm text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400" size={20} />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Admin Email"
              required
              className="w-full bg-deep-charcoal/50 border border-white/10 rounded-xl py-4 pl-12 pr-4 text-white placeholder:text-neutral-500 focus:outline-none focus:border-vibrant-orange transition-colors"
            />
          </div>

          <div className="relative">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400" size={20} />
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              required
              className="w-full bg-deep-charcoal/50 border border-white/10 rounded-xl py-4 pl-12 pr-4 text-white placeholder:text-neutral-500 focus:outline-none focus:border-vibrant-orange transition-colors"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-vibrant-orange hover:bg-orange-600 text-deep-charcoal font-bold text-lg py-4 rounded-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {loading ? <Loader2 className="animate-spin" /> : (isRegister ? 'CREATE ACCOUNT' : 'ACCESS DASHBOARD')}
          </button>
        </form>
      </div>
    </div>
  );
}
