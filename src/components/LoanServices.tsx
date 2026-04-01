import React from 'react';
import { motion } from 'motion/react';
import { User, GraduationCap, Briefcase, Home, CreditCard } from 'lucide-react';
import { LOAN_TYPES } from '../constants';

const ICON_MAP: Record<string, any> = {
  User,
  GraduationCap,
  Briefcase,
  Home,
  CreditCard,
};

export default function LoanServices() {
  return (
    <section id="services" className="bg-slate-50 dark:bg-brand-navy/30 py-24">
      <div className="section-padding">
        <div className="text-center mb-20">
          <h2 className="text-5xl font-extrabold font-display mb-6 text-brand-blue dark:text-white tracking-tight">Gói vay ưu đãi đặc biệt</h2>
          <p className="text-xl text-slate-600 dark:text-brand-white/60 max-w-3xl mx-auto font-medium">
            Chúng tôi cung cấp đa dạng các sản phẩm tín dụng với lãi suất cạnh tranh, thủ tục đơn giản và giải ngân nhanh chóng, phù hợp với mọi nhu cầu tài chính của bạn.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {LOAN_TYPES.map((loan, index) => {
            const Icon = ICON_MAP[loan.icon];
            return (
              <motion.div
                key={loan.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white dark:bg-brand-navy p-10 rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.05)] border border-slate-100 dark:border-white/5 group hover:border-brand-gold/50 transition-all duration-500 hover:-translate-y-3 flex flex-col"
              >
                <div className="w-16 h-16 bg-brand-blue/5 dark:bg-brand-gold/10 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-brand-blue dark:group-hover:bg-brand-gold transition-all duration-500 shadow-sm group-hover:shadow-xl group-hover:shadow-brand-blue/20 dark:group-hover:shadow-brand-gold/20">
                  <Icon className="w-8 h-8 text-brand-blue dark:text-brand-gold group-hover:text-white dark:group-hover:text-brand-blue transition-colors duration-500" />
                </div>
                <h3 className="text-2xl font-black mb-4 text-brand-blue dark:text-white tracking-tight">{loan.title}</h3>
                <p className="text-slate-500 dark:text-brand-white/60 mb-10 text-base leading-relaxed font-medium flex-grow">
                  {loan.description}
                </p>
                <div className="flex items-center justify-between mt-auto pt-8 border-t border-slate-100 dark:border-white/5">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.2em] font-black text-slate-400 dark:text-brand-white/40 mb-1">Lãi suất từ</p>
                    <p className="text-2xl font-black text-brand-gold tracking-tight">{loan.interestRate}% <span className="text-sm font-bold text-slate-400 dark:text-brand-white/40">/năm</span></p>
                  </div>
                  <button className="text-brand-blue dark:text-white font-black text-sm uppercase tracking-widest hover:text-brand-gold dark:hover:text-brand-gold transition-colors flex items-center gap-2 group/btn">
                    Chi tiết
                    <div className="w-6 h-6 rounded-full border-2 border-current flex items-center justify-center group-hover/btn:translate-x-1 transition-transform">
                      <span className="text-xs">→</span>
                    </div>
                  </button>
                </div>
              </motion.div>
            );
          })}
          
          {/* Special Offer Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-brand-blue dark:bg-brand-navy p-10 rounded-[2.5rem] text-white flex flex-col justify-center relative overflow-hidden shadow-2xl shadow-brand-blue/30 border border-transparent dark:border-white/5"
          >
            <div className="absolute top-0 right-0 w-40 h-40 bg-brand-gold/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            <h3 className="text-3xl font-black mb-6 relative z-10 tracking-tight leading-tight">Cần giải pháp tài chính riêng biệt?</h3>
            <p className="text-brand-white/70 mb-10 text-base relative z-10 leading-relaxed font-medium">
              Đội ngũ chuyên gia của CBT88 Credit sẵn sàng tư vấn và thiết kế gói vay cá nhân hóa phù hợp nhất với mục tiêu của bạn.
            </p>
            <button className="btn-gold w-full relative z-10 py-5 font-black uppercase tracking-widest text-sm shadow-xl shadow-brand-gold/20">Liên hệ tư vấn ngay</button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
