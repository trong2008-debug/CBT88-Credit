import React from 'react';
import { ShieldCheck, Facebook, Twitter, Linkedin, Instagram, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-brand-blue dark:bg-brand-navy text-white pt-24 pb-12 border-t border-white/5">
      <div className="section-padding grid md:grid-cols-2 lg:grid-cols-4 gap-16">
        <div className="space-y-8">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-brand-gold rounded-2xl flex items-center justify-center shadow-2xl shadow-brand-gold/20 transform rotate-12">
              <ShieldCheck className="text-brand-blue w-7 h-7 -rotate-12" />
            </div>
            <span className="text-3xl font-black tracking-tighter font-display">
              CBT88<span className="text-brand-gold">.</span>
            </span>
          </div>
          <p className="text-brand-white/60 text-base leading-relaxed font-medium">
            Nâng tầm tương lai tài chính của bạn với các giải pháp tín dụng thông minh, an toàn và linh hoạt. Được cấp phép bởi Cơ quan Quản lý Tài chính Toàn cầu.
          </p>
          <div className="flex gap-5">
            {[Facebook, Twitter, Linkedin, Instagram].map((Icon, i) => (
              <a key={i} href="#" className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center hover:bg-brand-gold hover:text-brand-blue transition-all duration-300 hover:-translate-y-1">
                <Icon className="w-5 h-5" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-black mb-8 text-brand-gold uppercase tracking-[0.2em] text-xs">Liên kết nhanh</h4>
          <ul className="space-y-5 text-base font-medium text-brand-white/60">
            <li><a href="#home" className="hover:text-brand-gold transition-colors">Trang chủ</a></li>
            <li><a href="#services" className="hover:text-brand-gold transition-colors">Dịch vụ vay</a></li>
            <li><a href="#calculator" className="hover:text-brand-gold transition-colors">Công cụ tính toán</a></li>
            <li><a href="#credit" className="hover:text-brand-gold transition-colors">Điểm tín dụng</a></li>
            <li><a href="#dashboard" className="hover:text-brand-gold transition-colors">Bảng điều khiển</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-black mb-8 text-brand-gold uppercase tracking-[0.2em] text-xs">Hỗ trợ khách hàng</h4>
          <ul className="space-y-5 text-base font-medium text-brand-white/60">
            <li><a href="#" className="hover:text-brand-gold transition-colors">Trung tâm trợ giúp</a></li>
            <li><a href="#" className="hover:text-brand-gold transition-colors">Chính sách bảo mật</a></li>
            <li><a href="#" className="hover:text-brand-gold transition-colors">Điều khoản dịch vụ</a></li>
            <li><a href="#" className="hover:text-brand-gold transition-colors">Trung tâm bảo mật</a></li>
            <li><a href="#" className="hover:text-brand-gold transition-colors">Phòng chống gian lận</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-black mb-8 text-brand-gold uppercase tracking-[0.2em] text-xs">Liên hệ với chúng tôi</h4>
          <ul className="space-y-6 text-base font-medium text-brand-white/60">
            <li className="flex items-center gap-4 group cursor-pointer">
              <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center group-hover:bg-brand-gold/20 transition-colors">
                <Mail className="w-5 h-5 text-brand-gold" />
              </div>
              <span className="group-hover:text-brand-gold transition-colors">support@cbt88.vn</span>
            </li>
            <li className="flex items-center gap-4 group cursor-pointer">
              <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center group-hover:bg-brand-gold/20 transition-colors">
                <Phone className="w-5 h-5 text-brand-gold" />
              </div>
              <span className="group-hover:text-brand-gold transition-colors">1900 88 88 88</span>
            </li>
            <li className="flex items-start gap-4 group cursor-pointer">
              <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center group-hover:bg-brand-gold/20 transition-colors shrink-0">
                <MapPin className="w-5 h-5 text-brand-gold" />
              </div>
              <span className="group-hover:text-brand-gold transition-colors leading-relaxed">Tòa nhà Tài chính CBT88, Quận 1, TP. Hồ Chí Minh</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="section-padding border-t border-white/10 mt-24 pt-12 flex flex-col md:flex-row justify-between items-center gap-8 text-[11px] text-brand-white/30 uppercase tracking-[0.2em] font-black">
        <p>© 2026 CBT88 Credit. Bảo lưu mọi quyền.</p>
        <div className="flex gap-10">
          <span className="hover:text-brand-gold transition-colors cursor-pointer">Thành viên FDIC</span>
          <span className="hover:text-brand-gold transition-colors cursor-pointer">Cho vay công bằng</span>
          <span className="hover:text-brand-gold transition-colors cursor-pointer">Thành viên SIPC</span>
        </div>
      </div>
    </footer>
  );
}
