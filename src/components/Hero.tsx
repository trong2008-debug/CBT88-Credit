import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, CheckCircle2, Star, Zap, ShieldCheck } from 'lucide-react';

export default function Hero({ onApplyNow }: { onApplyNow: () => void }) {
  return (
    <section id="home" className="relative pt-32 pb-24 overflow-hidden bg-white dark:bg-brand-blue">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 -z-10 w-1/2 h-full bg-gradient-to-l from-brand-gold/10 to-transparent rounded-full blur-3xl transform translate-x-1/4 -translate-y-1/4" />
      <div className="absolute bottom-0 left-0 -z-10 w-1/3 h-1/2 bg-brand-blue/5 rounded-full blur-3xl transform -translate-x-1/4 translate-y-1/4" />

      <div className="section-padding grid lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-brand-gold/15 text-brand-blue dark:text-brand-gold rounded-full text-sm font-bold mb-8 shadow-sm">
            <Star className="w-4 h-4 fill-brand-gold text-brand-gold" />
            <span>Được tin dùng bởi hơn 2 triệu khách hàng</span>
          </div>
          
          <h1 className="text-6xl md:text-8xl font-extrabold font-display leading-[1.1] mb-8 text-brand-blue dark:text-white tracking-tighter">
            Giải pháp vay vốn <span className="text-brand-gold">nhanh chóng</span> và an toàn
          </h1>
          
          <p className="text-xl text-slate-600 dark:text-brand-white/70 mb-10 max-w-lg leading-relaxed font-medium">
            Trải nghiệm tương lai của tài chính với <span className="text-brand-blue dark:text-white font-bold">CBT88 Credit</span>. Nhận phê duyệt khoản vay tức thì, theo dõi điểm tín dụng và <span className="text-brand-gold font-bold">khám phá các mô phỏng rủi ro tài chính</span> thông minh.
          </p>

          <div className="flex flex-wrap gap-5">
            <button 
              onClick={onApplyNow}
              className="bg-brand-blue hover:bg-brand-navy text-white font-bold py-4 px-10 rounded-2xl flex items-center gap-3 group transition-all shadow-xl shadow-brand-blue/20 active:scale-95 text-lg"
            >
              Đăng ký vay ngay
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="bg-white dark:bg-transparent border-2 border-brand-blue dark:border-brand-white text-brand-blue dark:text-brand-white hover:bg-slate-50 dark:hover:bg-brand-white dark:hover:text-brand-blue font-bold py-4 px-10 rounded-2xl transition-all text-lg active:scale-95">
              Kiểm tra điểm tín dụng
            </button>
          </div>

          <div className="mt-16 flex flex-wrap items-center gap-10">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-brand-gold/10 rounded-lg flex items-center justify-center">
                <ShieldCheck className="w-6 h-6 text-brand-blue dark:text-brand-gold" />
              </div>
              <span className="text-[15px] font-bold text-brand-blue dark:text-brand-white/80">Bảo mật & Cấp phép</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-brand-gold/10 rounded-lg flex items-center justify-center">
                <Zap className="w-6 h-6 text-brand-blue dark:text-brand-gold" />
              </div>
              <span className="text-[15px] font-bold text-brand-blue dark:text-brand-white/80">Phê duyệt tức thì</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-brand-gold/10 rounded-lg flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6 text-brand-blue dark:text-brand-gold" />
              </div>
              <span className="text-[15px] font-bold text-brand-blue dark:text-brand-white/80">Hỗ trợ 24/7</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          <div className="relative z-10 bg-white dark:bg-brand-navy p-5 rounded-[2.5rem] shadow-2xl rotate-2 hover:rotate-0 transition-transform duration-500 border border-slate-100 dark:border-white/10">
            <img 
              src="https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=800" 
              alt="Fintech Dashboard" 
              className="rounded-[2rem] shadow-inner"
              referrerPolicy="no-referrer"
            />
            {/* Floating Card */}
            <motion.div 
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-10 -left-10 bg-white dark:bg-brand-navy p-6 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.15)] border border-slate-50 dark:border-white/10 max-w-[240px]"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-green-100 dark:bg-green-500/20 rounded-2xl flex items-center justify-center">
                  <CheckCircle2 className="w-7 h-7 text-green-600 dark:text-green-400" />
                </div>
                <div>
                  <p className="text-[10px] text-slate-500 dark:text-brand-white/40 uppercase font-bold tracking-widest">Trạng thái</p>
                  <span className="text-sm font-bold text-green-600 dark:text-green-400">Đã duyệt vay</span>
                </div>
              </div>
              <p className="text-3xl font-black text-brand-blue dark:text-white mb-1 tracking-tighter">500.000.000đ</p>
              <p className="text-xs font-bold text-slate-400 dark:text-brand-white/30 uppercase tracking-wider">Vay tiêu dùng cá nhân</p>
            </motion.div>
          </div>
          
          {/* Decorative Rings */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] border-2 border-brand-gold/20 rounded-full -z-10 animate-pulse" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[130%] h-[130%] border border-brand-gold/10 rounded-full -z-10" />
        </motion.div>
      </div>
    </section>
  );
}
