import React from 'react';
import { motion } from 'motion/react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line
} from 'recharts';
import { 
  Wallet, TrendingDown, Clock, ArrowUpRight, 
  CreditCard, Bell, Settings, LogOut, TrendingUp 
} from 'lucide-react';
import { MOCK_USER_LOANS, MOCK_SPENDING } from '../constants';
import { cn } from '../lib/utils';

export default function UserDashboard({ name, loanAmount }: { name: string, loanAmount: number }) {
  const totalDebt = MOCK_USER_LOANS.reduce((acc, loan) => acc + loan.remaining, 0) + (loanAmount > 0 ? loanAmount : 0);
  const totalPrincipal = MOCK_USER_LOANS.reduce((acc, loan) => acc + loan.amount, 0) + (loanAmount > 0 ? loanAmount : 0);
  const progress = ((totalPrincipal - totalDebt) / totalPrincipal) * 100 || 0;

  return (
    <section id="dashboard" className="py-24 bg-slate-50 dark:bg-brand-navy/20">
      <div className="section-padding">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-16 gap-8">
          <div>
            <h2 className="text-4xl font-black font-display text-brand-blue dark:text-white tracking-tight">Chào mừng trở lại, {name}</h2>
            <p className="text-lg text-slate-500 dark:text-brand-white/60 font-medium mt-1">Đây là tóm tắt tài chính của bạn trong tháng 04/2026</p>
          </div>
          <div className="flex items-center gap-4">
            <button className="p-4 bg-white dark:bg-brand-navy rounded-2xl shadow-sm border border-slate-100 dark:border-white/5 relative hover:bg-slate-50 transition-colors">
              <Bell className="w-6 h-6 text-brand-blue dark:text-white" />
              <span className="absolute top-3 right-3 w-3 h-3 bg-red-500 rounded-full border-2 border-white dark:border-brand-navy shadow-sm" />
            </button>
            <button className="btn-primary flex items-center gap-3 px-8 py-4 shadow-xl shadow-brand-blue/20">
              <Wallet className="w-5 h-5" />
              <span className="font-bold">Thanh toán ngay</span>
            </button>
          </div>
        </div>

        <div className="grid lg:grid-cols-4 gap-10">
          {/* Stats Cards */}
          <div className="lg:col-span-3 space-y-10">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <motion.div 
                whileHover={{ y: -8 }}
                className="bg-brand-blue dark:bg-brand-navy p-8 rounded-[2rem] text-white overflow-hidden relative shadow-2xl shadow-brand-blue/20"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-brand-gold/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                <p className="text-xs font-bold text-brand-white/40 uppercase tracking-[0.2em] mb-3 whitespace-nowrap">Tổng dư nợ còn lại</p>
                <h3 className="text-3xl md:text-4xl font-black mb-6 tracking-tighter truncate tabular-nums">{totalDebt.toLocaleString()}đ</h3>
                <div className="flex items-center gap-2 text-sm font-bold text-green-400 bg-white/5 w-fit px-3 py-1.5 rounded-full">
                  <TrendingDown className="w-4 h-4" />
                  <span>-12.5% so với tháng trước</span>
                </div>
              </motion.div>

              <motion.div 
                whileHover={{ y: -8 }}
                className="bg-white dark:bg-brand-navy p-8 rounded-[2rem] shadow-[0_20px_50px_rgba(0,0,0,0.05)] border border-slate-100 dark:border-white/5"
              >
                <p className="text-xs font-bold text-slate-400 dark:text-brand-white/40 uppercase tracking-[0.2em] mb-3 whitespace-nowrap">Kỳ thanh toán tới</p>
                <h3 className="text-3xl md:text-4xl font-black text-brand-blue dark:text-white tracking-tighter truncate tabular-nums">8.500.000đ</h3>
                <div className="flex items-center gap-2 text-sm font-bold text-brand-gold mt-6 bg-brand-gold/5 w-fit px-3 py-1.5 rounded-full">
                  <Clock className="w-4 h-4" />
                  <span>Hạn thanh toán: 14 ngày</span>
                </div>
              </motion.div>

              <motion.div 
                whileHover={{ y: -8 }}
                className="bg-white dark:bg-brand-navy p-8 rounded-[2rem] shadow-[0_20px_50px_rgba(0,0,0,0.05)] border border-slate-100 dark:border-white/5"
              >
                <p className="text-xs font-bold text-slate-400 dark:text-brand-white/40 uppercase tracking-[0.2em] mb-3 whitespace-nowrap">Tiến độ trả nợ</p>
                <h3 className="text-3xl md:text-4xl font-black text-brand-blue dark:text-white tracking-tighter tabular-nums">{progress.toFixed(1)}%</h3>
                <div className="w-full h-3 bg-slate-100 dark:bg-slate-800 rounded-full mt-6 overflow-hidden shadow-inner">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    className="h-full bg-brand-gold shadow-[0_0_10px_rgba(212,175,55,0.5)]"
                  />
                </div>
              </motion.div>

              <motion.div 
                whileHover={{ y: -8 }}
                className="bg-white dark:bg-brand-navy p-8 rounded-[2rem] shadow-[0_20px_50px_rgba(0,0,0,0.05)] border border-slate-100 dark:border-white/5"
              >
                <p className="text-xs font-bold text-slate-400 dark:text-brand-white/40 uppercase tracking-[0.2em] mb-3 whitespace-nowrap">Điểm tín dụng</p>
                <h3 className="text-3xl md:text-4xl font-black text-brand-blue dark:text-white tracking-tighter tabular-nums">750</h3>
                <div className="flex items-center gap-2 text-sm font-bold text-green-500 mt-6 bg-green-500/5 w-fit px-3 py-1.5 rounded-full whitespace-nowrap">
                  <TrendingUp className="w-4 h-4" />
                  <span>Trạng thái: Tốt</span>
                </div>
              </motion.div>
            </div>

            {/* Charts Section */}
            <div className="grid md:grid-cols-2 gap-10">
              <div className="bg-white dark:bg-brand-navy p-10 rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.05)] border border-slate-100 dark:border-white/5 h-[450px]">
                <div className="flex justify-between items-center mb-10">
                  <h3 className="text-xl font-black text-brand-blue dark:text-white tracking-tight">Phân tích chi tiêu</h3>
                  <button className="text-xs font-black text-brand-gold uppercase tracking-widest hover:underline">Xem chi tiết</button>
                </div>
                <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={MOCK_SPENDING}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#8892B015" />
                      <XAxis dataKey="category" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#8892B0', fontWeight: 'bold' }} />
                      <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#8892B0', fontWeight: 'bold' }} />
                      <Tooltip 
                        cursor={{ fill: '#8892B008' }}
                        contentStyle={{ 
                          backgroundColor: '#0A192F', 
                          borderRadius: '16px', 
                          border: 'none', 
                          boxShadow: '0 20px 25px -5px rgba(0,0,0,0.2)',
                          color: '#fff',
                          padding: '12px 16px'
                        }}
                        itemStyle={{ color: '#fff', fontWeight: 'bold' }}
                      />
                      <Bar dataKey="amount" fill="#D4AF37" radius={[6, 6, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="bg-white dark:bg-brand-navy p-10 rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.05)] border border-slate-100 dark:border-white/5 h-[450px]">
                <div className="flex justify-between items-center mb-10">
                  <h3 className="text-xl font-black text-brand-blue dark:text-white tracking-tight">Lịch trình thanh toán</h3>
                  <select className="text-xs bg-slate-50 dark:bg-white/5 border-none font-black text-brand-gold outline-none px-3 py-1.5 rounded-lg">
                    <option>6 tháng qua</option>
                    <option>Năm qua</option>
                  </select>
                </div>
                <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={MOCK_SPENDING}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#8892B015" />
                      <XAxis dataKey="category" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#8892B0', fontWeight: 'bold' }} />
                      <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#8892B0', fontWeight: 'bold' }} />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: '#0A192F', 
                          borderRadius: '16px', 
                          border: 'none', 
                          boxShadow: '0 20px 25px -5px rgba(0,0,0,0.2)',
                          color: '#fff',
                          padding: '12px 16px'
                        }}
                        itemStyle={{ color: '#fff', fontWeight: 'bold' }}
                      />
                      <Line type="monotone" dataKey="amount" stroke="#0A192F" strokeWidth={4} dot={{ r: 6, fill: '#D4AF37', strokeWidth: 0 }} activeDot={{ r: 8, strokeWidth: 0 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            {/* Active Loans Table */}
            <div className="bg-white dark:bg-brand-navy rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.05)] border border-slate-100 dark:border-white/5 overflow-hidden">
              <div className="p-10 border-b border-slate-100 dark:border-white/5 flex justify-between items-center bg-slate-50/50 dark:bg-white/5">
                <h3 className="text-xl font-black text-brand-blue dark:text-white tracking-tight">Danh mục khoản vay hiện tại</h3>
                <button className="text-xs font-black text-brand-gold uppercase tracking-widest hover:underline">Quản lý khoản vay</button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="bg-slate-50 dark:bg-brand-navy/40 text-[11px] font-black text-slate-400 dark:text-brand-white/40 uppercase tracking-[0.2em]">
                      <th className="px-10 py-6">Mã khoản vay</th>
                      <th className="px-10 py-6">Loại hình</th>
                      <th className="px-10 py-6">Số tiền gốc</th>
                      <th className="px-10 py-6">Dư nợ</th>
                      <th className="px-10 py-6">Ngày đến hạn</th>
                      <th className="px-10 py-6">Trạng thái</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-white/5">
                    {MOCK_USER_LOANS.map((loan) => (
                      <tr key={loan.id} className="hover:bg-slate-50 dark:hover:bg-white/5 transition-colors group">
                        <td className="px-10 py-8 text-sm font-black text-brand-blue dark:text-white">{loan.id}</td>
                        <td className="px-10 py-8 text-sm font-bold text-slate-500 dark:text-brand-white/60">{loan.type}</td>
                        <td className="px-10 py-8 text-sm font-black text-brand-blue dark:text-white tabular-nums whitespace-nowrap">{loan.amount.toLocaleString()}đ</td>
                        <td className="px-10 py-8 text-sm font-black text-brand-gold tabular-nums whitespace-nowrap">{loan.remaining.toLocaleString()}đ</td>
                        <td className="px-10 py-8 text-sm font-bold text-slate-500 dark:text-brand-white/60 whitespace-nowrap">{loan.dueDate}</td>
                        <td className="px-10 py-8">
                          <span className="px-4 py-1.5 bg-green-100 dark:bg-green-500/10 text-green-600 dark:text-green-400 rounded-full text-[11px] font-black uppercase tracking-widest whitespace-nowrap">
                            {loan.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-10">
            <div className="bg-white dark:bg-brand-navy p-8 rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.05)] border border-slate-100 dark:border-white/5">
              <h4 className="text-lg font-black mb-8 text-brand-blue dark:text-white tracking-tight">Thao tác nhanh</h4>
              <div className="grid grid-cols-2 gap-6">
                <button className="flex flex-col items-center justify-center p-6 bg-slate-50 dark:bg-white/5 rounded-3xl hover:bg-brand-gold/10 transition-all group border border-transparent hover:border-brand-gold/20">
                  <CreditCard className="w-7 h-7 mb-3 text-brand-blue dark:text-brand-gold group-hover:scale-110 transition-transform" />
                  <span className="text-[11px] font-black uppercase tracking-widest text-slate-500 dark:text-brand-white/60">Thẻ</span>
                </button>
                <button className="flex flex-col items-center justify-center p-6 bg-slate-50 dark:bg-white/5 rounded-3xl hover:bg-brand-gold/10 transition-all group border border-transparent hover:border-brand-gold/20">
                  <ArrowUpRight className="w-7 h-7 mb-3 text-brand-blue dark:text-brand-gold group-hover:scale-110 transition-transform" />
                  <span className="text-[11px] font-black uppercase tracking-widest text-slate-500 dark:text-brand-white/60">Chuyển tiền</span>
                </button>
                <button className="flex flex-col items-center justify-center p-6 bg-slate-50 dark:bg-white/5 rounded-3xl hover:bg-brand-gold/10 transition-all group border border-transparent hover:border-brand-gold/20">
                  <Settings className="w-7 h-7 mb-3 text-brand-blue dark:text-brand-gold group-hover:scale-110 transition-transform" />
                  <span className="text-[11px] font-black uppercase tracking-widest text-slate-500 dark:text-brand-white/60">Cài đặt</span>
                </button>
                <button className="flex flex-col items-center justify-center p-6 bg-slate-50 dark:bg-white/5 rounded-3xl hover:bg-red-500/10 transition-all group border border-transparent hover:border-red-500/20">
                  <LogOut className="w-7 h-7 mb-3 text-red-500 group-hover:scale-110 transition-transform" />
                  <span className="text-[11px] font-black uppercase tracking-widest text-slate-500 dark:text-brand-white/60">Đăng xuất</span>
                </button>
              </div>
            </div>

            <div className="bg-gradient-to-br from-brand-blue to-brand-navy p-10 rounded-[2.5rem] text-white relative overflow-hidden shadow-2xl shadow-brand-blue/30">
              <div className="absolute top-0 right-0 w-40 h-40 bg-brand-gold/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
              <h4 className="text-2xl font-black mb-4 relative z-10 tracking-tight">Thành viên Cao cấp</h4>
              <p className="text-sm text-brand-white/60 mb-10 relative z-10 leading-relaxed font-medium">
                Mở khóa lãi suất ưu đãi đặc biệt và hỗ trợ ưu tiên 24/7 với tư cách thành viên Platinum.
              </p>
              <button className="btn-gold w-full relative z-10 py-4 shadow-xl shadow-brand-gold/20 font-black uppercase tracking-widest text-xs">Nâng cấp ngay</button>
            </div>

            <div className="bg-white dark:bg-brand-navy p-8 rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.05)] border border-slate-100 dark:border-white/5">
              <h4 className="text-lg font-black mb-8 text-brand-blue dark:text-white tracking-tight">Hoạt động gần đây</h4>
              <div className="space-y-8">
                {[
                  { title: 'Đã nhận thanh toán', date: '2 giờ trước', amount: '+8.500.000đ', type: 'plus' },
                  { title: 'Lãi suất khoản vay', date: 'Hôm qua', amount: '-125.000đ', type: 'minus' },
                  { title: 'Điểm tín dụng tăng', date: '2 ngày trước', amount: '+4 điểm', type: 'plus' },
                ].map((item, i) => (
                  <div key={i} className="flex justify-between items-center group cursor-pointer">
                    <div>
                      <p className="text-sm font-black text-brand-blue dark:text-white group-hover:text-brand-gold transition-colors">{item.title}</p>
                      <p className="text-[11px] text-slate-400 dark:text-brand-white/40 font-black uppercase tracking-widest mt-1">{item.date}</p>
                    </div>
                    <span className={cn(
                      "text-sm font-black tracking-tight",
                      item.type === 'plus' ? 'text-green-500' : 'text-red-500'
                    )}>
                      {item.amount}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
