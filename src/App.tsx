/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import LoanServices from './components/LoanServices';
import LoanCalculator from './components/LoanCalculator';
import CreditScore from './components/CreditScore';
import LoanApplication from './components/LoanApplication';
import UserDashboard from './components/UserDashboard';
import DebtTrapSimulation from './components/DebtTrapSimulation';
import InterestAnalysis from './components/InterestAnalysis';
import InstallmentTruth from './components/InstallmentTruth';
import RepaymentSimulation from './components/RepaymentSimulation';
import Chatbot from './components/Chatbot';
import Footer from './components/Footer';
import { motion, AnimatePresence } from 'motion/react';
import { Loader2, CheckCircle2, Receipt, Calendar, CreditCard, Info } from 'lucide-react';

export default function App() {
  const [user, setUser] = useState<{ name: string } | null>(null);
  const [isSimulating, setIsSimulating] = useState(false);
  const [showDisbursement, setShowDisbursement] = useState(false);
  const [loanAmount, setLoanAmount] = useState(0);

  const login = (username: string, password: string) => {
    if (username === 'FunkThankDo' && password === '18+18=36') {
      setUser({ name: 'Sinh Viên Nam Định' });
      return true;
    }
    return false;
  };

  const logout = () => setUser(null);

  const startSimulation = (amount: number) => {
    setLoanAmount(amount || 500000000);
    setIsSimulating(true);
    setTimeout(() => {
      setIsSimulating(false);
      setShowDisbursement(true);
    }, 5000);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-brand-blue selection:bg-brand-gold/30">
      <Navbar user={user} onLogin={login} onLogout={logout} />
      <main>
        {user ? (
          <>
            <div className="bg-brand-blue py-12 px-6">
              <div className="max-w-7xl mx-auto">
                <motion.h1 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-4xl font-black text-white tracking-tight"
                >
                  Chào mừng trở lại, <span className="text-brand-gold">{user.name}</span>
                </motion.h1>
                <p className="text-brand-white/60 mt-2 font-medium">Tài khoản demo dành cho mô phỏng sinh viên vay tiêu dùng</p>
              </div>
            </div>
            <UserDashboard name={user.name} loanAmount={showDisbursement ? loanAmount : 0} />
            <DebtTrapSimulation />
            <InterestAnalysis />
            <InstallmentTruth />
            <RepaymentSimulation loanAmount={showDisbursement ? loanAmount : 500000000} />
            <CreditScore />
            <LoanApplication onApply={(amount) => startSimulation(amount)} />
          </>
        ) : (
          <>
            <Hero onApplyNow={() => startSimulation(500000000)} />
            <LoanServices />
            <LoanCalculator />
            <CreditScore />
          </>
        )}
      </main>
      <Chatbot />
      <Footer />

      {/* Simulation Overlay */}
      <AnimatePresence>
        {isSimulating && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-brand-blue/95 backdrop-blur-xl flex flex-col items-center justify-center text-white p-6"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              className="mb-8"
            >
              <Loader2 className="w-20 h-20 text-brand-gold" />
            </motion.div>
            <h2 className="text-3xl font-bold mb-4 font-display">Đang xét duyệt hồ sơ...</h2>
            <p className="text-brand-white/60 text-center max-w-md">
              Hệ thống AI của CBT88 Credit đang phân tích hồ sơ của bạn. Vui lòng giữ kết nối, quá trình này mất khoảng 5 giây.
            </p>
            <div className="mt-12 w-64 h-1.5 bg-white/10 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ duration: 5, ease: "linear" }}
                className="h-full bg-brand-gold"
              />
            </div>
          </motion.div>
        )}

        {showDisbursement && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              className="bg-white dark:bg-brand-navy rounded-3xl shadow-2xl max-w-2xl w-full overflow-hidden"
            >
              <div className="bg-brand-blue p-8 text-center relative">
                <button 
                  onClick={() => setShowDisbursement(false)}
                  className="absolute top-4 right-4 text-white/60 hover:text-white"
                >
                  <X className="w-6 h-6" />
                </button>
                <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-green-500/20">
                  <CheckCircle2 className="w-12 h-12 text-white" />
                </div>
                <h2 className="text-3xl font-bold text-white mb-2 font-display">Khoản vay đã được duyệt</h2>
                <p className="text-brand-gold font-bold text-xl">Giải ngân thành công</p>
              </div>

              <div className="p-8">
                <div className="grid md:grid-cols-2 gap-8 mb-8">
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-slate-100 dark:bg-white/5 rounded-xl flex items-center justify-center">
                        <CreditCard className="w-5 h-5 text-brand-blue dark:text-brand-gold" />
                      </div>
                      <div>
                        <p className="text-xs text-slate-500 dark:text-brand-white/40 uppercase font-bold tracking-wider">Số tiền giải ngân</p>
                        <p className="text-xl font-bold dark:text-white">{loanAmount.toLocaleString()}đ</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-slate-100 dark:bg-white/5 rounded-xl flex items-center justify-center">
                        <Calendar className="w-5 h-5 text-brand-blue dark:text-brand-gold" />
                      </div>
                      <div>
                        <p className="text-xs text-slate-500 dark:text-brand-white/40 uppercase font-bold tracking-wider">Ngày đến hạn</p>
                        <p className="text-xl font-bold dark:text-white">01/05/2026</p>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-slate-100 dark:bg-white/5 rounded-xl flex items-center justify-center">
                        <Receipt className="w-5 h-5 text-brand-blue dark:text-brand-gold" />
                      </div>
                      <div>
                        <p className="text-xs text-slate-500 dark:text-brand-white/40 uppercase font-bold tracking-wider">Lãi suất hàng tháng</p>
                        <p className="text-xl font-bold dark:text-white">0.8% / tháng</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-slate-100 dark:bg-white/5 rounded-xl flex items-center justify-center">
                        <Info className="w-5 h-5 text-brand-blue dark:text-brand-gold" />
                      </div>
                      <div>
                        <p className="text-xs text-slate-500 dark:text-brand-white/40 uppercase font-bold tracking-wider">Trạng thái</p>
                        <p className="text-xl font-bold text-green-500">Đã giải ngân</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-slate-50 dark:bg-white/5 rounded-2xl p-6 mb-8 border border-slate-100 dark:border-white/10">
                  <h4 className="font-bold mb-4 dark:text-white flex items-center gap-2">
                    <Receipt className="w-4 h-4 text-brand-gold" />
                    Biên lai giao dịch
                  </h4>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-slate-500 dark:text-brand-white/60">Mã giao dịch:</span>
                      <span className="font-mono dark:text-white">CBT88-TXN-982341</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500 dark:text-brand-white/60">Phương thức:</span>
                      <span className="dark:text-white">Chuyển khoản nhanh 24/7</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500 dark:text-brand-white/60">Tài khoản nhận:</span>
                      <span className="dark:text-white">9988 **** **** 1234</span>
                    </div>
                  </div>
                </div>

                <button 
                  onClick={() => setShowDisbursement(false)}
                  className="w-full bg-brand-blue hover:bg-brand-navy text-white font-bold py-4 rounded-2xl transition-all shadow-xl shadow-brand-blue/20"
                >
                  Về bảng điều khiển
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

import { X } from 'lucide-react';


