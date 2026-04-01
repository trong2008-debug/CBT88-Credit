import React, { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area
} from 'recharts';
import { AlertTriangle, TrendingUp, DollarSign, Calendar, Info, ArrowRight } from 'lucide-react';
import { cn } from '../lib/utils';

export default function DebtTrapSimulation() {
  const [initialLoan, setInitialLoan] = useState(10000000);
  const [monthlyInterest, setMonthlyInterest] = useState(2.5);
  const [minPaymentPercent, setMinPaymentPercent] = useState(5);

  const simulationData = useMemo(() => {
    let data = [];
    let currentDebt = initialLoan;
    let totalPaid = 0;
    let totalInterest = 0;

    for (let month = 0; month <= 36; month++) {
      if (month > 0) {
        const interest = currentDebt * (monthlyInterest / 100);
        const minPayment = currentDebt * (minPaymentPercent / 100);
        
        totalInterest += interest;
        totalPaid += minPayment;
        currentDebt = currentDebt + interest - minPayment;
      }

      data.push({
        month: month === 0 ? 'Bắt đầu' : `Tháng ${month}`,
        debt: Math.round(currentDebt),
        paid: Math.round(totalPaid),
        interest: Math.round(totalInterest),
      });
    }
    return data;
  }, [initialLoan, monthlyInterest, minPaymentPercent]);

  const statsAt = (months: number) => simulationData[months];

  return (
    <section id="debt-trap" className="py-24 bg-white dark:bg-brand-blue">
      <div className="section-padding max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-red-500/10 text-red-500 rounded-full text-xs font-black uppercase tracking-widest mb-6">
              <AlertTriangle className="w-4 h-4" />
              Cảnh báo rủi ro tài chính
            </div>
            <h2 className="text-5xl font-black text-brand-blue dark:text-white tracking-tight mb-6">
              Mô phỏng <span className="text-red-500">Bẫy nợ tài chính</span>
            </h2>
            <p className="text-xl text-slate-500 dark:text-brand-white/60 font-medium">
              Khám phá cách lãi kép có thể biến một khoản vay nhỏ thành gánh nặng khổng lồ nếu bạn chỉ thanh toán tối thiểu hàng tháng.
            </p>
          </div>
          
          <div className="flex gap-4">
            <div className="p-6 bg-slate-50 dark:bg-brand-navy rounded-3xl border border-slate-100 dark:border-white/5">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Lãi suất thực tế (APR)</p>
              <p className="text-2xl font-black text-red-500">{(monthlyInterest * 12).toFixed(1)}% / năm</p>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-10">
          {/* Controls */}
          <div className="space-y-8">
            <div className="bg-slate-50 dark:bg-brand-navy p-8 rounded-[2.5rem] border border-slate-100 dark:border-white/5 shadow-xl">
              <h3 className="text-xl font-black mb-8 text-brand-blue dark:text-white">Cấu hình mô phỏng</h3>
              
              <div className="space-y-8">
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Khoản vay ban đầu</label>
                    <span className="text-sm font-black text-brand-blue dark:text-white tabular-nums">{initialLoan.toLocaleString()}đ</span>
                  </div>
                  <input 
                    type="range" 
                    min="5000000" 
                    max="50000000" 
                    step="1000000"
                    value={initialLoan}
                    onChange={(e) => setInitialLoan(Number(e.target.value))}
                    className="w-full accent-brand-gold"
                  />
                </div>

                <div className="space-y-4">
                  <div className="flex justify-between">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Lãi suất hàng tháng</label>
                    <span className="text-sm font-black text-red-500">{monthlyInterest}%</span>
                  </div>
                  <input 
                    type="range" 
                    min="1" 
                    max="5" 
                    step="0.1"
                    value={monthlyInterest}
                    onChange={(e) => setMonthlyInterest(Number(e.target.value))}
                    className="w-full accent-red-500"
                  />
                </div>

                <div className="space-y-4">
                  <div className="flex justify-between">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Thanh toán tối thiểu</label>
                    <span className="text-sm font-black text-brand-gold">{minPaymentPercent}% dư nợ</span>
                  </div>
                  <input 
                    type="range" 
                    min="2" 
                    max="10" 
                    step="0.5"
                    value={minPaymentPercent}
                    onChange={(e) => setMinPaymentPercent(Number(e.target.value))}
                    className="w-full accent-brand-gold"
                  />
                </div>
              </div>

              <div className="mt-10 p-6 bg-red-500/5 rounded-2xl border border-red-500/10">
                <div className="flex gap-3 mb-3">
                  <Info className="w-5 h-5 text-red-500 shrink-0" />
                  <p className="text-xs font-bold text-red-500 leading-relaxed">
                    Cảnh báo: Khoản nợ đang tăng theo lãi kép. Khi số tiền thanh toán không đủ bù đắp lãi phát sinh, nợ sẽ tăng vô hạn.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-brand-blue p-8 rounded-[2.5rem] text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-red-500/20 rounded-full blur-3xl -mr-16 -mt-16" />
              <h4 className="text-lg font-black mb-6 relative z-10">Dự báo sau 3 năm</h4>
              <div className="space-y-4 relative z-10">
                <div className="flex justify-between items-end">
                  <span className="text-xs font-bold text-brand-white/40 uppercase tracking-widest">Tổng nợ còn lại</span>
                  <span className="text-2xl font-black text-red-500 tabular-nums">{statsAt(36).debt.toLocaleString()}đ</span>
                </div>
                <div className="flex justify-between items-end">
                  <span className="text-xs font-bold text-brand-white/40 uppercase tracking-widest">Tổng lãi đã trả</span>
                  <span className="text-xl font-black text-brand-gold tabular-nums">{statsAt(36).interest.toLocaleString()}đ</span>
                </div>
                <div className="pt-4 border-t border-white/10">
                  <p className="text-[10px] font-medium text-brand-white/60 italic leading-relaxed">
                    * Khoản vay {initialLoan/1000000} triệu có thể tăng lên gấp {Math.round(statsAt(36).debt / initialLoan)} lần sau 36 tháng.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Chart and Timeline */}
          <div className="lg:col-span-2 space-y-10">
            <div className="bg-slate-50 dark:bg-brand-navy p-10 rounded-[2.5rem] border border-slate-100 dark:border-white/5 shadow-xl h-[500px]">
              <div className="flex justify-between items-center mb-10">
                <h3 className="text-xl font-black text-brand-blue dark:text-white">Biểu đồ tăng trưởng nợ</h3>
                <div className="flex gap-4">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-red-500 rounded-full" />
                    <span className="text-[10px] font-black uppercase text-slate-400">Dư nợ</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-brand-gold rounded-full" />
                    <span className="text-[10px] font-black uppercase text-slate-400">Đã trả</span>
                  </div>
                </div>
              </div>
              
              <div className="h-[350px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={simulationData}>
                    <defs>
                      <linearGradient id="colorDebt" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#8892B015" />
                    <XAxis 
                      dataKey="month" 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{ fontSize: 10, fill: '#8892B0', fontWeight: 'bold' }}
                      interval={5}
                    />
                    <YAxis 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{ fontSize: 10, fill: '#8892B0', fontWeight: 'bold' }}
                      tickFormatter={(val) => `${val/1000000}M`}
                    />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: '#0A192F', 
                        borderRadius: '16px', 
                        border: 'none', 
                        boxShadow: '0 20px 25px -5px rgba(0,0,0,0.2)',
                        color: '#fff',
                        padding: '12px 16px'
                      }}
                      formatter={(val: number) => [`${val.toLocaleString()}đ`]}
                      itemStyle={{ color: '#fff', fontWeight: 'bold', fontSize: '12px' }}
                    />
                    <Area type="monotone" dataKey="debt" stroke="#ef4444" strokeWidth={4} fillOpacity={1} fill="url(#colorDebt)" />
                    <Area type="monotone" dataKey="paid" stroke="#D4AF37" strokeWidth={2} fillOpacity={0} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="grid md:grid-cols-4 gap-6">
              {[6, 12, 24, 36].map((months) => (
                <motion.div 
                  key={months}
                  whileHover={{ y: -5 }}
                  className="bg-white dark:bg-brand-navy p-6 rounded-3xl border border-slate-100 dark:border-white/5 shadow-lg"
                >
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">Sau {months} tháng</p>
                  <p className="text-lg font-black text-brand-blue dark:text-white mb-1 tabular-nums">
                    {statsAt(months).debt.toLocaleString()}đ
                  </p>
                  <div className="flex items-center gap-1 text-[10px] font-bold text-red-500">
                    <TrendingUp className="w-3 h-3" />
                    <span>+{Math.round((statsAt(months).debt / initialLoan - 1) * 100)}%</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
