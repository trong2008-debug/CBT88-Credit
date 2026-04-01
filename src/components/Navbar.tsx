import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Moon, Sun, ShieldCheck, LogOut, User as UserIcon, Lock } from 'lucide-react';
import { cn } from '../lib/utils';

interface NavbarProps {
  user: { name: string } | null;
  onLogin: (username: string, password: string) => boolean;
  onLogout: () => void;
}

export default function Navbar({ user, onLogin, onLogout }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
    document.documentElement.classList.toggle('dark');
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (onLogin(username, password)) {
      setShowLoginModal(false);
      setUsername('');
      setPassword('');
      setError('');
    } else {
      setError('Tên đăng nhập hoặc mật khẩu không đúng');
    }
  };

  const navLinks = [
    { name: 'Bẫy nợ', href: '#debt-trap' },
    { name: 'Lãi suất thực', href: '#interest-analysis' },
    { name: 'Sự thật 0%', href: '#installment-truth' },
    { name: 'Trả nợ', href: '#repayment-simulation' },
    { name: 'Điểm tín dụng', href: '#credit' },
    { name: 'Bảng điều khiển', href: '#dashboard' },
  ];

  return (
    <>
      <nav
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4',
          isScrolled ? 'bg-white/80 dark:bg-brand-blue/80 backdrop-blur-lg shadow-md py-3' : 'bg-transparent'
        )}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-brand-blue dark:bg-brand-gold rounded-xl flex items-center justify-center shadow-xl transform rotate-3 hover:rotate-0 transition-transform duration-300">
              <ShieldCheck className="text-white dark:text-brand-blue w-7 h-7" />
            </div>
            <span className="text-2xl font-extrabold tracking-tighter font-display text-brand-blue dark:text-white">
              CBT88 <span className="text-brand-gold">Credit</span>
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-[15px] font-bold text-brand-blue/80 hover:text-brand-gold transition-all dark:text-brand-white/90 dark:hover:text-brand-gold relative group"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-brand-gold transition-all group-hover:w-full" />
              </a>
            ))}
            <div className="flex items-center gap-4 border-l border-slate-200 dark:border-slate-700 pl-8">
              <button
                onClick={toggleDarkMode}
                className="p-2.5 rounded-xl bg-slate-100 dark:bg-brand-navy hover:bg-brand-gold/10 transition-colors"
              >
                {isDarkMode ? <Sun className="w-5 h-5 text-brand-gold" /> : <Moon className="w-5 h-5 text-brand-blue" />}
              </button>
              
              {user ? (
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2 px-4 py-2 bg-slate-100 dark:bg-brand-navy rounded-xl border border-slate-200 dark:border-white/5">
                    <div className="w-8 h-8 bg-brand-gold rounded-lg flex items-center justify-center">
                      <span className="text-[10px] font-black text-brand-blue">SV</span>
                    </div>
                    <span className="text-sm font-black dark:text-white">{user.name}</span>
                  </div>
                  <button 
                    onClick={onLogout}
                    className="p-2.5 rounded-xl bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white transition-all active:scale-95"
                    title="Đăng xuất"
                  >
                    <LogOut className="w-5 h-5" />
                  </button>
                </div>
              ) : (
                <button 
                  onClick={() => setShowLoginModal(true)}
                  className="bg-brand-blue hover:bg-brand-navy text-white font-bold py-2.5 px-7 rounded-xl transition-all shadow-lg hover:shadow-brand-blue/20 active:scale-95"
                >
                  Đăng nhập
                </button>
              )}
            </div>
          </div>

          {/* Mobile Toggle */}
          <div className="md:hidden flex items-center gap-4">
            <button onClick={toggleDarkMode}>
              {isDarkMode ? <Sun className="w-5 h-5 text-brand-gold" /> : <Moon className="w-5 h-5" />}
            </button>
            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
              {isMobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute top-full left-0 right-0 bg-white dark:bg-brand-navy shadow-xl p-6 md:hidden flex flex-col gap-4"
            >
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-lg font-bold border-b border-slate-100 dark:border-slate-800 pb-2 dark:text-white"
                >
                  {link.name}
                </a>
              ))}
              {user ? (
                <button onClick={onLogout} className="w-full py-3 bg-red-500 text-white font-bold rounded-xl">Đăng xuất</button>
              ) : (
                <button onClick={() => { setShowLoginModal(true); setIsMobileMenuOpen(false); }} className="btn-primary w-full">Đăng nhập</button>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Login Modal */}
      <AnimatePresence>
        {showLoginModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowLoginModal(false)}
              className="absolute inset-0 bg-brand-blue/80 backdrop-blur-sm"
            />
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative w-full max-w-md bg-white dark:bg-brand-navy rounded-3xl shadow-2xl overflow-hidden border border-slate-100 dark:border-white/10"
            >
              <div className="p-8">
                <div className="flex justify-between items-center mb-8">
                  <div>
                    <h2 className="text-2xl font-black dark:text-white tracking-tight">Đăng nhập</h2>
                    <p className="text-sm text-slate-500 dark:text-brand-white/60 font-medium">Truy cập tài khoản CBT88 Credit</p>
                  </div>
                  <button 
                    onClick={() => setShowLoginModal(false)}
                    className="p-2 hover:bg-slate-100 dark:hover:bg-white/5 rounded-xl transition-colors"
                  >
                    <X className="w-6 h-6 dark:text-white" />
                  </button>
                </div>

                <form onSubmit={handleLoginSubmit} className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase text-slate-400 tracking-widest">Tên đăng nhập</label>
                    <div className="relative">
                      <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                      <input 
                        type="text" 
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        placeholder="FunkThankDo"
                        className="w-full pl-12 pr-4 py-4 bg-slate-50 dark:bg-brand-blue border border-slate-200 dark:border-white/5 rounded-2xl text-sm font-bold outline-none focus:ring-2 focus:ring-brand-gold/50 transition-all dark:text-white"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase text-slate-400 tracking-widest">Mật khẩu</label>
                    <div className="relative">
                      <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                      <input 
                        type="password" 
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="18+18=36"
                        className="w-full pl-12 pr-4 py-4 bg-slate-50 dark:bg-brand-blue border border-slate-200 dark:border-white/5 rounded-2xl text-sm font-bold outline-none focus:ring-2 focus:ring-brand-gold/50 transition-all dark:text-white"
                        required
                      />
                    </div>
                  </div>

                  {error && (
                    <motion.p 
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="text-xs font-bold text-red-500 bg-red-500/10 p-3 rounded-xl border border-red-500/20"
                    >
                      {error}
                    </motion.p>
                  )}

                  <div className="bg-brand-blue/5 dark:bg-white/5 p-4 rounded-2xl border border-brand-blue/10 dark:border-white/5">
                    <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest mb-2">Tài khoản Demo</p>
                    <div className="flex justify-between text-xs font-bold dark:text-white">
                      <span>User: <span className="text-brand-gold">FunkThankDo</span></span>
                      <span>Pass: <span className="text-brand-gold">18+18=36</span></span>
                    </div>
                  </div>

                  <button 
                    type="submit"
                    className="w-full py-4 bg-brand-blue dark:bg-brand-gold text-white dark:text-brand-blue font-black rounded-2xl shadow-xl shadow-brand-blue/20 dark:shadow-brand-gold/20 hover:scale-[1.02] active:scale-95 transition-all"
                  >
                    Đăng nhập ngay
                  </button>
                </form>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
