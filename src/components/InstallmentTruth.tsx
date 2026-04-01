import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell
} from 'recharts';
import { Info, HelpCircle, ArrowRight, ShieldCheck, AlertCircle, TrendingUp, ShoppingCart, CreditCard } from 'lucide-react';
import { cn } from '../lib/utils';

export default function InstallmentTruth() {
  const [marketPrice, setMarketPrice] = useState(20000000);
  const [insuranceFee, setInsuranceFee] = useState(1200000);
  const [conversionFee, setConversionFee] = useState(800000);
  const [hiddenCharges, setHiddenCharges] = useState(500000);

  const installmentPrice = marketPrice + insuranceFee + conversionFee + hiddenCharges;
  const totalDifference = installmentPrice - marketPrice;
  const differencePercent = (totalDifference / marketPrice) * 100;

  const chartData = [
    { name: 'Mua trực tiếp', value: marketPrice, color: '#0A192F' },
    { name: 'Trả góp 0%', value: installmentPrice, color: '#D4AF37' },
  ];

  return (
    <section id="installment-truth" className="py-24 bg-white dark:bg-brand-blue">
      <div className="section-padding max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-brand-gold/10 text-brand-gold rounded-full text-xs font-black uppercase tracking-widest mb-6">
            <HelpCircle className="w-4 h-4" />
            Sự thật về trả góp
          </div>
          <h2 className="text-5xl font-black text-brand-blue dark:text-white tracking-tight mb-6">
            Trả góp 0% <span className="text-brand-gold">có thực sự miễn phí?</span>
          </h2>
          <p className="text-xl text-slate-500 dark:text-brand-white/60 max-w-2xl mx-auto font-medium">
            Phân tích các loại phí ẩn đằng sau những lời quảng cáo "trả góp 0% lãi suất".
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-10">
          <div className="lg:col-span-1 space-y-8">
            <div className="bg-slate-50 dark:bg-brand-navy p-8 rounded-[2.5rem] border border-slate-100 dark:border-white/5 shadow-xl">
              <h3 className="text-xl font-black mb-8 text-brand-blue dark:text-white">Thông số sản phẩm</h3>
              
              <div className="space-y-8">
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Giá niêm yết</label>
                    <span className="text-sm font-black text-brand-blue dark:text-white tabular-nums">{marketPrice.toLocaleString()}đ</span>
                  </div>
                  <input 
                    type="range" 
                    min="5000000" 
                    max="100000000" 
                    step="1000000"
                    value={marketPrice}
                    onChange={(e) => setMarketPrice(Number(e.target.value))}
                    className="w-full accent-brand-blue"
                  />
                </div>

                <div className="space-y-6">
                  <div className="space-y-4">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Phí bảo hiểm khoản vay</label>
                    <input 
                      type="number" 
                      value={insuranceFee}
                      onChange={(e) => setInsuranceFee(Number(e.target.value))}
                      className="w-full px-4 py-3 bg-slate-50 dark:bg-brand-blue border border-slate-200 dark:border-white/5 rounded-xl text-sm font-bold outline-none focus:ring-2 focus:ring-brand-gold/50 transition-all dark:text-white"
                    />
                  </div>
                  <div className="space-y-4">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Phí chuyển đổi trả góp</label>
                    <input 
                      type="number" 
                      value={conversionFee}
                      onChange={(e) => setConversionFee(Number(e.target.value))}
                      className="w-full px-4 py-3 bg-slate-50 dark:bg-brand-blue border border-slate-200 dark:border-white/5 rounded-xl text-sm font-bold outline-none focus:ring-2 focus:ring-brand-gold/50 transition-all dark:text-white"
                    />
                  </div>
                  <div className="space-y-4">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Các loại phí ẩn khác</label>
                    <input 
                      type="number" 
                      value={hiddenCharges}
                      onChange={(e) => setHiddenCharges(Number(e.target.value))}
                      className="w-full px-4 py-3 bg-slate-50 dark:bg-brand-blue border border-slate-200 dark:border-white/5 rounded-xl text-sm font-bold outline-none focus:ring-2 focus:ring-brand-gold/50 transition-all dark:text-white"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-10">
            <div className="grid md:grid-cols-2 gap-10">
              <div className="bg-white dark:bg-brand-navy p-10 rounded-[2.5rem] shadow-xl border border-slate-100 dark:border-white/5 h-[400px]">
                <h3 className="text-xl font-black mb-10 text-brand-blue dark:text-white">So sánh tổng giá</h3>
                <div className="h-[250px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#8892B015" />
                      <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#8892B0', fontWeight: 'bold' }} />
                      <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#8892B0', fontWeight: 'bold' }} tickFormatter={(val) => `${val/1000000}M`} />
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
                        formatter={(val: number) => [`${val.toLocaleString()}đ`]}
                        itemStyle={{ color: '#fff', fontWeight: 'bold' }}
                      />
                      <Bar dataKey="value" radius={[10, 10, 0, 0]} barSize={60}>
                        {chartData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="bg-brand-blue p-10 rounded-[2.5rem] text-white relative overflow-hidden shadow-2xl shadow-brand-blue/30">
                <div className="absolute top-0 right-0 w-40 h-40 bg-brand-gold/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                <h3 className="text-xl font-black mb-10 relative z-10">Phân tích chênh lệch</h3>
                <div className="space-y-8 relative z-10">
                  <div className="flex justify-between items-end">
                    <span className="text-xs font-bold text-brand-white/40 uppercase tracking-widest">Tổng chênh lệch</span>
                    <span className="text-3xl font-black text-brand-gold tabular-nums">{totalDifference.toLocaleString()}đ</span>
                  </div>
                  <div className="flex justify-between items-end">
                    <span className="text-xs font-bold text-brand-white/40 uppercase tracking-widest">Tỷ lệ chênh lệch</span>
                    <span className="text-2xl font-black text-red-500 tabular-nums">+{differencePercent.toFixed(1)}%</span>
                  </div>
                  <div className="pt-8 border-t border-white/10">
                    <div className="flex items-center gap-3 p-4 bg-white/5 rounded-2xl border border-white/10">
                      <AlertCircle className="w-6 h-6 text-brand-gold shrink-0" />
                      <p className="text-xs font-bold text-brand-white/80 leading-relaxed">
                        Chi phí thực tế cao hơn mua trực tiếp do các loại phí dịch vụ và bảo hiểm đi kèm.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-slate-50 dark:bg-brand-navy p-10 rounded-[2.5rem] border border-slate-100 dark:border-white/5 shadow-xl">
              <h3 className="text-xl font-black mb-8 text-brand-blue dark:text-white">Kết luận từ chuyên gia</h3>
              <div className="grid md:grid-cols-2 gap-10">
                <div className="space-y-6">
                  <div className="flex gap-4">
                    <div className="w-12 h-12 bg-green-500/10 rounded-2xl flex items-center justify-center shrink-0">
                      <ShoppingCart className="w-6 h-6 text-green-500" />
                    </div>
                    <div>
                      <h4 className="text-sm font-black text-brand-blue dark:text-white mb-1">Mua trực tiếp</h4>
                      <p className="text-xs font-medium text-slate-500 dark:text-brand-white/60 leading-relaxed">
                        Tiết kiệm tối đa chi phí. Không phát sinh nợ. Phù hợp khi bạn đã có đủ ngân sách.
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-12 h-12 bg-brand-gold/10 rounded-2xl flex items-center justify-center shrink-0">
                      <CreditCard className="w-6 h-6 text-brand-gold" />
                    </div>
                    <div>
                      <h4 className="text-sm font-black text-brand-blue dark:text-white mb-1">Trả góp 0%</h4>
                      <p className="text-xs font-medium text-slate-500 dark:text-brand-white/60 leading-relaxed">
                        Giảm áp lực tài chính tức thời. Tuy nhiên tổng chi phí sẽ cao hơn do các loại phí ẩn.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="p-8 bg-brand-blue text-white rounded-3xl border border-white/10 shadow-lg">
                  <p className="text-sm font-black mb-4 tracking-tight">Lời khuyên:</p>
                  <p className="text-xs font-medium text-brand-white/80 leading-relaxed italic">
                    "Hãy luôn cộng dồn tất cả các loại phí dịch vụ, phí chuyển đổi và bảo hiểm trước khi quyết định trả góp 0%. Đôi khi vay tiêu dùng truyền thống với lãi suất rõ ràng lại rẻ hơn."
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
