import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';
import { 
  Clock, ArrowRight, Zap, CheckCircle2, AlertCircle, TrendingUp
} from 'lucide-react';
import { cn } from '../lib/utils';

interface RepaymentSimulationProps {
  loanAmount?: number;
  annualRate?: number;
  term?: number;
}

type ScenarioType = 'on-time' | 'late' | 'early';

export default function RepaymentSimulation({ 
  loanAmount = 500000000, 
  annualRate = 8.5, 
  term = 12 
}: RepaymentSimulationProps) {
  const [scenario, setScenario] = useState<ScenarioType>('on-time');

  // Monthly Interest Rate
  const monthlyRate = annualRate / 100 / 12;

  // Monthly Installment (Amortization Formula)
  const monthlyInstallment = useMemo(() => {
    return Math.round(
      (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, term)) /
      (Math.pow(1 + monthlyRate, term) - 1)
    );
  }, [loanAmount, monthlyRate, term]);

  // Generate Schedule based on Scenario
  const scheduleData = useMemo(() => {
    let remainingPrincipal = loanAmount;
    const data = [];
    let totalInterest = 0;
    let totalPenalty = 0;
    let totalPaid = 0;
    let monthsPaidCount = 3; // Current progress anchor

    for (let i = 1; i <= term; i++) {
      let currentInterest = Math.round(remainingPrincipal * monthlyRate);
      let currentPrincipal = monthlyInstallment - currentInterest;
      let penalty = 0;
      let status: 'Đúng hạn' | 'Trễ hạn' | 'Trả sớm' | 'Chờ' = i <= monthsPaidCount ? 'Đúng hạn' : 'Chờ';
      
      // Scenario modifications
      if (scenario === 'late' && i === 4) {
        penalty = Math.round(monthlyInstallment * 0.05); // 5% penalty for month 4
        status = 'Trễ hạn';
      }
      
      if (scenario === 'early' && i > 6) {
        // If early payoff at month 6, remaining months are 0
        remainingPrincipal = 0;
        currentPrincipal = 0;
        currentInterest = 0;
        status = 'Trả sớm';
      } else {
        remainingPrincipal -= currentPrincipal;
        if (scenario === 'early' && i === 6) {
          status = 'Trả sớm';
        }
      }

      const totalMonthly = currentPrincipal + currentInterest + penalty;
      totalInterest += currentInterest;
      totalPenalty += penalty;
      totalPaid += totalMonthly;

      data.push({
        month: `Tháng ${i}`,
        principal: currentPrincipal,
        interest: currentInterest,
        penalty: penalty,
        total: totalMonthly,
        remaining: Math.max(0, Math.round(remainingPrincipal)),
        status: status,
        isLate: status === 'Trễ hạn',
        isEarly: status === 'Trả sớm'
      });
    }

    return { data, totalInterest, totalPenalty, totalPaid };
  }, [loanAmount, monthlyRate, term, monthlyInstallment, scenario]);

  const stats = useMemo(() => {
    const savings = scenario === 'early' ? 
      (loanAmount * (annualRate/100) * (6/12)) * 0.4 : 0; // Rough estimate of savings
    
    return {
      totalInterest: scheduleData.totalInterest,
      totalPenalty: scheduleData.totalPenalty,
      savings: Math.round(savings),
      completionDate: scenario === 'early' ? '15/10/2026' : scenario === 'late' ? '15/05/2027' : '15/04/2027'
    };
  }, [scenario, scheduleData, loanAmount, annualRate]);

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('vi-VN').format(val) + ' VNĐ';
  };

  return (
    <section id="repayment-simulation" className="py-24 bg-slate-50 dark:bg-brand-navy/20 overflow-hidden">
      <div className="section-padding max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-16 gap-8">
          <div className="max-w-3xl">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-brand-blue/10 text-brand-blue rounded-full text-xs font-black uppercase tracking-widest mb-6"
            >
              <Zap className="w-4 h-4" />
              Công cụ mô phỏng tài chính
            </motion.div>
            <h2 className="text-4xl md:text-5xl font-black text-brand-blue dark:text-white tracking-tight mb-6">
              Mô phỏng <span className="text-brand-gold">tiến trình trả nợ</span>
            </h2>
            <p className="text-lg md:text-xl text-slate-500 dark:text-brand-white/60 font-medium leading-relaxed">
              Theo dõi lộ trình thanh toán và giả lập các tình huống tài chính để tối ưu hóa kế hoạch trả nợ của bạn.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 w-full lg:w-auto">
            {[
              { id: 'on-time', label: 'Trả đúng hạn', color: 'bg-brand-blue' },
              { id: 'late', label: 'Trễ hạn', color: 'bg-red-500' },
              { id: 'early', label: 'Trả trước hạn', color: 'bg-green-500' }
            ].map((btn) => (
              <button 
                key={btn.id}
                onClick={() => setScenario(btn.id as ScenarioType)}
                className={cn(
                  "flex-1 lg:flex-none px-6 py-4 rounded-2xl text-sm font-black transition-all whitespace-nowrap border-2",
                  scenario === btn.id 
                    ? `${btn.color} text-white border-transparent shadow-xl scale-105` 
                    : "bg-white dark:bg-white/5 text-slate-500 border-slate-100 dark:border-white/10 hover:border-brand-gold/30"
                )}
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-10">
          {/* Summary Cards */}
          <div className="lg:col-span-4 space-y-8">
            <div className="bg-white dark:bg-brand-navy p-8 md:p-10 rounded-[2.5rem] border border-slate-100 dark:border-white/5 shadow-xl">
              <h3 className="text-xl font-black mb-8 text-brand-blue dark:text-white flex items-center gap-3">
                <Clock className="w-6 h-6 text-brand-gold" />
                Tiến độ hiện tại
              </h3>
              
              <div className="mb-8">
                <div className="flex justify-between items-end mb-4">
                  <span className="text-xs font-black text-slate-400 uppercase tracking-widest whitespace-nowrap">Đã thanh toán</span>
                  <span className="text-2xl md:text-3xl font-black text-brand-blue dark:text-white whitespace-nowrap tabular-nums">
                    {scenario === 'early' ? '6' : '3'} / {term} tháng
                  </span>
                </div>
                <div className="w-full h-4 bg-slate-100 dark:bg-white/5 rounded-full overflow-hidden shadow-inner">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${(scenario === 'early' ? 6 : 3) / term * 100}%` }}
                    className={cn(
                      "h-full shadow-[0_0_15px_rgba(212,175,55,0.4)]",
                      scenario === 'late' ? "bg-red-500" : "bg-brand-gold"
                    )}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4">
                <div className="p-5 bg-slate-50 dark:bg-brand-blue/20 rounded-2xl border border-slate-100 dark:border-white/5">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 whitespace-nowrap">Số tiền trả hàng tháng</p>
                  <p className="text-lg md:text-xl font-black text-brand-blue dark:text-white truncate tabular-nums">
                    {formatCurrency(monthlyInstallment)}
                  </p>
                </div>
                <div className="p-5 bg-slate-50 dark:bg-brand-blue/20 rounded-2xl border border-slate-100 dark:border-white/5">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 whitespace-nowrap">Trạng thái mô phỏng</p>
                  <div className="flex items-center gap-2">
                    <div className={cn(
                      "w-2 h-2 rounded-full animate-pulse",
                      scenario === 'on-time' ? "bg-green-500" : scenario === 'late' ? "bg-red-500" : "bg-brand-gold"
                    )} />
                    <p className={cn(
                      "text-lg md:text-xl font-black whitespace-nowrap",
                      scenario === 'on-time' ? "text-green-500" : scenario === 'late' ? "text-red-500" : "text-brand-gold"
                    )}>
                      {scenario === 'on-time' ? 'Đúng hạn' : scenario === 'late' ? 'Trễ hạn' : 'Trả sớm'}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-brand-blue p-8 md:p-10 rounded-[2.5rem] text-white shadow-2xl shadow-brand-blue/30 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-48 h-48 bg-brand-gold/10 rounded-full blur-3xl" />
              <h3 className="text-xl font-black mb-8 relative z-10">Tác động tài chính</h3>
              <div className="space-y-6 relative z-10">
                <div className="flex justify-between items-center gap-4">
                  <span className="text-sm font-bold text-brand-white/60 whitespace-nowrap">Tổng lãi phải trả</span>
                  <span className="text-sm md:text-base font-black truncate tabular-nums">{formatCurrency(stats.totalInterest)}</span>
                </div>
                <div className="flex justify-between items-center gap-4">
                  <span className="text-sm font-bold text-brand-white/60 whitespace-nowrap">Tổng phí phạt</span>
                  <span className={cn("text-sm md:text-base font-black truncate tabular-nums", stats.totalPenalty > 0 ? "text-red-400" : "text-brand-white/40")}>
                    {formatCurrency(stats.totalPenalty)}
                  </span>
                </div>
                {stats.savings > 0 && (
                  <motion.div 
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="flex justify-between items-center gap-4 text-green-400"
                  >
                    <span className="text-sm font-bold whitespace-nowrap">Số tiền tiết kiệm</span>
                    <span className="text-sm md:text-base font-black truncate tabular-nums">-{formatCurrency(stats.savings)}</span>
                  </motion.div>
                )}
                <div className="h-px bg-white/10 my-6" />
                <div>
                  <p className="text-[10px] font-black text-brand-white/40 uppercase tracking-widest mb-1 whitespace-nowrap">Ngày hoàn tất dự kiến</p>
                  <p className="text-2xl md:text-3xl font-black text-brand-gold tracking-tighter whitespace-nowrap">
                    {stats.completionDate}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Chart Section */}
          <div className="lg:col-span-8 space-y-10">
            <div className="bg-white dark:bg-brand-navy p-8 md:p-10 rounded-[2.5rem] border border-slate-100 dark:border-white/5 shadow-xl">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
                <h3 className="text-xl font-black text-brand-blue dark:text-white">Dự báo tiến độ trả nợ</h3>
                <div className="flex flex-wrap items-center gap-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                  <div className="flex items-center gap-1.5 whitespace-nowrap">
                    <div className="w-3 h-3 bg-brand-gold rounded-full" /> Dư nợ
                  </div>
                  <div className="flex items-center gap-1.5 whitespace-nowrap">
                    <div className="w-3 h-3 bg-brand-blue dark:bg-brand-white/20 rounded-full" /> Tiền lãi
                  </div>
                  {scenario === 'late' && (
                    <div className="flex items-center gap-1.5 text-red-500 whitespace-nowrap">
                      <div className="w-3 h-3 bg-red-500 rounded-full" /> Điểm trễ hạn
                    </div>
                  )}
                </div>
              </div>
              <div className="h-[400px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={scheduleData.data}>
                    <defs>
                      <linearGradient id="colorRemaining" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#D4AF37" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#D4AF37" stopOpacity={0}/>
                      </linearGradient>
                      <linearGradient id="colorInterest" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#8892B0" stopOpacity={0.1}/>
                        <stop offset="95%" stopColor="#8892B0" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#8892B015" />
                    <XAxis 
                      dataKey="month" 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{ fontSize: 10, fill: '#8892B0', fontWeight: 'bold' }} 
                    />
                    <YAxis 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{ fontSize: 10, fill: '#8892B0', fontWeight: 'bold' }}
                      tickFormatter={(val) => `${(val/1000000).toFixed(0)}M`}
                    />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: '#0A192F', 
                        borderRadius: '20px', 
                        border: '1px solid rgba(255,255,255,0.1)', 
                        boxShadow: '0 25px 50px -12px rgba(0,0,0,0.5)',
                        color: '#fff',
                        padding: '20px'
                      }}
                      itemStyle={{ color: '#fff', fontWeight: 'bold', fontSize: '12px' }}
                      formatter={(value: number) => formatCurrency(value)}
                    />
                    <Area 
                      type="monotone" 
                      dataKey="remaining" 
                      stroke="#D4AF37" 
                      strokeWidth={4}
                      fillOpacity={1} 
                      fill="url(#colorRemaining)" 
                      animationDuration={1000}
                    />
                    <Area 
                      type="monotone" 
                      dataKey="interest" 
                      stroke="#8892B0" 
                      strokeWidth={2}
                      fillOpacity={1} 
                      fill="url(#colorInterest)" 
                      animationDuration={1000}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Table Section */}
            <div className="bg-white dark:bg-brand-navy rounded-[2.5rem] border border-slate-100 dark:border-white/5 shadow-xl overflow-hidden">
              <div className="p-8 border-b border-slate-100 dark:border-white/5 flex flex-col sm:flex-row justify-between items-start sm:items-center bg-slate-50/50 dark:bg-white/5 gap-4">
                <h3 className="text-xl font-black text-brand-blue dark:text-white">Kế hoạch trả nợ chi tiết</h3>
                <div className="flex items-center gap-4">
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest whitespace-nowrap">Đơn vị: VNĐ</span>
                  <button className="text-xs font-black text-brand-gold uppercase tracking-widest hover:underline flex items-center gap-2 whitespace-nowrap">
                    Tải xuống <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left min-w-[800px]">
                  <thead>
                    <tr className="bg-slate-50 dark:bg-brand-navy/40 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                      <th className="px-8 py-5 whitespace-nowrap">Tháng</th>
                      <th className="px-8 py-5 whitespace-nowrap">Trạng thái</th>
                      <th className="px-8 py-5 text-right whitespace-nowrap">Gốc</th>
                      <th className="px-8 py-5 text-right whitespace-nowrap">Lãi</th>
                      <th className="px-8 py-5 text-right whitespace-nowrap">Phí phạt</th>
                      <th className="px-8 py-5 text-right whitespace-nowrap">Tổng trả</th>
                      <th className="px-8 py-5 text-right whitespace-nowrap">Dư nợ còn lại</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-white/5">
                    <AnimatePresence mode="popLayout">
                      {scheduleData.data.map((row, i) => (
                        <motion.tr 
                          key={`${scenario}-${i}`}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className={cn(
                            "hover:bg-slate-50 dark:hover:bg-white/5 transition-colors group",
                            row.status === 'Đúng hạn' && "bg-green-500/5",
                            row.status === 'Trễ hạn' && "bg-red-500/5",
                            row.status === 'Trả sớm' && "bg-brand-gold/5"
                          )}
                        >
                          <td className="px-8 py-5 text-sm font-black text-brand-blue dark:text-white whitespace-nowrap">{row.month}</td>
                          <td className="px-8 py-5">
                            <span className={cn(
                              "px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest whitespace-nowrap",
                              row.status === 'Đúng hạn' ? "bg-green-500/10 text-green-500" :
                              row.status === 'Trễ hạn' ? "bg-red-500/10 text-red-500" :
                              row.status === 'Trả sớm' ? "bg-brand-gold/10 text-brand-gold" :
                              "bg-slate-100 dark:bg-white/5 text-slate-400"
                            )}>
                              {row.status}
                            </span>
                          </td>
                          <td className="px-8 py-5 text-sm font-bold text-slate-600 dark:text-brand-white/80 text-right tabular-nums whitespace-nowrap">
                            {row.principal.toLocaleString()}
                          </td>
                          <td className="px-8 py-5 text-sm font-bold text-slate-600 dark:text-brand-white/80 text-right tabular-nums whitespace-nowrap">
                            {row.interest.toLocaleString()}
                          </td>
                          <td className={cn(
                            "px-8 py-5 text-sm font-bold text-right tabular-nums whitespace-nowrap",
                            row.penalty > 0 ? "text-red-500" : "text-slate-300 dark:text-white/10"
                          )}>
                            {row.penalty > 0 ? `+${row.penalty.toLocaleString()}` : '0'}
                          </td>
                          <td className="px-8 py-5 text-sm font-black text-brand-blue dark:text-white text-right tabular-nums whitespace-nowrap">
                            {row.total.toLocaleString()}
                          </td>
                          <td className="px-8 py-5 text-sm font-black text-brand-gold text-right tabular-nums whitespace-nowrap">
                            {row.remaining.toLocaleString()}
                          </td>
                        </motion.tr>
                      ))}
                    </AnimatePresence>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
