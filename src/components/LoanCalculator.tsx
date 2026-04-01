import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { Calculator, Info } from 'lucide-react';

export default function LoanCalculator() {
  const [amount, setAmount] = useState(100000000);
  const [term, setTerm] = useState(12);
  const [rate, setRate] = useState(8.5);
  const [emi, setEmi] = useState(0);
  const [totalInterest, setTotalInterest] = useState(0);
  const [totalPayment, setTotalPayment] = useState(0);

  useEffect(() => {
    const r = rate / 12 / 100;
    const n = term;
    const emiValue = (amount * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    
    if (isFinite(emiValue)) {
      setEmi(emiValue);
      const total = emiValue * n;
      setTotalPayment(total);
      setTotalInterest(total - amount);
    }
  }, [amount, term, rate]);

  const chartData = [
    { name: 'Tiền gốc', value: amount, color: '#0A192F' },
    { name: 'Tiền lãi', value: totalInterest, color: '#D4AF37' },
  ];

  return (
    <section id="calculator" className="py-24 bg-white dark:bg-brand-blue">
      <div className="section-padding">
        <div className="text-center mb-20">
          <h2 className="text-5xl font-extrabold font-display mb-6 text-brand-blue dark:text-white tracking-tight">Công cụ tính toán tài chính</h2>
          <p className="text-xl text-slate-600 dark:text-brand-white/60 max-w-3xl mx-auto font-medium">
            Lập kế hoạch tài chính chính xác với công cụ tính toán thông minh của CBT88 Credit. Ước tính số tiền trả hàng tháng và tổng chi phí lãi suất một cách minh bạch.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white dark:bg-brand-navy p-10 rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.05)] border border-slate-100 dark:border-white/5"
          >
            <div className="flex items-center gap-4 mb-10">
              <div className="w-12 h-12 bg-brand-blue dark:bg-brand-gold rounded-2xl flex items-center justify-center shadow-lg">
                <Calculator className="text-white dark:text-brand-blue w-6 h-6" />
              </div>
              <h3 className="text-2xl font-black text-brand-blue dark:text-white tracking-tight">Tùy chỉnh khoản vay</h3>
            </div>

            <div className="space-y-10">
              {/* Amount Slider */}
              <div className="space-y-5">
                <div className="flex justify-between items-end">
                  <label className="text-sm font-bold text-slate-500 dark:text-brand-white/40 uppercase tracking-widest">Số tiền vay</label>
                  <span className="text-3xl font-black text-brand-blue dark:text-brand-gold tracking-tighter">{amount.toLocaleString()}đ</span>
                </div>
                <div className="relative h-3 bg-slate-100 dark:bg-slate-800 rounded-full">
                  <input 
                    type="range" 
                    min="10000000" 
                    max="5000000000" 
                    step="10000000"
                    value={amount}
                    onChange={(e) => setAmount(Number(e.target.value))}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                  />
                  <div 
                    className="absolute top-0 left-0 h-full bg-brand-blue dark:bg-brand-gold rounded-full shadow-[0_0_15px_rgba(10,25,47,0.3)]"
                    style={{ width: `${((amount - 10000000) / (5000000000 - 10000000)) * 100}%` }}
                  />
                  <div 
                    className="absolute top-1/2 -translate-y-1/2 w-6 h-6 bg-white border-4 border-brand-blue dark:border-brand-gold rounded-full shadow-lg z-20"
                    style={{ left: `calc(${((amount - 10000000) / (5000000000 - 10000000)) * 100}% - 12px)` }}
                  />
                </div>
                <div className="flex justify-between text-xs font-bold text-slate-400 dark:text-brand-white/20">
                  <span>10.000.000đ</span>
                  <span>5.000.000.000đ</span>
                </div>
              </div>

              {/* Term Slider */}
              <div className="space-y-5">
                <div className="flex justify-between items-end">
                  <label className="text-sm font-bold text-slate-500 dark:text-brand-white/40 uppercase tracking-widest">Thời gian vay</label>
                  <span className="text-3xl font-black text-brand-blue dark:text-brand-gold tracking-tighter">{term} tháng</span>
                </div>
                <div className="relative h-3 bg-slate-100 dark:bg-slate-800 rounded-full">
                  <input 
                    type="range" 
                    min="6" 
                    max="360" 
                    step="6"
                    value={term}
                    onChange={(e) => setTerm(Number(e.target.value))}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                  />
                  <div 
                    className="absolute top-0 left-0 h-full bg-brand-blue dark:bg-brand-gold rounded-full shadow-[0_0_15px_rgba(10,25,47,0.3)]"
                    style={{ width: `${((term - 6) / (360 - 6)) * 100}%` }}
                  />
                  <div 
                    className="absolute top-1/2 -translate-y-1/2 w-6 h-6 bg-white border-4 border-brand-blue dark:border-brand-gold rounded-full shadow-lg z-20"
                    style={{ left: `calc(${((term - 6) / (360 - 6)) * 100}% - 12px)` }}
                  />
                </div>
                <div className="flex justify-between text-xs font-bold text-slate-400 dark:text-brand-white/20">
                  <span>6 tháng</span>
                  <span>30 năm</span>
                </div>
              </div>

              {/* Interest Rate Slider */}
              <div className="space-y-5">
                <div className="flex justify-between items-end">
                  <label className="text-sm font-bold text-slate-500 dark:text-brand-white/40 uppercase tracking-widest">Lãi suất năm</label>
                  <span className="text-3xl font-black text-brand-blue dark:text-brand-gold tracking-tighter">{rate}%</span>
                </div>
                <div className="relative h-3 bg-slate-100 dark:bg-slate-800 rounded-full">
                  <input 
                    type="range" 
                    min="1" 
                    max="25" 
                    step="0.1"
                    value={rate}
                    onChange={(e) => setRate(Number(e.target.value))}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                  />
                  <div 
                    className="absolute top-0 left-0 h-full bg-brand-blue dark:bg-brand-gold rounded-full shadow-[0_0_15px_rgba(10,25,47,0.3)]"
                    style={{ width: `${((rate - 1) / (25 - 1)) * 100}%` }}
                  />
                  <div 
                    className="absolute top-1/2 -translate-y-1/2 w-6 h-6 bg-white border-4 border-brand-blue dark:border-brand-gold rounded-full shadow-lg z-20"
                    style={{ left: `calc(${((rate - 1) / (25 - 1)) * 100}% - 12px)` }}
                  />
                </div>
                <div className="flex justify-between text-xs font-bold text-slate-400 dark:text-brand-white/20">
                  <span>1%</span>
                  <span>25%</span>
                </div>
              </div>
            </div>

            <div className="mt-12 p-6 bg-slate-50 dark:bg-brand-blue/30 border-2 border-dashed border-slate-200 dark:border-white/10 rounded-2xl flex gap-4">
              <Info className="w-6 h-6 text-brand-gold shrink-0 mt-1" />
              <p className="text-sm text-slate-500 dark:text-brand-white/60 leading-relaxed font-medium">
                Kết quả tính toán chỉ mang tính chất tham khảo. Lãi suất thực tế sẽ được áp dụng dựa trên kết quả thẩm định hồ sơ tín dụng của bạn tại CBT88 Credit.
              </p>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col gap-8"
          >
            <div className="bg-brand-blue dark:bg-brand-navy p-10 rounded-[2.5rem] shadow-2xl text-center relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-gold/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
              <p className="text-sm font-bold text-brand-white/40 uppercase tracking-[0.2em] mb-4">Số tiền trả hàng tháng</p>
              <h4 className="text-6xl font-black text-white dark:text-brand-gold mb-10 tracking-tighter">
                {emi.toLocaleString(undefined, { maximumFractionDigits: 0 })}đ
              </h4>
              
              <div className="grid grid-cols-2 gap-10 w-full border-t border-white/10 pt-10">
                <div className="text-left">
                  <p className="text-xs text-brand-white/40 font-bold uppercase tracking-widest mb-2">Tổng nợ gốc</p>
                  <p className="text-2xl font-black text-white tracking-tight">{amount.toLocaleString()}đ</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-brand-white/40 font-bold uppercase tracking-widest mb-2">Tổng lãi suất</p>
                  <p className="text-2xl font-black text-white tracking-tight">{totalInterest.toLocaleString(undefined, { maximumFractionDigits: 0 })}đ</p>
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-brand-navy p-10 rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.05)] border border-slate-100 dark:border-white/5 h-[350px]">
              <h4 className="text-lg font-black mb-6 text-brand-blue dark:text-white tracking-tight">Cơ cấu khoản vay</h4>
              <div className="h-[200px]">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={chartData}
                      cx="50%"
                      cy="50%"
                      innerRadius={65}
                      outerRadius={85}
                      paddingAngle={8}
                      dataKey="value"
                      stroke="none"
                    >
                      {chartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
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
                      formatter={(value: number) => `${value.toLocaleString(undefined, { maximumFractionDigits: 0 })}đ`}
                    />
                    <Legend 
                      verticalAlign="bottom" 
                      height={36}
                      iconType="circle"
                      formatter={(value) => <span className="text-sm font-bold text-slate-600 dark:text-brand-white/60 ml-2">{value}</span>}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
