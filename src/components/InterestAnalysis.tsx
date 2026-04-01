import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell
} from 'recharts';
import { Info, HelpCircle, ArrowRight, ShieldCheck, AlertCircle, TrendingUp } from 'lucide-react';
import { cn } from '../lib/utils';

export default function InterestAnalysis() {
  const [loanAmount, setLoanAmount] = useState(100000000);
  const [nominalRate, setNominalRate] = useState(8.5);
  const [serviceFee, setServiceFee] = useState(2000000);
  const [insuranceFee, setInsuranceFee] = useState(1500000);
  const [duration, setDuration] = useState(12);

  const totalFees = serviceFee + insuranceFee;
  const actualPrincipal = loanAmount - totalFees;
  const totalInterest = loanAmount * (nominalRate / 100) * (duration / 12);
  const totalCost = totalInterest + totalFees;
  const actualAPR = ((totalCost / actualPrincipal) / (duration / 12)) * 100;

  const chartData = [
    { name: 'Lãi suất danh nghĩa', value: nominalRate, color: '#D4AF37' },
    { name: 'Lãi suất thực tế (APR)', value: actualAPR, color: '#ef4444' },
  ];

  return (
    <section id="interest-analysis" className="py-24 bg-slate-50 dark:bg-brand-navy/20">
      <div className="section-padding max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-brand-gold/10 text-brand-gold rounded-full text-xs font-black uppercase tracking-widest mb-6">
            <Info className="w-4 h-4" />
            Minh bạch tài chính
          </div>
          <h2 className="text-5xl font-black text-brand-blue dark:text-white tracking-tight mb-6">
            Phân tích <span className="text-brand-gold">Lãi suất thực tế</span>
          </h2>
          <p className="text-xl text-slate-500 dark:text-brand-white/60 max-w-2xl mx-auto font-medium">
            Đừng chỉ nhìn vào con số lãi suất danh nghĩa. Hãy hiểu rõ tổng chi phí thực tế bạn phải trả cho một khoản vay.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-10">
            <div className="bg-white dark:bg-brand-navy p-10 rounded-[2.5rem] shadow-xl border border-slate-100 dark:border-white/5">
              <h3 className="text-xl font-black mb-8 text-brand-blue dark:text-white">Thông số khoản vay</h3>
              
              <div className="space-y-8">
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Số tiền vay</label>
                    <span className="text-sm font-black text-brand-blue dark:text-white tabular-nums">{loanAmount.toLocaleString()}đ</span>
                  </div>
                  <input 
                    type="range" 
                    min="10000000" 
                    max="500000000" 
                    step="10000000"
                    value={loanAmount}
                    onChange={(e) => setLoanAmount(Number(e.target.value))}
                    className="w-full accent-brand-blue"
                  />
                </div>

                <div className="grid grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Phí dịch vụ</label>
                    <input 
                      type="number" 
                      value={serviceFee}
                      onChange={(e) => setServiceFee(Number(e.target.value))}
                      className="w-full px-4 py-3 bg-slate-50 dark:bg-brand-blue border border-slate-200 dark:border-white/5 rounded-xl text-sm font-bold outline-none focus:ring-2 focus:ring-brand-gold/50 transition-all dark:text-white"
                    />
                  </div>
                  <div className="space-y-4">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Phí bảo hiểm</label>
                    <input 
                      type="number" 
                      value={insuranceFee}
                      onChange={(e) => setInsuranceFee(Number(e.target.value))}
                      className="w-full px-4 py-3 bg-slate-50 dark:bg-brand-blue border border-slate-200 dark:border-white/5 rounded-xl text-sm font-bold outline-none focus:ring-2 focus:ring-brand-gold/50 transition-all dark:text-white"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="bg-brand-blue p-8 rounded-[2rem] text-white">
                <p className="text-[10px] font-black text-brand-white/40 uppercase tracking-widest mb-3">Lãi suất danh nghĩa</p>
                <h4 className="text-3xl font-black text-brand-gold">{nominalRate}%</h4>
                <p className="text-[10px] font-medium text-brand-white/60 mt-4 leading-relaxed italic">
                  * Con số thường được quảng cáo bởi các tổ chức tín dụng.
                </p>
              </div>
              <div className="bg-red-500 p-8 rounded-[2rem] text-white">
                <p className="text-[10px] font-black text-white/40 uppercase tracking-widest mb-3">Lãi suất thực tế (APR)</p>
                <h4 className="text-3xl font-black text-white">{actualAPR.toFixed(1)}%</h4>
                <p className="text-[10px] font-medium text-white/60 mt-4 leading-relaxed italic">
                  * Bao gồm tất cả các loại phí và lãi suất cộng dồn.
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-10">
            <div className="bg-white dark:bg-brand-navy p-10 rounded-[2.5rem] shadow-xl border border-slate-100 dark:border-white/5 h-[400px]">
              <h3 className="text-xl font-black mb-10 text-brand-blue dark:text-white">So sánh lãi suất</h3>
              <div className="h-[250px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData} layout="vertical">
                    <XAxis type="number" hide />
                    <YAxis 
                      dataKey="name" 
                      type="category" 
                      axisLine={false} 
                      tickLine={false} 
                      width={150}
                      tick={{ fontSize: 11, fill: '#8892B0', fontWeight: 'bold' }}
                    />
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
                      formatter={(val: number) => [`${val.toFixed(1)}%`]}
                      itemStyle={{ color: '#fff', fontWeight: 'bold' }}
                    />
                    <Bar dataKey="value" radius={[0, 10, 10, 0]} barSize={40}>
                      {chartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="bg-white dark:bg-brand-navy p-10 rounded-[2.5rem] shadow-xl border border-slate-100 dark:border-white/5">
              <h3 className="text-xl font-black mb-8 text-brand-blue dark:text-white">Tổng chi phí phát sinh</h3>
              <div className="space-y-6">
                <div className="flex justify-between items-end">
                  <span className="text-sm font-bold text-slate-500 dark:text-brand-white/60">Tổng tiền lãi</span>
                  <span className="text-lg font-black text-brand-blue dark:text-white tabular-nums">{totalInterest.toLocaleString()}đ</span>
                </div>
                <div className="flex justify-between items-end">
                  <span className="text-sm font-bold text-slate-500 dark:text-brand-white/60">Tổng các loại phí</span>
                  <span className="text-lg font-black text-brand-blue dark:text-white tabular-nums">{totalFees.toLocaleString()}đ</span>
                </div>
                <div className="pt-6 border-t border-slate-100 dark:border-white/5">
                  <div className="flex justify-between items-end">
                    <span className="text-sm font-black text-red-500 uppercase tracking-widest">Tổng chi phí thực tế</span>
                    <span className="text-3xl font-black text-red-500 tabular-nums">{totalCost.toLocaleString()}đ</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
