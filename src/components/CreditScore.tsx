import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell
} from 'recharts';
import { 
  ShieldCheck, TrendingUp, AlertCircle, Info, 
  CheckCircle2, XCircle, AlertTriangle, Calendar, Bell, Phone, MessageSquare
} from 'lucide-react';
import { cn } from '../lib/utils';

export default function CreditScore() {
  const [score, setScore] = useState(750);
  const [history, setHistory] = useState([
    { month: 'Tháng 1', score: 750, isLate: false }
  ]);
  const [missedPayments, setMissedPayments] = useState(0);
  const [showNotification, setShowNotification] = useState(false);
  const [notificationType, setNotificationType] = useState<'warning' | 'collection' | 'penalty'>('warning');

  const status = useMemo(() => {
    if (score >= 700) return { label: 'Tín dụng tốt', color: 'text-green-500', bg: 'bg-green-500/10', icon: CheckCircle2, rate: '8.5%' };
    if (score >= 600) return { label: 'Cảnh báo', color: 'text-brand-gold', bg: 'bg-brand-gold/10', icon: AlertTriangle, rate: '12.5%' };
    return { label: 'Nợ xấu', color: 'text-red-500', bg: 'bg-red-500/10', icon: XCircle, rate: '18.0%+' };
  }, [score]);

  const consequences = useMemo(() => {
    if (score >= 700) return [
      'Dễ dàng phê duyệt khoản vay mới',
      'Lãi suất ưu đãi nhất thị trường',
      'Hạn mức tín dụng cao'
    ];
    if (score >= 600) return [
      'Khoản vay có thể bị xem xét kỹ hơn',
      'Lãi suất tăng thêm 2-5%',
      'Hạn mức tín dụng bị giới hạn'
    ];
    return [
      'Bị từ chối hầu hết các khoản vay',
      'Lãi suất phạt cực cao',
      'Khó khăn khi mở thẻ tín dụng mới'
    ];
  }, [score]);

  const handleMissPayment = () => {
    const newScore = Math.max(300, score - 30);
    const newMonth = `Tháng ${history.length + 1}`;
    
    setScore(newScore);
    setHistory(prev => [...prev, { month: newMonth, score: newScore, isLate: true }]);
    setMissedPayments(prev => prev + 1);
    
    // Trigger notifications based on missed payments
    if (missedPayments === 0) {
      setNotificationType('warning');
    } else if (missedPayments === 1) {
      setNotificationType('collection');
    } else {
      setNotificationType('penalty');
    }
    setShowNotification(true);
    setTimeout(() => setShowNotification(false), 5000);
  };

  const resetScore = () => {
    setScore(750);
    setHistory([{ month: 'Tháng 1', score: 750, isLate: false }]);
    setMissedPayments(0);
    setShowNotification(false);
  };

  const pieData = [
    { name: 'Score', value: score },
    { name: 'Remaining', value: 850 - score }
  ];

  const COLORS = [
    score >= 700 ? '#22c55e' : score >= 500 ? '#D4AF37' : '#ef4444',
    '#8892B015'
  ];

  return (
    <section id="credit" className="py-24 bg-white dark:bg-brand-blue relative overflow-hidden">
      {/* Simulation Notifications */}
      <AnimatePresence>
        {showNotification && (
          <motion.div 
            initial={{ opacity: 0, x: 100, y: 0 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            exit={{ opacity: 0, x: 100 }}
            className="fixed top-24 right-6 z-[100] w-80"
          >
            {notificationType === 'warning' && (
              <div className="bg-brand-gold p-6 rounded-2xl shadow-2xl text-brand-blue border border-white/20">
                <div className="flex items-center gap-3 mb-3">
                  <Bell className="w-6 h-6 animate-bounce" />
                  <span className="text-sm font-black uppercase tracking-widest">Thông báo nhắc nợ</span>
                </div>
                <p className="text-xs font-bold leading-relaxed">
                  Khoản vay đã quá hạn 5 ngày. Vui lòng thanh toán ngay để tránh ảnh hưởng đến điểm tín dụng.
                </p>
              </div>
            )}
            {notificationType === 'collection' && (
              <div className="bg-red-500 p-6 rounded-2xl shadow-2xl text-white border border-white/20">
                <div className="flex items-center gap-3 mb-3">
                  <MessageSquare className="w-6 h-6" />
                  <span className="text-sm font-black uppercase tracking-widest">Tin nhắn thu hồi nợ</span>
                </div>
                <p className="text-xs font-bold leading-relaxed">
                  Cảnh báo: Hồ sơ của bạn đã được chuyển sang bộ phận thu hồi nợ. Vui lòng thanh toán ngay để tránh nợ xấu.
                </p>
              </div>
            )}
            {notificationType === 'penalty' && (
              <div className="bg-brand-navy p-6 rounded-2xl shadow-2xl text-white border border-red-500/50">
                <div className="flex items-center gap-3 mb-3 text-red-500">
                  <Phone className="w-6 h-6 animate-pulse" />
                  <span className="text-sm font-black uppercase tracking-widest">Cuộc gọi nhắc nợ</span>
                </div>
                <p className="text-xs font-bold leading-relaxed text-brand-white/80">
                  Hệ thống tự động: Bạn có khoản nợ quá hạn nghiêm trọng. Phí phạt chậm trả đã tăng lên 150% gốc.
                </p>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="section-padding max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-brand-blue/10 text-brand-blue rounded-full text-xs font-black uppercase tracking-widest mb-6">
              <ShieldCheck className="w-4 h-4" />
              Hệ thống điểm tín dụng AI
            </div>
            <h2 className="text-5xl font-black text-brand-blue dark:text-white tracking-tight mb-6">
              Mô phỏng <span className="text-brand-gold">Điểm tín dụng & Nợ xấu</span>
            </h2>
            <p className="text-xl text-slate-500 dark:text-brand-white/60 font-medium">
              Tìm hiểu cách các quyết định tài chính ảnh hưởng trực tiếp đến uy tín và khả năng vay vốn của bạn.
            </p>
          </div>
          
          <div className="flex gap-4">
            <button 
              onClick={handleMissPayment}
              className="px-8 py-4 bg-red-500 text-white font-black rounded-2xl shadow-xl shadow-red-500/20 hover:scale-105 active:scale-95 transition-all text-sm"
            >
              Giả lập trễ hạn
            </button>
            <button 
              onClick={resetScore}
              className="px-8 py-4 bg-slate-100 dark:bg-white/5 text-brand-blue dark:text-white font-black rounded-2xl hover:bg-slate-200 transition-all text-sm"
            >
              Khôi phục mô phỏng
            </button>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-10">
          {/* Score Meter */}
          <div className="bg-slate-50 dark:bg-brand-navy p-10 rounded-[2.5rem] border border-slate-100 dark:border-white/5 shadow-xl flex flex-col items-center justify-center text-center">
            <h3 className="text-xl font-black mb-10 text-brand-blue dark:text-white">Điểm tín dụng hiện tại</h3>
            
            <div className="relative w-64 h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={80}
                    outerRadius={100}
                    startAngle={180}
                    endAngle={0}
                    paddingAngle={0}
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center pt-10">
                <span className="text-6xl font-black text-brand-blue dark:text-white tracking-tighter">{score}</span>
                <span className="text-xs font-black text-slate-400 uppercase tracking-widest mt-2">Trên 850</span>
              </div>
            </div>

            <div className={cn(
              "mt-8 px-6 py-2 rounded-full inline-flex items-center gap-2",
              status.bg
            )}>
              <status.icon className={cn("w-5 h-5", status.color)} />
              <span className={cn("text-sm font-black uppercase tracking-widest", status.color)}>
                {status.label}
              </span>
            </div>
            
            {missedPayments > 0 && (
              <p className="mt-6 text-xs font-bold text-red-500 animate-pulse">
                Cảnh báo: Bạn đã trễ {missedPayments} kỳ thanh toán!
              </p>
            )}
          </div>

          {/* Consequences and History */}
          <div className="lg:col-span-2 space-y-10">
            <div className="bg-white dark:bg-brand-navy p-10 rounded-[2.5rem] border border-slate-100 dark:border-white/5 shadow-xl">
              <h3 className="text-xl font-black mb-8 text-brand-blue dark:text-white">Hệ quả của điểm tín dụng</h3>
              <div className="grid md:grid-cols-2 gap-10">
                <div className="space-y-6">
                  {consequences.map((item, i) => (
                    <div key={i} className="flex items-start gap-4">
                      <div className={cn(
                        "w-6 h-6 rounded-full flex items-center justify-center shrink-0 mt-1",
                        score >= 700 ? "bg-green-500/10 text-green-500" : score >= 500 ? "bg-brand-gold/10 text-brand-gold" : "bg-red-500/10 text-red-500"
                      )}>
                        {score >= 700 ? <CheckCircle2 className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}
                      </div>
                      <p className="text-sm font-bold text-slate-600 dark:text-brand-white/80 leading-relaxed">
                        {item}
                      </p>
                    </div>
                  ))}
                </div>
                
                <div className="p-8 bg-slate-50 dark:bg-brand-blue/30 rounded-3xl border border-slate-100 dark:border-white/5">
                  <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Khả năng duyệt vay</h4>
                      <div className="flex items-end gap-2">
                        <span className={cn(
                          "text-3xl font-black tabular-nums",
                          score >= 700 ? "text-green-500" : score >= 600 ? "text-brand-gold" : "text-red-500"
                        )}>
                          {score >= 700 ? '98%' : score >= 600 ? '45%' : '5%'}
                        </span>
                      </div>
                      <div className="w-full h-2 bg-slate-200 dark:bg-white/5 rounded-full overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: score >= 700 ? '98%' : score >= 600 ? '45%' : '5%' }}
                          className={cn(
                            "h-full",
                            score >= 700 ? "bg-green-500" : score >= 600 ? "bg-brand-gold" : "bg-red-500"
                          )}
                        />
                      </div>
                    </div>
                    <div className="space-y-4">
                      <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Lãi suất dự kiến</h4>
                      <div className="flex items-end gap-2">
                        <span className={cn(
                          "text-3xl font-black tabular-nums",
                          status.color
                        )}>
                          {status.rate}
                        </span>
                        <span className="text-xs font-bold text-slate-400 mb-1">/ năm</span>
                      </div>
                      <div className="h-2 flex items-center">
                        <div className="w-full h-1 bg-slate-200 dark:bg-white/5 rounded-full relative">
                          <motion.div 
                            animate={{ left: score >= 700 ? '10%' : score >= 600 ? '50%' : '90%' }}
                            className={cn("absolute top-1/2 -translate-y-1/2 w-3 h-3 rounded-full border-2 border-white shadow-sm", score >= 700 ? "bg-green-500" : score >= 600 ? "bg-brand-gold" : "bg-red-500")}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                  <p className="mt-6 text-[10px] font-medium text-slate-400 italic leading-relaxed">
                    * Dựa trên phân tích dữ liệu lịch sử của hơn 1 triệu khách hàng.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-brand-navy p-10 rounded-[2.5rem] border border-slate-100 dark:border-white/5 shadow-xl h-[400px]">
              <h3 className="text-xl font-black mb-10 text-brand-blue dark:text-white">Lịch sử biến động</h3>
              <div className="h-[250px]">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={history}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#8892B015" />
                    <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#8892B0', fontWeight: 'bold' }} />
                    <YAxis hide domain={[300, 850]} />
                    <Tooltip 
                      content={({ active, payload }) => {
                        if (active && payload && payload.length) {
                          const data = payload[0].payload;
                          return (
                            <div className="bg-brand-navy p-4 rounded-2xl shadow-2xl border border-white/10">
                              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{data.month}</p>
                              <p className="text-lg font-black text-white">{data.score} điểm</p>
                              {data.isLate && (
                                <p className="text-[10px] font-bold text-red-500 mt-1 flex items-center gap-1">
                                  <AlertCircle className="w-3 h-3" />
                                  Thanh toán trễ hạn
                                </p>
                              )}
                            </div>
                          );
                        }
                        return null;
                      }}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="score" 
                      stroke="#D4AF37" 
                      strokeWidth={4} 
                      dot={(props: any) => {
                        const { cx, cy, payload } = props;
                        if (payload.isLate) {
                          return (
                            <circle cx={cx} cy={cy} r={6} fill="#ef4444" stroke="none" />
                          );
                        }
                        return (
                          <circle cx={cx} cy={cy} r={6} fill="#D4AF37" stroke="none" />
                        );
                      }}
                      activeDot={{ r: 8, strokeWidth: 0 }} 
                      animationDuration={1000}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
