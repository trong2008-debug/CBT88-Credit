import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { User, Mail, Phone, CreditCard, DollarSign, Briefcase, Calendar, ShieldCheck, CheckCircle2, Loader2, AlertCircle, Receipt } from 'lucide-react';
import { LOAN_TYPES } from '../constants';
import { cn } from '../lib/utils';

export default function LoanApplication({ onApply }: { onApply: (amount: number) => void }) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    fullName: 'John',
    email: 'john@example.com',
    phone: '0901234567',
    idNumber: '012345678901',
    income: 15000000,
    employment: 'Toàn thời gian',
    loanType: 'personal',
    amount: 500000000,
    duration: 12,
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onApply(formData.amount);
  };

  const selectedLoan = LOAN_TYPES.find(l => l.id === formData.loanType) || LOAN_TYPES[0];
  const monthlyRate = selectedLoan.interestRate / 12 / 100;
  const emi = (formData.amount * monthlyRate * Math.pow(1 + monthlyRate, formData.duration)) / (Math.pow(1 + monthlyRate, formData.duration) - 1);

  return (
    <section id="apply" className="py-24 bg-slate-50 dark:bg-brand-blue">
      <div className="section-padding max-w-5xl">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-extrabold font-display mb-6 text-brand-blue dark:text-white tracking-tight">Đăng ký vay vốn trực tuyến</h2>
          <p className="text-xl text-slate-600 dark:text-brand-white/60 max-w-2xl mx-auto font-medium">Hoàn tất hồ sơ trong 3 phút và nhận kết quả tức thì từ hệ thống AI thông minh của CBT88 Credit.</p>
        </div>

        <div className="bg-white dark:bg-brand-navy rounded-[2.5rem] shadow-[0_30px_60px_rgba(0,0,0,0.1)] overflow-hidden border border-slate-100 dark:border-white/5">
          {/* Progress Bar */}
          <div className="h-3 bg-slate-100 dark:bg-slate-800 flex">
            <motion.div 
              className="h-full bg-brand-gold shadow-[0_0_15px_rgba(242,125,38,0.5)]"
              initial={{ width: '50%' }}
              animate={{ width: `${(step / 2) * 100}%` }}
            />
          </div>

          <div className="p-10 md:p-16">
            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-10"
                >
                  <div className="grid md:grid-cols-2 gap-8">
                    <div className="space-y-3">
                      <label className="text-sm font-bold text-brand-blue dark:text-brand-white/80 uppercase tracking-wider">Họ và tên</label>
                      <div className="relative group">
                        <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-brand-gold transition-colors" />
                        <input 
                          type="text" 
                          name="fullName"
                          value={formData.fullName}
                          onChange={handleInputChange}
                          placeholder="Nguyễn Văn A"
                          className="w-full pl-12 pr-4 py-4 bg-slate-50 dark:bg-brand-blue/50 border-2 border-slate-100 dark:border-slate-800 rounded-2xl focus:border-brand-gold outline-none transition-all dark:text-white font-bold text-lg"
                        />
                      </div>
                    </div>
                    <div className="space-y-3">
                      <label className="text-sm font-bold text-brand-blue dark:text-brand-white/80 uppercase tracking-wider">Địa chỉ Email</label>
                      <div className="relative group">
                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-brand-gold transition-colors" />
                        <input 
                          type="email" 
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          placeholder="email@vidu.com"
                          className="w-full pl-12 pr-4 py-4 bg-slate-50 dark:bg-brand-blue/50 border-2 border-slate-100 dark:border-slate-800 rounded-2xl focus:border-brand-gold outline-none transition-all dark:text-white font-bold text-lg"
                        />
                      </div>
                    </div>
                    <div className="space-y-3">
                      <label className="text-sm font-bold text-brand-blue dark:text-brand-white/80 uppercase tracking-wider">Số điện thoại</label>
                      <div className="relative group">
                        <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-brand-gold transition-colors" />
                        <input 
                          type="tel" 
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          placeholder="090 123 4567"
                          className="w-full pl-12 pr-4 py-4 bg-slate-50 dark:bg-brand-blue/50 border-2 border-slate-100 dark:border-slate-800 rounded-2xl focus:border-brand-gold outline-none transition-all dark:text-white font-bold text-lg"
                        />
                      </div>
                    </div>
                    <div className="space-y-3">
                      <label className="text-sm font-bold text-brand-blue dark:text-brand-white/80 uppercase tracking-wider">Số CCCD / CMND</label>
                      <div className="relative group">
                        <ShieldCheck className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-brand-gold transition-colors" />
                        <input 
                          type="text" 
                          name="idNumber"
                          value={formData.idNumber}
                          onChange={handleInputChange}
                          placeholder="012345678901"
                          className="w-full pl-12 pr-4 py-4 bg-slate-50 dark:bg-brand-blue/50 border-2 border-slate-100 dark:border-slate-800 rounded-2xl focus:border-brand-gold outline-none transition-all dark:text-white font-bold text-lg"
                        />
                      </div>
                    </div>
                  </div>
                  <button 
                    onClick={() => setStep(2)} 
                    className="w-full bg-brand-blue hover:bg-brand-navy text-white font-bold py-5 rounded-2xl text-xl shadow-xl shadow-brand-blue/20 transition-all active:scale-[0.98]"
                  >
                    Tiếp tục chi tiết khoản vay
                  </button>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-10"
                >
                  <div className="grid md:grid-cols-2 gap-12">
                    <div className="space-y-8">
                      <div className="space-y-3">
                        <label className="text-sm font-bold text-brand-blue dark:text-brand-white/80 uppercase tracking-wider">Loại hình vay</label>
                        <select 
                          name="loanType"
                          value={formData.loanType}
                          onChange={handleInputChange}
                          className="w-full px-5 py-4 bg-slate-50 dark:bg-brand-blue/50 border-2 border-slate-100 dark:border-slate-800 rounded-2xl focus:border-brand-gold outline-none transition-all dark:text-white font-bold text-lg appearance-none"
                        >
                          {LOAN_TYPES.map(l => <option key={l.id} value={l.id}>{l.title}</option>)}
                        </select>
                      </div>
                      <div className="space-y-3">
                        <label className="text-sm font-bold text-brand-blue dark:text-brand-white/80 uppercase tracking-wider">Thu nhập hàng tháng (VNĐ)</label>
                        <div className="relative group">
                          <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-brand-gold transition-colors" />
                          <input 
                            type="number" 
                            name="income"
                            value={formData.income}
                            onChange={handleInputChange}
                            className="w-full pl-12 pr-4 py-4 bg-slate-50 dark:bg-brand-blue/50 border-2 border-slate-100 dark:border-slate-800 rounded-2xl focus:border-brand-gold outline-none transition-all dark:text-white font-bold text-lg"
                          />
                        </div>
                      </div>
                      <div className="space-y-3">
                        <label className="text-sm font-bold text-brand-blue dark:text-brand-white/80 uppercase tracking-wider">Số tiền muốn vay (VNĐ)</label>
                        <div className="relative group">
                          <CreditCard className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-brand-gold transition-colors" />
                          <input 
                            type="number" 
                            name="amount"
                            value={formData.amount}
                            onChange={handleInputChange}
                            className="w-full pl-12 pr-4 py-4 bg-slate-50 dark:bg-brand-blue/50 border-2 border-slate-100 dark:border-slate-800 rounded-2xl focus:border-brand-gold outline-none transition-all dark:text-white font-bold text-lg"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="bg-slate-50 dark:bg-brand-blue/30 p-8 rounded-[2.5rem] border-2 border-slate-100 dark:border-white/5 shadow-inner relative overflow-hidden">
                      <div className="absolute top-0 right-0 w-32 h-32 bg-brand-gold/5 rounded-full blur-3xl -mr-16 -mt-16" />
                      <h4 className="text-xl font-black mb-8 text-brand-blue dark:text-white flex items-center gap-3">
                        <div className="w-10 h-10 bg-brand-gold rounded-xl flex items-center justify-center shadow-lg shadow-brand-gold/20">
                          <Receipt className="w-6 h-6 text-brand-blue" />
                        </div>
                        Tóm tắt tài chính
                      </h4>
                      <div className="space-y-6 relative z-10">
                        <div className="flex justify-between items-center">
                          <span className="text-slate-500 dark:text-brand-white/60 font-bold">Lãi suất hàng năm</span>
                          <span className="text-lg font-black text-brand-gold tabular-nums">{selectedLoan.interestRate}%</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-slate-500 dark:text-brand-white/60 font-bold">Thời hạn vay</span>
                          <span className="text-lg font-black text-brand-blue dark:text-white tabular-nums">{formData.duration} Tháng</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-slate-500 dark:text-brand-white/60 font-bold">Phí dịch vụ</span>
                          <span className="text-lg font-black text-brand-blue dark:text-white">500.000đ</span>
                        </div>
                        
                        <div className="pt-8 border-t-2 border-dashed border-slate-200 dark:border-white/10">
                          <p className="text-xs text-slate-400 dark:text-brand-white/40 font-black uppercase tracking-[0.2em] mb-3">Trả góp hàng tháng</p>
                          <div className="flex items-baseline gap-1">
                            <p className="text-5xl font-black text-brand-blue dark:text-white tracking-tighter tabular-nums">
                              {emi.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                            </p>
                            <span className="text-2xl font-black text-brand-blue dark:text-white">đ</span>
                          </div>
                          <div className="mt-6 w-full h-2 bg-slate-200 dark:bg-white/5 rounded-full overflow-hidden">
                            <motion.div 
                              initial={{ width: 0 }}
                              animate={{ width: '100%' }}
                              className="h-full bg-brand-gold"
                            />
                          </div>
                          <p className="text-[10px] text-slate-400 dark:text-brand-white/40 mt-3 font-bold italic">
                            * Số tiền thực tế có thể thay đổi nhẹ dựa trên ngày giải ngân.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-6">
                    <button 
                      onClick={() => setStep(1)} 
                      className="px-10 py-5 bg-white dark:bg-transparent border-2 border-slate-200 dark:border-white/20 text-brand-blue dark:text-white font-bold rounded-2xl hover:bg-slate-50 dark:hover:bg-white/5 transition-all active:scale-95"
                    >
                      Quay lại
                    </button>
                    <button 
                      onClick={handleSubmit} 
                      className="flex-1 bg-brand-blue hover:bg-brand-navy text-white font-bold py-5 rounded-2xl text-xl shadow-xl shadow-brand-blue/20 transition-all active:scale-[0.98]"
                    >
                      Gửi hồ sơ đăng ký ngay
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
