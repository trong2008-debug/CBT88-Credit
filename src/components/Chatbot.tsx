import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, X, Send, Bot, User, Sparkles } from 'lucide-react';
import { cn } from '../lib/utils';

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'bot', text: 'Xin chào! Tôi là CBT88 AI, trợ lý tài chính của bạn. Tôi có thể giúp gì cho bạn hôm nay?' }
  ]);
  const [input, setInput] = useState('');

  const handleSend = () => {
    if (!input.trim()) return;
    
    const userMsg = { role: 'user', text: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');

    // Simulate AI response
    setTimeout(() => {
      let botResponse = "Tôi đang phân tích yêu cầu của bạn. Bạn có muốn kiểm tra điều kiện vay hoặc điểm tín dụng hiện tại không?";
      const lowerInput = input.toLowerCase();
      if (lowerInput.includes('vay') || lowerInput.includes('khoản vay')) {
        botResponse = "CBT88 Credit cung cấp nhiều lựa chọn vay vốn với lãi suất chỉ từ 3.5%/năm. Bạn đang quan tâm đến loại hình vay nào?";
      } else if (lowerInput.includes('điểm') || lowerInput.includes('tín dụng')) {
        botResponse = "Điểm tín dụng hiện tại của bạn là 742, được đánh giá là Rất tốt. Bạn đủ điều kiện nhận các mức lãi suất ưu đãi nhất từ CBT88!";
      }
      
      setMessages(prev => [...prev, { role: 'bot', text: botResponse }]);
    }, 1000);
  };

  return (
    <div className="fixed bottom-8 right-8 z-50">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            className="bg-white dark:bg-brand-navy w-[380px] h-[550px] mb-6 flex flex-col overflow-hidden shadow-2xl rounded-3xl border border-slate-100 dark:border-white/10"
          >
            {/* Header */}
            <div className="bg-brand-blue p-5 text-white flex justify-between items-center shadow-lg">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-brand-gold rounded-xl flex items-center justify-center shadow-lg shadow-brand-gold/20">
                  <Bot className="w-6 h-6 text-brand-blue" />
                </div>
                <div>
                  <p className="text-base font-black tracking-tight">Trợ lý CBT88 AI</p>
                  <p className="text-[11px] text-brand-white/60 font-bold flex items-center gap-1.5 mt-0.5">
                    <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                    Đang trực tuyến
                  </p>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="hover:bg-white/10 p-2 rounded-xl transition-all active:scale-90">
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-5 space-y-5 scrollbar-hide">
              {messages.map((msg, i) => (
                <div key={i} className={cn(
                  "flex items-start gap-3 max-w-[90%]",
                  msg.role === 'user' ? "ml-auto flex-row-reverse" : ""
                )}>
                  <div className={cn(
                    "w-8 h-8 rounded-xl flex items-center justify-center shrink-0 shadow-sm",
                    msg.role === 'bot' ? "bg-brand-gold/10" : "bg-brand-blue/10"
                  )}>
                    {msg.role === 'bot' ? <Bot className="w-4 h-4 text-brand-gold" /> : <User className="w-4 h-4 text-brand-blue" />}
                  </div>
                  <div className={cn(
                    "p-4 rounded-2xl text-sm leading-relaxed font-medium shadow-sm",
                    msg.role === 'bot' 
                      ? "bg-slate-50 dark:bg-brand-blue/30 text-brand-blue dark:text-white rounded-tl-none border border-slate-100 dark:border-white/5" 
                      : "bg-brand-gold text-brand-blue font-black rounded-tr-none shadow-brand-gold/20"
                  )}>
                    {msg.text}
                  </div>
                </div>
              ))}
            </div>

            {/* Input */}
            <div className="p-5 border-t border-slate-100 dark:border-white/5 bg-white dark:bg-brand-navy">
              <div className="relative group">
                <input 
                  type="text" 
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Nhập câu hỏi của bạn..."
                  className="w-full pl-5 pr-12 py-3.5 bg-slate-50 dark:bg-brand-blue/20 border border-slate-200 dark:border-white/10 rounded-2xl text-sm font-medium outline-none focus:ring-2 focus:ring-brand-gold/50 transition-all dark:text-white placeholder:text-slate-400"
                />
                <button 
                  onClick={handleSend}
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 bg-brand-gold text-brand-blue rounded-xl flex items-center justify-center hover:bg-brand-gold-light transition-all active:scale-90 shadow-lg shadow-brand-gold/20"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-16 h-16 bg-brand-blue dark:bg-brand-gold rounded-2xl flex items-center justify-center shadow-2xl hover:scale-110 transition-all active:scale-90 group relative"
      >
        {isOpen ? (
          <X className="text-white dark:text-brand-blue w-7 h-7" />
        ) : (
          <>
            <MessageSquare className="text-white dark:text-brand-blue w-7 h-7" />
            <span className="absolute -top-1 -right-1 w-5 h-5 bg-brand-gold dark:bg-brand-blue border-3 border-white dark:border-brand-gold rounded-full flex items-center justify-center shadow-lg">
              <Sparkles className="w-2.5 h-2.5 text-brand-blue dark:text-brand-gold" />
            </span>
          </>
        )}
      </button>
    </div>
  );
}
